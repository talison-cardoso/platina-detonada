import { NextRequest, NextResponse } from 'next/server';
import {
  authenticateCloudRequest,
  formatCloudPayloadResponse,
  sanitizeCloudSyncBody,
} from '@/lib/cloud-auth';
import {
  CloudSaveDocument,
  getMongoDb,
  isMongoConfigured,
} from '@/lib/mongodb';

const MAX_SYNC_PAYLOAD_BYTES = 1024 * 1024; // 1 MB

export async function GET(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      {
        configured: false,
        error: 'Sincronização em nuvem não configurada no servidor.',
      },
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

    const saveDoc = await db
      .collection<CloudSaveDocument>('cloud_saves')
      .findOne({ userId: auth.userId });

    return NextResponse.json(
      {
        user: { username: auth.user.username },
        cloudData: formatCloudPayloadResponse(saveDoc),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Erro ao carregar dados da nuvem no MongoDB Atlas.' },
      { status: 502 }
    );
  }
}

export async function PUT(req: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      {
        configured: false,
        error: 'Sincronização em nuvem não configurada no servidor.',
      },
      { status: 503 }
    );
  }

  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json(
      { error: 'Falha ao ler dados enviados.' },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_SYNC_PAYLOAD_BYTES) {
    return NextResponse.json(
      { error: 'Pacote de progresso excede o limite de 1 MB.' },
      { status: 413 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { error: 'JSON inválido.' },
      { status: 400 }
    );
  }

  const sanitized = sanitizeCloudSyncBody(rawBody);
  if (!sanitized.ok) {
    return NextResponse.json({ error: sanitized.error }, { status: 400 });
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

    const savesCol = db.collection<CloudSaveDocument>('cloud_saves');
    const now = new Date();
    const { expectedVersion, forceOverwrite } = sanitized.data;

    if (!forceOverwrite && expectedVersion !== null) {
      const existing = await savesCol.findOne({ userId: auth.userId });
      const currentVersion =
        existing && typeof existing.syncVersion === 'number'
          ? existing.syncVersion
          : 0;

      if (existing && currentVersion !== expectedVersion) {
        return NextResponse.json(
          {
            error:
              'Seu progresso na nuvem foi atualizado em outro dispositivo. Escolha como sincronizar.',
            code: 'VERSION_CONFLICT',
            cloudData: formatCloudPayloadResponse(existing),
          },
          { status: 409 }
        );
      }

      if (!existing && expectedVersion > 0) {
        return NextResponse.json(
          {
            error:
              'O estado da nuvem mudou. Recarregue os dados antes de enviar.',
            code: 'VERSION_CONFLICT',
            cloudData: null,
          },
          { status: 409 }
        );
      }

      const nextVersion = currentVersion + 1;

      if (!existing) {
        try {
          await savesCol.insertOne({
            userId: auth.userId,
            usernameNormalized: auth.user.usernameNormalized,
            global: sanitized.data.global,
            saves: sanitized.data.saves,
            syncVersion: nextVersion,
            updatedAt: now,
          });
        } catch {
          const latest = await savesCol.findOne({ userId: auth.userId });
          return NextResponse.json(
            {
              error:
                'Outro dispositivo enviou um save ao mesmo tempo. Escolha como sincronizar.',
              code: 'VERSION_CONFLICT',
              cloudData: formatCloudPayloadResponse(latest),
            },
            { status: 409 }
          );
        }
      } else {
        const versionFilter =
          expectedVersion === 0
            ? {
                userId: auth.userId,
                $or: [{ syncVersion: 0 }, { syncVersion: { $exists: false } }],
              }
            : { userId: auth.userId, syncVersion: expectedVersion };

        const updateRes = await savesCol.updateOne(versionFilter, {
          $set: {
            usernameNormalized: auth.user.usernameNormalized,
            global: sanitized.data.global,
            saves: sanitized.data.saves,
            syncVersion: nextVersion,
            updatedAt: now,
          },
          $unset: {
            raTranslations: '',
          } as unknown as Record<string, ''>,
        });

        if (updateRes.matchedCount === 0) {
          const latest = await savesCol.findOne({ userId: auth.userId });
          return NextResponse.json(
            {
              error:
                'Seu progresso na nuvem foi atualizado em outro dispositivo. Escolha como sincronizar.',
              code: 'VERSION_CONFLICT',
              cloudData: formatCloudPayloadResponse(latest),
            },
            { status: 409 }
          );
        }
      }

      return NextResponse.json(
        {
          ok: true,
          syncVersion: nextVersion,
          updatedAt: now.toISOString(),
        },
        { status: 200 }
      );
    }

    const updatedDoc = await savesCol.findOneAndUpdate(
      { userId: auth.userId },
      {
        $set: {
          userId: auth.userId,
          usernameNormalized: auth.user.usernameNormalized,
          global: sanitized.data.global,
          saves: sanitized.data.saves,
          updatedAt: now,
        },
        $unset: {
          raTranslations: '',
        } as unknown as Record<string, ''>,
        $inc: { syncVersion: 1 },
      },
      { upsert: true, returnDocument: 'after' }
    );

    const nextVersion =
      updatedDoc && typeof updatedDoc.syncVersion === 'number'
        ? updatedDoc.syncVersion
        : 1;

    return NextResponse.json(
      {
        ok: true,
        syncVersion: nextVersion,
        updatedAt: now.toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Erro ao salvar progresso no MongoDB Atlas.' },
      { status: 502 }
    );
  }
}
