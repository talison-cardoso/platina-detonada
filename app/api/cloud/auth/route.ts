import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import {
  buildRefreshCookieHeader,
  checkRateLimit,
  deleteMatchingSessionForCookie,
  extractRefreshCookie,
  formatCloudPayloadResponse,
  generateRecoveryCode,
  hashPassword,
  hashRecoveryCode,
  issueRefreshTokenForUser,
  normalizeRecoveryCodeInput,
  signSessionTokenAsync,
  validatePasswordInput,
  validateUsernameInput,
  verifyCookieCsrfRequest,
  verifyDummyPassword,
  verifyPassword,
  verifyRecoveryCode,
} from '@/lib/cloud-auth';
import {
  CloudRefreshTokenDocument,
  CloudSaveDocument,
  CloudUserDocument,
  getMongoDb,
  isMongoConfigured,
} from '@/lib/mongodb';

interface AuthRequestBody {
  mode?: unknown;
  username?: unknown;
  password?: unknown;
  recoveryCode?: unknown;
}

function isDuplicateKeyError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as { code?: unknown }).code === 11000
  );
}

function tooManyRequestsResponse(retryAfterSeconds: number) {
  const minutes = Math.max(1, Math.ceil(retryAfterSeconds / 60));
  return NextResponse.json(
    {
      error: `Muitas tentativas em sequência. Aguarde cerca de ${minutes} min e tente novamente.`,
      retryAfterSeconds,
    },
    {
      status: 429,
      headers: { 'Retry-After': String(retryAfterSeconds) },
    }
  );
}

export async function POST(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      {
        configured: false,
        error:
          'A sincronização em nuvem ainda não está conectada ao MongoDB Atlas neste servidor.',
      },
      { status: 503 }
    );
  }

  if (!verifyCookieCsrfRequest(req)) {
    return NextResponse.json(
      { error: 'Origem da requisição não autorizada.' },
      { status: 403 }
    );
  }

  let body: AuthRequestBody;
  try {
    body = (await req.json()) as AuthRequestBody;
  } catch {
    return NextResponse.json(
      { error: 'Corpo da requisição inválido.' },
      { status: 400 }
    );
  }

  const mode = body?.mode;
  if (mode !== 'login' && mode !== 'register' && mode !== 'recover') {
    return NextResponse.json(
      { error: 'Modo de autenticação inválido.' },
      { status: 400 }
    );
  }

  const userCheck = validateUsernameInput(body.username);
  if (!userCheck.ok) {
    return NextResponse.json({ error: userCheck.error }, { status: 400 });
  }

  const passCheck = validatePasswordInput(body.password);
  if (!passCheck.ok) {
    return NextResponse.json({ error: passCheck.error }, { status: 400 });
  }

  try {
    const db = await getMongoDb();
    const usersCol = db.collection<CloudUserDocument>('cloud_users');
    const savesCol = db.collection<CloudSaveDocument>('cloud_saves');

    if (mode === 'register') {
      const ipLimit = await checkRateLimit(db, {
        req,
        bucket: 'auth:register:ip',
        maxAttempts: 10,
        windowSeconds: 60 * 60,
      });
      if (!ipLimit.allowed) {
        return tooManyRequestsResponse(ipLimit.retryAfterSeconds);
      }

      const existing = await usersCol.findOne(
        { usernameNormalized: userCheck.usernameNormalized },
        { projection: { _id: 1 } }
      );
      if (existing) {
        return NextResponse.json(
          { error: 'Este nome de usuário já está cadastrado.' },
          { status: 409 }
        );
      }

      const recoveryCode = generateRecoveryCode();
      const [passwordHash, recoveryCodeHash] = await Promise.all([
        hashPassword(passCheck.password),
        hashRecoveryCode(recoveryCode),
      ]);
      const now = new Date();
      const newUserId = new ObjectId();

      try {
        await usersCol.insertOne({
          _id: newUserId,
          username: userCheck.username,
          usernameNormalized: userCheck.usernameNormalized,
          passwordHash,
          recoveryCodeHash,
          recoveryCodeUpdatedAt: now,
          passwordUpdatedAt: now,
          createdAt: now,
          updatedAt: now,
        });
      } catch (err) {
        if (isDuplicateKeyError(err)) {
          return NextResponse.json(
            { error: 'Este nome de usuário já está cadastrado.' },
            { status: 409 }
          );
        }
        throw err;
      }

      const { rawToken: refreshToken, sessionIdHex } =
        await issueRefreshTokenForUser(db, newUserId, req);
      const token = await signSessionTokenAsync(db, {
        userIdHex: newUserId.toHexString(),
        sessionIdHex,
        username: userCheck.username,
        usernameNormalized: userCheck.usernameNormalized,
      });

      const res = NextResponse.json(
        {
          token,
          user: { username: userCheck.username },
          cloudData: null,
          recoveryCode,
        },
        { status: 201 }
      );
      res.headers.append(
        'Set-Cookie',
        buildRefreshCookieHeader(req, refreshToken)
      );
      return res;
    }

    if (mode === 'recover') {
      const codeCheck = normalizeRecoveryCodeInput(body.recoveryCode);
      if (!codeCheck.ok) {
        return NextResponse.json({ error: codeCheck.error }, { status: 400 });
      }

      const [userLimit, ipLimit] = await Promise.all([
        checkRateLimit(db, {
          req,
          bucket: 'auth:recover:user',
          scopeKey: userCheck.usernameNormalized,
          maxAttempts: 5,
          windowSeconds: 30 * 60,
        }),
        checkRateLimit(db, {
          req,
          bucket: 'auth:recover:ip',
          maxAttempts: 15,
          windowSeconds: 30 * 60,
        }),
      ]);
      if (!userLimit.allowed) {
        return tooManyRequestsResponse(userLimit.retryAfterSeconds);
      }
      if (!ipLimit.allowed) {
        return tooManyRequestsResponse(ipLimit.retryAfterSeconds);
      }

      const userDoc = await usersCol.findOne({
        usernameNormalized: userCheck.usernameNormalized,
      });

      const codeValid = await verifyRecoveryCode(
        codeCheck.normalized,
        userDoc?.recoveryCodeHash
      );

      if (!userDoc || !userDoc._id || !codeValid) {
        return NextResponse.json(
          { error: 'Usuário ou código de recuperação inválidos.' },
          { status: 401 }
        );
      }

      const nextRecoveryCode = generateRecoveryCode();
      const [nextPasswordHash, nextRecoveryCodeHash] = await Promise.all([
        hashPassword(passCheck.password),
        hashRecoveryCode(nextRecoveryCode),
      ]);
      const now = new Date();

      await Promise.all([
        usersCol.updateOne(
          { _id: userDoc._id },
          {
            $set: {
              passwordHash: nextPasswordHash,
              recoveryCodeHash: nextRecoveryCodeHash,
              passwordUpdatedAt: now,
              recoveryCodeUpdatedAt: now,
              updatedAt: now,
            },
          }
        ),
        db
          .collection<CloudRefreshTokenDocument>('cloud_refresh_tokens')
          .deleteMany({ userId: userDoc._id }),
      ]);

      const [saveDoc, issuedSession] = await Promise.all([
        savesCol.findOne({ userId: userDoc._id }),
        issueRefreshTokenForUser(db, userDoc._id, req),
      ]);

      const token = await signSessionTokenAsync(db, {
        userIdHex: userDoc._id.toHexString(),
        sessionIdHex: issuedSession.sessionIdHex,
        username: userDoc.username,
        usernameNormalized: userDoc.usernameNormalized,
      });

      const res = NextResponse.json(
        {
          token,
          user: { username: userDoc.username },
          cloudData: formatCloudPayloadResponse(saveDoc),
          recoveryCode: nextRecoveryCode,
        },
        { status: 200 }
      );
      res.headers.append(
        'Set-Cookie',
        buildRefreshCookieHeader(req, issuedSession.rawToken)
      );
      return res;
    }

    // Login flow
    const [userLimit, ipLimit] = await Promise.all([
      checkRateLimit(db, {
        req,
        bucket: 'auth:login:user',
        scopeKey: userCheck.usernameNormalized,
        maxAttempts: 8,
        windowSeconds: 15 * 60,
      }),
      checkRateLimit(db, {
        req,
        bucket: 'auth:login:ip',
        maxAttempts: 25,
        windowSeconds: 15 * 60,
      }),
    ]);
    if (!userLimit.allowed) {
      return tooManyRequestsResponse(userLimit.retryAfterSeconds);
    }
    if (!ipLimit.allowed) {
      return tooManyRequestsResponse(ipLimit.retryAfterSeconds);
    }

    const userDoc = await usersCol.findOne({
      usernameNormalized: userCheck.usernameNormalized,
    });

    if (!userDoc || !userDoc._id) {
      await verifyDummyPassword(passCheck.password);
      return NextResponse.json(
        { error: 'Usuário ou senha inválidos.' },
        { status: 401 }
      );
    }

    const passwordValid = await verifyPassword(
      passCheck.password,
      userDoc.passwordHash
    );
    if (!passwordValid) {
      return NextResponse.json(
        { error: 'Usuário ou senha inválidos.' },
        { status: 401 }
      );
    }

    await deleteMatchingSessionForCookie(
      db,
      userDoc._id,
      extractRefreshCookie(req)
    );

    const [saveDoc, issuedSession] = await Promise.all([
      savesCol.findOne({ userId: userDoc._id }),
      issueRefreshTokenForUser(db, userDoc._id, req),
    ]);

    const token = await signSessionTokenAsync(db, {
      userIdHex: userDoc._id.toHexString(),
      sessionIdHex: issuedSession.sessionIdHex,
      username: userDoc.username,
      usernameNormalized: userDoc.usernameNormalized,
    });

    const res = NextResponse.json(
      {
        token,
        user: { username: userDoc.username },
        cloudData: formatCloudPayloadResponse(saveDoc),
      },
      { status: 200 }
    );
    res.headers.append(
      'Set-Cookie',
      buildRefreshCookieHeader(req, issuedSession.rawToken)
    );
    return res;
  } catch {
    return NextResponse.json(
      {
        error:
          'Não foi possível conectar ao MongoDB Atlas no momento. Verifique a URI de acesso e tente novamente.',
      },
      { status: 502 }
    );
  }
}
