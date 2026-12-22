import { NextRequest, NextResponse } from 'next/server';
import { getMongoDb, isMongoConfigured } from '@/lib/mongodb';

function classifyMongoError(err: unknown): { message: string; kind: string } {
  const name = err instanceof Error ? err.name : 'UnknownError';
  const msg = err instanceof Error ? err.message : '';
  const causeMsg =
    err instanceof Error && 'cause' in err && err.cause instanceof Error
      ? err.cause.message
      : '';
  const combined = `${name} ${msg} ${causeMsg}`.toLowerCase();

  if (
    combined.includes('auth') ||
    combined.includes('bad auth') ||
    combined.includes('authentication failed')
  ) {
    return {
      kind: 'auth_failed',
      message:
        'Falha de autenticação no MongoDB Atlas. Verifique o usuário e a senha na URI.',
    };
  }
  if (
    combined.includes('querysrv') ||
    combined.includes('enotfound') ||
    combined.includes('invalid scheme') ||
    combined.includes('mongoparseerror')
  ) {
    return {
      kind: 'invalid_uri',
      message:
        'Formato de URI ou endereço do cluster não encontrado no MongoDB Atlas.',
    };
  }
  if (
    combined.includes('tls') ||
    combined.includes('ssl') ||
    combined.includes('timed out') ||
    combined.includes('etimedout') ||
    combined.includes('server selection') ||
    combined.includes('mongoserverselectionerror') ||
    combined.includes('mongonetworkerror')
  ) {
    return {
      kind: 'network_blocked',
      message:
        'O servidor não conseguiu acessar o cluster no MongoDB Atlas. Libere o IP em Network Access (Allow Access from Anywhere: 0.0.0.0/0) no painel do Atlas.',
    };
  }
  return {
    kind: name,
    message:
      'Não foi possível concluir a conexão com o MongoDB Atlas no momento.',
  };
}

export async function GET(req: NextRequest) {
  const configured = isMongoConfigured();
  const shouldPing = req.nextUrl.searchParams.get('ping') === '1';

  if (!configured) {
    return NextResponse.json(
      {
        configured: false,
        connected: false,
      },
      { status: 200 }
    );
  }

  if (!shouldPing) {
    return NextResponse.json({ configured: true }, { status: 200 });
  }

  try {
    const db = await getMongoDb();
    await db.command({ ping: 1 });
    return NextResponse.json(
      {
        configured: true,
        connected: true,
        database: db.databaseName,
      },
      { status: 200 }
    );
  } catch (err) {
    const classified = classifyMongoError(err);
    return NextResponse.json(
      {
        configured: true,
        connected: false,
        reason: classified.kind,
        error: classified.message,
      },
      { status: 502 }
    );
  }
}
