import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import {
  authenticateCloudRequest,
  checkRateLimit,
  hashPassword,
  validatePasswordInput,
  verifyPassword,
} from '@/lib/cloud-auth';
import {
  CloudRefreshTokenDocument,
  CloudUserDocument,
  getMongoDb,
  isMongoConfigured,
} from '@/lib/mongodb';

interface PasswordChangeBody {
  currentPassword?: unknown;
  newPassword?: unknown;
}

export async function POST(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: 'Sincronização em nuvem não configurada no servidor.' },
      { status: 503 }
    );
  }

  let body: PasswordChangeBody;
  try {
    body = (await req.json()) as PasswordChangeBody;
  } catch {
    return NextResponse.json(
      { error: 'Corpo da requisição inválido.' },
      { status: 400 }
    );
  }

  const currentCheck = validatePasswordInput(body.currentPassword);
  if (!currentCheck.ok) {
    return NextResponse.json(
      { error: 'Informe sua senha atual.' },
      { status: 400 }
    );
  }

  const nextCheck = validatePasswordInput(body.newPassword);
  if (!nextCheck.ok) {
    return NextResponse.json({ error: nextCheck.error }, { status: 400 });
  }

  if (currentCheck.password === nextCheck.password) {
    return NextResponse.json(
      { error: 'A nova senha precisa ser diferente da senha atual.' },
      { status: 400 }
    );
  }

  try {
    const db = await getMongoDb();
    const auth = await authenticateCloudRequest(db, req);
    if (!auth) {
      return NextResponse.json(
        { error: 'Sessão expirada ou não autorizada.' },
        { status: 401 }
      );
    }

    const limit = await checkRateLimit(db, {
      req,
      bucket: 'account:password',
      scopeKey: auth.userId.toHexString(),
      maxAttempts: 6,
      windowSeconds: 15 * 60,
    });
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.',
          retryAfterSeconds: limit.retryAfterSeconds,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfterSeconds) },
        }
      );
    }

    const validCurrent = await verifyPassword(
      currentCheck.password,
      auth.user.passwordHash
    );
    if (!validCurrent) {
      return NextResponse.json(
        { error: 'Senha atual incorreta.' },
        { status: 401 }
      );
    }

    const newHash = await hashPassword(nextCheck.password);
    const now = new Date();

    const [, revokeRes] = await Promise.all([
      db.collection<CloudUserDocument>('cloud_users').updateOne(
        { _id: auth.userId },
        {
          $set: {
            passwordHash: newHash,
            passwordUpdatedAt: now,
            updatedAt: now,
          },
        }
      ),
      auth.sessionIdHex
        ? db
            .collection<CloudRefreshTokenDocument>('cloud_refresh_tokens')
            .deleteMany({
              userId: auth.userId,
              _id: { $ne: new ObjectId(auth.sessionIdHex) },
            })
        : db
            .collection<CloudRefreshTokenDocument>('cloud_refresh_tokens')
            .deleteMany({ userId: auth.userId }),
    ]);

    return NextResponse.json(
      { ok: true, revokedCount: revokeRes.deletedCount },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Não foi possível alterar a senha no momento.' },
      { status: 502 }
    );
  }
}
