import { NextRequest, NextResponse } from 'next/server';
import {
  authenticateCloudRequest,
  buildClearRefreshCookieHeader,
  checkRateLimit,
  validatePasswordInput,
  verifyPassword,
} from '@/lib/cloud-auth';
import {
  CloudRefreshTokenDocument,
  CloudSaveDocument,
  CloudUserDocument,
  getMongoDb,
  isMongoConfigured,
} from '@/lib/mongodb';

interface DeleteAccountBody {
  currentPassword?: unknown;
  confirmUsername?: unknown;
}

export async function POST(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: 'Sincronização em nuvem não configurada no servidor.' },
      { status: 503 }
    );
  }

  let body: DeleteAccountBody;
  try {
    body = (await req.json()) as DeleteAccountBody;
  } catch {
    return NextResponse.json(
      { error: 'Corpo da requisição inválido.' },
      { status: 400 }
    );
  }

  const passCheck = validatePasswordInput(body.currentPassword);
  if (!passCheck.ok) {
    return NextResponse.json(
      { error: 'Informe sua senha atual para confirmar a exclusão.' },
      { status: 400 }
    );
  }

  const confirmUsername =
    typeof body.confirmUsername === 'string'
      ? body.confirmUsername.trim().toLowerCase()
      : '';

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
      bucket: 'account:delete',
      scopeKey: auth.userId.toHexString(),
      maxAttempts: 5,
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

    if (confirmUsername !== auth.user.usernameNormalized) {
      return NextResponse.json(
        {
          error: `Digite exatamente "${auth.user.username}" para confirmar a exclusão.`,
        },
        { status: 400 }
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

    await Promise.all([
      db
        .collection<CloudRefreshTokenDocument>('cloud_refresh_tokens')
        .deleteMany({ userId: auth.userId }),
      db
        .collection<CloudSaveDocument>('cloud_saves')
        .deleteOne({ userId: auth.userId }),
      db
        .collection<CloudUserDocument>('cloud_users')
        .deleteOne({ _id: auth.userId }),
    ]);

    const res = NextResponse.json({ ok: true }, { status: 200 });
    res.headers.append('Set-Cookie', buildClearRefreshCookieHeader(req));
    return res;
  } catch {
    return NextResponse.json(
      { error: 'Não foi possível excluir a conta na nuvem no momento.' },
      { status: 502 }
    );
  }
}
