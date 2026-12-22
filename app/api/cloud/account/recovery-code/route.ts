import { NextRequest, NextResponse } from 'next/server';
import {
  authenticateCloudRequest,
  checkRateLimit,
  generateRecoveryCode,
  hashRecoveryCode,
  validatePasswordInput,
  verifyPassword,
} from '@/lib/cloud-auth';
import {
  CloudUserDocument,
  getMongoDb,
  isMongoConfigured,
} from '@/lib/mongodb';

interface RegenerateRecoveryBody {
  currentPassword?: unknown;
}

export async function POST(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: 'Sincronização em nuvem não configurada no servidor.' },
      { status: 503 }
    );
  }

  let body: RegenerateRecoveryBody;
  try {
    body = (await req.json()) as RegenerateRecoveryBody;
  } catch {
    return NextResponse.json(
      { error: 'Corpo da requisição inválido.' },
      { status: 400 }
    );
  }

  const passCheck = validatePasswordInput(body.currentPassword);
  if (!passCheck.ok) {
    return NextResponse.json(
      { error: 'Informe sua senha atual para gerar um novo código.' },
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
      bucket: 'account:recovery',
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

    const validPassword = await verifyPassword(
      passCheck.password,
      auth.user.passwordHash
    );
    if (!validPassword) {
      return NextResponse.json(
        { error: 'Senha atual incorreta.' },
        { status: 401 }
      );
    }

    const recoveryCode = generateRecoveryCode();
    const recoveryCodeHash = await hashRecoveryCode(recoveryCode);
    const now = new Date();

    await db.collection<CloudUserDocument>('cloud_users').updateOne(
      { _id: auth.userId },
      {
        $set: {
          recoveryCodeHash,
          recoveryCodeUpdatedAt: now,
          updatedAt: now,
        },
      }
    );

    return NextResponse.json({ ok: true, recoveryCode }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Não foi possível gerar um novo código de recuperação.' },
      { status: 502 }
    );
  }
}
