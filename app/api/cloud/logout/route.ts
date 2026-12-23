import { NextRequest, NextResponse } from 'next/server';
import {
  buildClearRefreshCookieHeader,
  extractRefreshCookie,
  hashRefreshToken,
  verifyCookieCsrfRequest,
} from '@/lib/cloud-auth';
import {
  CloudRefreshTokenDocument,
  getMongoDb,
  isMongoConfigured,
} from '@/lib/mongodb';

export async function POST(req: NextRequest) {
  if (!verifyCookieCsrfRequest(req)) {
    return NextResponse.json(
      { error: 'Requisição de logout rejeitada.' },
      { status: 403 }
    );
  }

  const rawToken = extractRefreshCookie(req);
  if (rawToken && isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      const tokenHash = hashRefreshToken(rawToken);
      await db
        .collection<CloudRefreshTokenDocument>('cloud_refresh_tokens')
        .deleteOne({
          $or: [
            { tokenHash },
            { pendingTokenHash: tokenHash },
            { prevTokenHash: tokenHash, prevTokenGraceUntil: { $gt: new Date() } },
          ],
        });
    } catch {
      // Clear browser cookie even if MongoDB is temporarily unreachable
    }
  }

  const res = NextResponse.json({ ok: true }, { status: 200 });
  res.headers.append('Set-Cookie', buildClearRefreshCookieHeader(req));
  return res;
}
