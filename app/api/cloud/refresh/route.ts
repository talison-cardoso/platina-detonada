import { NextRequest, NextResponse } from 'next/server';
import {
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

const CONCURRENT_TAB_ROTATION_GRACE_MS = 15_000;

function unauthorizedWithClearedCookie(
  req: NextRequest,
  error: string,
  clearCookie = true
) {
  const res = NextResponse.json({ error }, { status: 401 });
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
      { error: 'Requisição de renovação de sessão rejeitada.' },
      { status: 403 }
    );
  }

  const rawToken = extractRefreshCookie(req);
  if (!rawToken) {
    return unauthorizedWithClearedCookie(
      req,
      'Sessão não encontrada.',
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
    const nextRawToken = generateRefreshToken();
    const nextTokenHash = hashRefreshToken(nextRawToken);
    const nextExpiresAt = new Date(
      now.getTime() + REFRESH_TOKEN_TTL_SECONDS * 1000
    );
    const prevGraceUntil = new Date(
      now.getTime() + CONCURRENT_TAB_ROTATION_GRACE_MS
    );

    // Atomically rotate the active session token on the same session record so sid stays stable
    let sessionDoc = await refreshCol.findOneAndUpdate(
      { tokenHash, expiresAt: { $gt: now } },
      {
        $set: {
          tokenHash: nextTokenHash,
          prevTokenHash: tokenHash,
          prevTokenGraceUntil: prevGraceUntil,
          lastUsedAt: now,
          expiresAt: nextExpiresAt,
        },
      },
      { returnDocument: 'after' }
    );

    let issuedNewCookie = Boolean(sessionDoc);

    // Allow concurrent tabs that loaded with the previous cookie within 15s to stay signed in
    // without invalidating or overwriting the newly rotated cookie.
    if (!sessionDoc) {
      sessionDoc = await refreshCol.findOne({
        prevTokenHash: tokenHash,
        prevTokenGraceUntil: { $gt: now },
        expiresAt: { $gt: now },
      });
      issuedNewCookie = false;
    }

    if (!sessionDoc || !sessionDoc._id) {
      return unauthorizedWithClearedCookie(
        req,
        'Sessão inválida ou expirada.',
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
    if (issuedNewCookie) {
      res.headers.append(
        'Set-Cookie',
        buildRefreshCookieHeader(req, nextRawToken)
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
