import { NextRequest, NextResponse } from 'next/server';
import {
  PENDING_ROTATION_REISSUE_MS,
  REFRESH_TOKEN_ROTATION_INTERVAL_MS,
  REFRESH_TOKEN_TTL_SECONDS,
  buildClearRefreshCookieHeader,
  buildRefreshCookieHeader,
  extractRefreshCookie,
  formatCloudPayloadResponse,
  generateRefreshToken,
  hasRawRefreshCookie,
  hashRefreshToken,
  signSessionTokenAsync,
  verifyCookieCsrfRequest,
} from '@/lib/cloud-auth';
import {
  CloudRefreshTokenDocument,
  CloudSaveDocument,
  CloudUserDocument,
  getMongoDb,
  isMongoConfigured,
} from '@/lib/mongodb';

function unauthorizedWithClearedCookie(
  req: NextRequest,
  error: string,
  code: 'MISSING_COOKIE' | 'SESSION_INVALID',
  clearCookie = true
) {
  const res = NextResponse.json({ error, code }, { status: 401 });
  if (clearCookie) {
    res.headers.append('Set-Cookie', buildClearRefreshCookieHeader(req));
  }
  return res;
}

export async function POST(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      {
        configured: false,
        error: 'Sincronização em nuvem não configurada no servidor.',
      },
      { status: 503 }
    );
  }

  if (!verifyCookieCsrfRequest(req)) {
    return NextResponse.json(
      {
        error: 'Requisição de renovação de sessão rejeitada.',
        code: 'CSRF_REJECTED',
      },
      { status: 403 }
    );
  }

  const rawToken = extractRefreshCookie(req);
  if (!rawToken) {
    return unauthorizedWithClearedCookie(
      req,
      'Sessão não encontrada.',
      'MISSING_COOKIE',
      hasRawRefreshCookie(req)
    );
  }

  try {
    const db = await getMongoDb();
    const refreshCol = db.collection<CloudRefreshTokenDocument>(
      'cloud_refresh_tokens'
    );
    const tokenHash = hashRefreshToken(rawToken);
    const now = new Date();
    const nextExpiresAt = new Date(
      now.getTime() + REFRESH_TOKEN_TTL_SECONDS * 1000
    );

    let sessionDoc: CloudRefreshTokenDocument | null = null;
    let cookieTokenToSend: string | null = null;

    // 1. If the browser presents the pending rotated token, it proved it persisted the cookie.
    // Atomically promote it to the primary tokenHash and drop the previous hash.
    const promoted = await refreshCol.findOneAndUpdate(
      { pendingTokenHash: tokenHash, expiresAt: { $gt: now } },
      {
        $set: {
          tokenHash,
          tokenRotatedAt: now,
          lastUsedAt: now,
          expiresAt: nextExpiresAt,
        },
        $unset: {
          pendingTokenHash: '',
          pendingTokenIssuedAt: '',
          prevTokenHash: '',
          prevTokenGraceUntil: '',
        },
      },
      { returnDocument: 'after' }
    );

    if (promoted) {
      sessionDoc = promoted;
      cookieTokenToSend = rawToken;
    } else {
      // 2. Primary confirmed token hash: keep it valid until a newly rotated token is confirmed.
      const existing = await refreshCol.findOne({
        tokenHash,
        expiresAt: { $gt: now },
      });

      if (existing && existing._id) {
        const lastRotatedMs = (
          existing.tokenRotatedAt ?? existing.createdAt
        ).getTime();
        const needsRotation =
          now.getTime() - lastRotatedMs >= REFRESH_TOKEN_ROTATION_INTERVAL_MS;

        if (!needsRotation) {
          sessionDoc = await refreshCol.findOneAndUpdate(
            { _id: existing._id, tokenHash, expiresAt: { $gt: now } },
            {
              $set: {
                lastUsedAt: now,
                expiresAt: nextExpiresAt,
              },
            },
            { returnDocument: 'after' }
          );
          cookieTokenToSend = rawToken;
        } else {
          const pendingStillFresh = Boolean(
            existing.pendingTokenHash &&
              existing.pendingTokenIssuedAt &&
              now.getTime() - existing.pendingTokenIssuedAt.getTime() <
                PENDING_ROTATION_REISSUE_MS
          );

          if (pendingStillFresh) {
            // Another tab just started rotating within the last 30s; don't overwrite its cookie.
            sessionDoc = await refreshCol.findOneAndUpdate(
              { _id: existing._id, tokenHash, expiresAt: { $gt: now } },
              {
                $set: {
                  lastUsedAt: now,
                  expiresAt: nextExpiresAt,
                },
              },
              { returnDocument: 'after' }
            );
            cookieTokenToSend = null;
          } else {
            // Stage a new token in pendingTokenHash while keeping tokenHash valid
            // so a dropped response or closed tab never locks the user out overnight.
            const nextRawToken = generateRefreshToken();
            const nextTokenHash = hashRefreshToken(nextRawToken);
            const expectedPendingFilter = existing.pendingTokenHash
              ? { pendingTokenHash: existing.pendingTokenHash }
              : { pendingTokenHash: { $exists: false } };
            const staged = await refreshCol.findOneAndUpdate(
              {
                _id: existing._id,
                tokenHash,
                ...expectedPendingFilter,
                expiresAt: { $gt: now },
              },
              {
                $set: {
                  pendingTokenHash: nextTokenHash,
                  pendingTokenIssuedAt: now,
                  lastUsedAt: now,
                  expiresAt: nextExpiresAt,
                },
              },
              { returnDocument: 'after' }
            );
            if (staged) {
              sessionDoc = staged;
              cookieTokenToSend = nextRawToken;
            } else {
              // Another tab raced ahead to stage or promote a rotated token.
              sessionDoc = await refreshCol.findOne({
                _id: existing._id,
                expiresAt: { $gt: now },
              });
              cookieTokenToSend = null;
            }
          }
        }
      }
    }

    // 3. Backwards compatibility for sessions rotated by the previous single-phase logic
    if (!sessionDoc) {
      sessionDoc = await refreshCol.findOne({
        prevTokenHash: tokenHash,
        prevTokenGraceUntil: { $gt: now },
        expiresAt: { $gt: now },
      });
      cookieTokenToSend = null;
    }

    if (!sessionDoc || !sessionDoc._id) {
      return unauthorizedWithClearedCookie(
        req,
        'Sessão inválida ou expirada.',
        'SESSION_INVALID',
        true
      );
    }

    const userDoc = await db
      .collection<CloudUserDocument>('cloud_users')
      .findOne(
        { _id: sessionDoc.userId },
        { projection: { _id: 1, username: 1, usernameNormalized: 1 } }
      );

    if (!userDoc || !userDoc._id) {
      await refreshCol.deleteMany({ userId: sessionDoc.userId });
      return unauthorizedWithClearedCookie(
        req,
        'Conta não encontrada.',
        'SESSION_INVALID',
        true
      );
    }

    const saveDoc = await db
      .collection<CloudSaveDocument>('cloud_saves')
      .findOne({ userId: userDoc._id });

    const accessToken = await signSessionTokenAsync(db, {
      userIdHex: userDoc._id.toHexString(),
      sessionIdHex: sessionDoc._id.toHexString(),
      username: userDoc.username,
      usernameNormalized: userDoc.usernameNormalized,
    });

    const res = NextResponse.json(
      {
        token: accessToken,
        user: { username: userDoc.username },
        cloudData: formatCloudPayloadResponse(saveDoc),
      },
      { status: 200 }
    );
    if (cookieTokenToSend) {
      res.headers.append(
        'Set-Cookie',
        buildRefreshCookieHeader(req, cookieTokenToSend)
      );
    }
    return res;
  } catch {
    return NextResponse.json(
      { error: 'Erro ao renovar sessão em nuvem no MongoDB Atlas.' },
      { status: 502 }
    );
  }
}
