import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import {
  authenticateCloudRequest,
  buildClearRefreshCookieHeader,
  isObjectIdHex,
} from '@/lib/cloud-auth';
import {
  CloudRefreshTokenDocument,
  getMongoDb,
  isMongoConfigured,
} from '@/lib/mongodb';
import { CloudSessionInfo } from '@/lib/types';

export async function GET(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: 'Sincronização em nuvem não configurada no servidor.' },
      { status: 503 }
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

    const now = new Date();
    const docs = await db
      .collection<CloudRefreshTokenDocument>('cloud_refresh_tokens')
      .find(
        { userId: auth.userId, expiresAt: { $gt: now } },
        {
          projection: {
            _id: 1,
            deviceLabel: 1,
            createdAt: 1,
            lastUsedAt: 1,
          },
        }
      )
      .sort({ lastUsedAt: -1, createdAt: -1 })
      .toArray();

    const sessions: CloudSessionInfo[] = docs
      .filter((doc) => doc._id)
      .map((doc) => ({
        id: doc._id!.toHexString(),
        deviceLabel: doc.deviceLabel ?? 'Navegador conectado',
        createdAt: doc.createdAt.toISOString(),
        lastUsedAt: (doc.lastUsedAt ?? doc.createdAt).toISOString(),
        isCurrent:
          auth.sessionIdHex !== null &&
          doc._id!.toHexString() === auth.sessionIdHex,
      }));

    return NextResponse.json({ sessions }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Não foi possível listar os dispositivos ativos.' },
      { status: 502 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: 'Sincronização em nuvem não configurada no servidor.' },
      { status: 503 }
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

    const col = db.collection<CloudRefreshTokenDocument>('cloud_refresh_tokens');
    const scope = req.nextUrl.searchParams.get('scope');
    const sessionIdParam = req.nextUrl.searchParams.get('id')?.trim() ?? '';

    if (scope === 'others') {
      if (!auth.sessionIdHex) {
        return NextResponse.json(
          { error: 'Não foi possível identificar a sessão atual.' },
          { status: 400 }
        );
      }
      const delRes = await col.deleteMany({
        userId: auth.userId,
        _id: { $ne: new ObjectId(auth.sessionIdHex) },
      });
      return NextResponse.json(
        { ok: true, revokedCount: delRes.deletedCount },
        { status: 200 }
      );
    }

    if (!isObjectIdHex(sessionIdParam)) {
      return NextResponse.json(
        { error: 'Identificador de dispositivo inválido.' },
        { status: 400 }
      );
    }

    const delRes = await col.deleteOne({
      _id: new ObjectId(sessionIdParam),
      userId: auth.userId,
    });

    if (delRes.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Sessão não encontrada ou já encerrada.' },
        { status: 404 }
      );
    }

    const revokedCurrent =
      auth.sessionIdHex !== null && sessionIdParam === auth.sessionIdHex;

    const res = NextResponse.json(
      { ok: true, revokedCount: 1, revokedCurrent },
      { status: 200 }
    );
    if (revokedCurrent) {
      res.headers.append('Set-Cookie', buildClearRefreshCookieHeader(req));
    }
    return res;
  } catch {
    return NextResponse.json(
      { error: 'Não foi possível encerrar a sessão selecionada.' },
      { status: 502 }
    );
  }
}

const MAX_DEVICE_LABEL_LENGTH = 48;

function sanitizeDeviceLabelInput(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length < 2 || cleaned.length > MAX_DEVICE_LABEL_LENGTH) {
    return null;
  }
  return cleaned;
}

export async function PATCH(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: 'Sincronização em nuvem não configurada no servidor.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'JSON inválido.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json(
      { error: 'Dados de requisição inválidos.' },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;
  const sessionId = typeof record.id === 'string' ? record.id.trim() : '';
  if (!isObjectIdHex(sessionId)) {
    return NextResponse.json(
      { error: 'Identificador de dispositivo inválido.' },
      { status: 400 }
    );
  }

  const nextLabel = sanitizeDeviceLabelInput(record.deviceLabel);
  if (!nextLabel) {
    return NextResponse.json(
      {
        error: `Informe um nome entre 2 e ${MAX_DEVICE_LABEL_LENGTH} caracteres.`,
      },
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

    const now = new Date();
    const col = db.collection<CloudRefreshTokenDocument>('cloud_refresh_tokens');
    const updatedDoc = await col.findOneAndUpdate(
      {
        _id: new ObjectId(sessionId),
        userId: auth.userId,
        expiresAt: { $gt: now },
      },
      {
        $set: {
          deviceLabel: nextLabel,
        },
      },
      {
        returnDocument: 'after',
        projection: {
          _id: 1,
          deviceLabel: 1,
          createdAt: 1,
          lastUsedAt: 1,
        },
      }
    );

    if (!updatedDoc || !updatedDoc._id) {
      return NextResponse.json(
        { error: 'Sessão não encontrada ou já encerrada.' },
        { status: 404 }
      );
    }

    const session: CloudSessionInfo = {
      id: updatedDoc._id.toHexString(),
      deviceLabel: updatedDoc.deviceLabel ?? nextLabel,
      createdAt: updatedDoc.createdAt.toISOString(),
      lastUsedAt: (updatedDoc.lastUsedAt ?? updatedDoc.createdAt).toISOString(),
      isCurrent:
        auth.sessionIdHex !== null &&
        updatedDoc._id.toHexString() === auth.sessionIdHex,
    };

    return NextResponse.json({ ok: true, session }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Não foi possível renomear o dispositivo.' },
      { status: 502 }
    );
  }
}
