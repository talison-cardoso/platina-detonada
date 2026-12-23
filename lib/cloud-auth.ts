import {
  createHash,
  createHmac,
  randomBytes,
  randomInt,
  scrypt,
  timingSafeEqual,
} from 'node:crypto';
import { promisify } from 'node:util';
import type { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import { type Db, ObjectId } from 'mongodb';
import type {
  CloudRateLimitDocument,
  CloudRefreshTokenDocument,
  CloudSystemConfigDocument,
  CloudUserDocument,
} from '@/lib/mongodb';
import {
  sanitizeGameSave,
  sanitizeGlobalPreferences,
} from '@/lib/storage';
import { CloudSyncPayload, GameSaveState } from '@/lib/types';

const scryptAsync = promisify(scrypt);

const USERNAME_REGEX = /^[a-zA-Z0-9_.-]{3,24}$/;
const GAME_ID_REGEX = /^[a-z0-9_-]{2,32}$/i;
const OBJECT_ID_HEX_REGEX = /^[a-f0-9]{24}$/i;
const REFRESH_TOKEN_FORMAT_REGEX = /^[A-Za-z0-9_-]{20,128}$/;

// Unambiguous alphabet (excludes 0, O, 1, I) for readable recovery codes
const RECOVERY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const RECOVERY_CODE_PREFIX = 'PKPL';
const RECOVERY_CODE_BODY_LEN = 12;
const RECOVERY_CODE_NORMALIZED_REGEX = new RegExp(
  `^${RECOVERY_CODE_PREFIX}[${RECOVERY_ALPHABET}]{${RECOVERY_CODE_BODY_LEN}}$`
);

export const ACCESS_TOKEN_TTL_SECONDS = 60 * 15; // 15 minutes
export const REFRESH_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 10; // 10 days (sliding)
export const REFRESH_TOKEN_ROTATION_INTERVAL_MS = 1000 * 60 * 60 * 24; // Rotate every 24h once confirmed
export const PENDING_ROTATION_REISSUE_MS = 1000 * 30; // Wait 30s before replacing an unconfirmed rotated token
export const REFRESH_COOKIE_NAME = 'pokeplatina_rt';
const MAX_REFRESH_TOKENS_PER_USER = 10;
const BCRYPT_ROUNDS = 12;
const DUMMY_PASSWORD_HASH =
  '$2a$12$C6UzMDM.H6dfI/f/IKcEeO2M1z9C0qX8R5Q3l6dF3W0gX8P5sQ6xC';

const FORBIDDEN_RECORD_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
]);

interface SessionTokenPayload {
  sub: string;
  sid?: string;
  username: string;
  usernameNormalized: string;
  iat: number;
  exp: number;
}

const globalForSecret = globalThis as typeof globalThis & {
  __pokeplatinaCloudSessionSecret?: Buffer;
  __pokeplatinaCloudSessionSecretPromise?: Promise<Buffer>;
};

export async function getSessionSecretAsync(db: Db): Promise<Buffer> {
  const envSecret = process.env.CLOUD_SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return Buffer.from(envSecret, 'utf8');
  }

  if (globalForSecret.__pokeplatinaCloudSessionSecret) {
    return globalForSecret.__pokeplatinaCloudSessionSecret;
  }

  if (!globalForSecret.__pokeplatinaCloudSessionSecretPromise) {
    globalForSecret.__pokeplatinaCloudSessionSecretPromise = (async () => {
      const col = db.collection<CloudSystemConfigDocument>('cloud_system_config');
      const now = new Date();
      const generatedHex = randomBytes(32).toString('hex');
      const doc = await col.findOneAndUpdate(
        { _id: 'session_signing_secret' },
        {
          $setOnInsert: {
            secretHex: generatedHex,
            createdAt: now,
            updatedAt: now,
          },
        },
        { upsert: true, returnDocument: 'after' }
      );
      const hex = doc?.secretHex && /^[a-f0-9]{64,}$/i.test(doc.secretHex)
        ? doc.secretHex
        : generatedHex;
      const buf = Buffer.from(hex, 'hex');
      globalForSecret.__pokeplatinaCloudSessionSecret = buf;
      return buf;
    })().catch((err) => {
      globalForSecret.__pokeplatinaCloudSessionSecretPromise = undefined;
      throw err;
    });
  }

  return globalForSecret.__pokeplatinaCloudSessionSecretPromise;
}

export function validateUsernameInput(raw: unknown):
  | { ok: true; username: string; usernameNormalized: string }
  | { ok: false; error: string } {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'Informe um nome de usuário válido.' };
  }
  const trimmed = raw.trim();
  if (!USERNAME_REGEX.test(trimmed)) {
    return {
      ok: false,
      error:
        'O nome de usuário deve ter entre 3 e 24 caracteres (letras, números, ".", "_" ou "-").',
    };
  }
  return {
    ok: true,
    username: trimmed,
    usernameNormalized: trimmed.toLowerCase(),
  };
}

export function validatePasswordInput(raw: unknown):
  | { ok: true; password: string }
  | { ok: false; error: string } {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'Informe uma senha válida.' };
  }
  if (raw.length < 6) {
    return {
      ok: false,
      error: 'A senha deve ter pelo menos 6 caracteres.',
    };
  }
  if (Buffer.byteLength(raw, 'utf8') > 72) {
    return {
      ok: false,
      error: 'A senha deve ter no máximo 72 caracteres.',
    };
  }
  return { ok: true, password: raw };
}

export function generateRecoveryCode(): string {
  let body = '';
  for (let i = 0; i < RECOVERY_CODE_BODY_LEN; i += 1) {
    body += RECOVERY_ALPHABET[randomInt(0, RECOVERY_ALPHABET.length)];
  }
  return `${RECOVERY_CODE_PREFIX}-${body.slice(0, 4)}-${body.slice(4, 8)}-${body.slice(8, 12)}`;
}

export function normalizeRecoveryCodeInput(raw: unknown):
  | { ok: true; normalized: string }
  | { ok: false; error: string } {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'Informe um código de recuperação válido.' };
  }
  const compact = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!RECOVERY_CODE_NORMALIZED_REGEX.test(compact)) {
    return {
      ok: false,
      error:
        'Formato inválido. Use o código recebido no cadastro (ex.: PKPL-XXXX-XXXX-XXXX).',
    };
  }
  return { ok: true, normalized: compact };
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export async function hashRecoveryCode(code: string): Promise<string> {
  const compact = code.toUpperCase().replace(/[^A-Z0-9]/g, '');
  return bcrypt.hash(compact, BCRYPT_ROUNDS);
}

export async function verifyRecoveryCode(
  normalizedCode: string,
  storedHash: string | undefined
): Promise<boolean> {
  if (!storedHash) {
    await bcrypt.compare(normalizedCode, DUMMY_PASSWORD_HASH).catch(() => false);
    return false;
  }
  try {
    return await bcrypt.compare(normalizedCode, storedHash);
  } catch {
    return false;
  }
}

export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  if (
    storedHash.startsWith('$2a$') ||
    storedHash.startsWith('$2b$') ||
    storedHash.startsWith('$2y$')
  ) {
    try {
      return await bcrypt.compare(password, storedHash);
    } catch {
      return false;
    }
  }

  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;

  try {
    const expectedBuf = Buffer.from(expectedHex, 'hex');
    const derived = (await scryptAsync(password, salt, expectedBuf.length)) as Buffer;
    if (derived.length !== expectedBuf.length) return false;
    return timingSafeEqual(derived, expectedBuf);
  } catch {
    return false;
  }
}

export async function verifyDummyPassword(password: string): Promise<void> {
  await bcrypt.compare(password, DUMMY_PASSWORD_HASH).catch(() => false);
}

export async function signSessionTokenAsync(
  db: Db,
  params: {
    userIdHex: string;
    sessionIdHex?: string;
    username: string;
    usernameNormalized: string;
  }
): Promise<string> {
  const secret = await getSessionSecretAsync(db);
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionTokenPayload = {
    sub: params.userIdHex,
    sid: params.sessionIdHex,
    username: params.username,
    usernameNormalized: params.usernameNormalized,
    iat: now,
    exp: now + ACCESS_TOKEN_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url'
  );
  const sig = createHmac('sha256', secret)
    .update(payloadB64)
    .digest('base64url');
  return `${payloadB64}.${sig}`;
}

export async function verifyBearerTokenAsync(
  db: Db,
  authHeader: string | null
): Promise<SessionTokenPayload | null> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice(7).trim();
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;

  const payloadB64 = token.slice(0, dotIdx);
  const sigB64 = token.slice(dotIdx + 1);
  if (!payloadB64 || !sigB64) return null;

  try {
    const secret = await getSessionSecretAsync(db);
    const expectedSig = createHmac('sha256', secret)
      .update(payloadB64)
      .digest();
    const providedSig = Buffer.from(sigB64, 'base64url');
    if (
      providedSig.length !== expectedSig.length ||
      !timingSafeEqual(providedSig, expectedSig)
    ) {
      return null;
    }

    const decoded = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as Partial<SessionTokenPayload>;

    if (
      typeof decoded.sub !== 'string' ||
      !OBJECT_ID_HEX_REGEX.test(decoded.sub) ||
      typeof decoded.username !== 'string' ||
      typeof decoded.usernameNormalized !== 'string' ||
      typeof decoded.exp !== 'number'
    ) {
      return null;
    }

    if (
      decoded.sid !== undefined &&
      (typeof decoded.sid !== 'string' || !OBJECT_ID_HEX_REGEX.test(decoded.sid))
    ) {
      return null;
    }

    const now = Math.floor(Date.now() / 1000);
    if (decoded.exp <= now) {
      return null;
    }

    return {
      sub: decoded.sub,
      sid: decoded.sid,
      username: decoded.username,
      usernameNormalized: decoded.usernameNormalized,
      iat: typeof decoded.iat === 'number' ? decoded.iat : now,
      exp: decoded.exp,
    };
  } catch {
    return null;
  }
}

export async function authenticateCloudRequest(
  db: Db,
  req: NextRequest
): Promise<{
  userId: ObjectId;
  sessionIdHex: string | null;
  user: CloudUserDocument;
} | null> {
  const tokenPayload = await verifyBearerTokenAsync(
    db,
    req.headers.get('authorization')
  );
  if (!tokenPayload) {
    return null;
  }

  const userId = new ObjectId(tokenPayload.sub);
  const user = await db
    .collection<CloudUserDocument>('cloud_users')
    .findOne(
      { _id: userId, usernameNormalized: tokenPayload.usernameNormalized },
      {
        projection: {
          _id: 1,
          username: 1,
          usernameNormalized: 1,
          passwordHash: 1,
          recoveryCodeHash: 1,
          passwordUpdatedAt: 1,
          recoveryCodeUpdatedAt: 1,
        },
      }
    );

  if (!user || !user._id) {
    return null;
  }

  // Enforce instant session revocation when token carries a session id
  if (tokenPayload.sid) {
    const activeSession = await db
      .collection<CloudRefreshTokenDocument>('cloud_refresh_tokens')
      .findOne(
        {
          _id: new ObjectId(tokenPayload.sid),
          userId: user._id,
          expiresAt: { $gt: new Date() },
        },
        { projection: { _id: 1 } }
      );
    if (!activeSession) {
      return null;
    }
    return { userId: user._id, sessionIdHex: tokenPayload.sid, user };
  }

  return { userId: user._id, sessionIdHex: null, user };
}

export function generateRefreshToken(): string {
  return randomBytes(32).toString('base64url');
}

export function hashRefreshToken(rawToken: string): string {
  return createHash('sha256').update(rawToken, 'utf8').digest('hex');
}

export function extractRefreshCookie(req: NextRequest): string | null {
  const value = req.cookies.get(REFRESH_COOKIE_NAME)?.value?.trim();
  if (!value || !REFRESH_TOKEN_FORMAT_REGEX.test(value)) {
    return null;
  }
  return value;
}

export function hasRawRefreshCookie(req: NextRequest): boolean {
  return Boolean(req.cookies.get(REFRESH_COOKIE_NAME)?.value);
}

function isHttpsRequest(req: NextRequest): boolean {
  const forwardedProto = req.headers.get('x-forwarded-proto')?.toLowerCase() ?? '';
  const origin = req.headers.get('origin')?.toLowerCase() ?? '';
  return (
    forwardedProto.includes('https') ||
    origin.startsWith('https://') ||
    req.nextUrl.protocol === 'https:'
  );
}

export function buildRefreshCookieHeader(
  req: NextRequest,
  rawToken: string
): string {
  const expiresAt = new Date(
    Date.now() + REFRESH_TOKEN_TTL_SECONDS * 1000
  ).toUTCString();
  const parts = [
    `${REFRESH_COOKIE_NAME}=${rawToken}`,
    'Path=/api/cloud',
    `Max-Age=${REFRESH_TOKEN_TTL_SECONDS}`,
    `Expires=${expiresAt}`,
    'HttpOnly',
  ];
  if (isHttpsRequest(req)) {
    parts.push('Secure', 'SameSite=None', 'Partitioned');
  } else {
    parts.push('SameSite=Lax');
  }
  return parts.join('; ');
}

export function buildClearRefreshCookieHeader(req: NextRequest): string {
  const parts = [
    `${REFRESH_COOKIE_NAME}=`,
    'Path=/api/cloud',
    'Max-Age=0',
    'Expires=Thu, 01 Jan 1970 00:00:00 GMT',
    'HttpOnly',
  ];
  if (isHttpsRequest(req)) {
    parts.push('Secure', 'SameSite=None', 'Partitioned');
  } else {
    parts.push('SameSite=Lax');
  }
  return parts.join('; ');
}

export function verifyCookieCsrfRequest(req: NextRequest): boolean {
  if (req.headers.get('x-requested-with') !== 'XMLHttpRequest') {
    return false;
  }

  const forwardedHost = req.headers
    .get('x-forwarded-host')
    ?.split(',')[0]
    ?.trim()
    .toLowerCase();
  const hostHeader = req.headers.get('host')?.trim().toLowerCase();
  const expectedHosts = new Set(
    [forwardedHost, hostHeader].filter((h): h is string => Boolean(h))
  );

  const originHeader = req.headers.get('origin');
  if (originHeader) {
    try {
      const originHost = new URL(originHeader).host.toLowerCase();
      return expectedHosts.size === 0 || expectedHosts.has(originHost);
    } catch {
      return false;
    }
  }

  const refererHeader = req.headers.get('referer');
  if (refererHeader) {
    try {
      const refererHost = new URL(refererHeader).host.toLowerCase();
      return expectedHosts.size === 0 || expectedHosts.has(refererHost);
    } catch {
      return false;
    }
  }

  return true;
}

export function parseDeviceLabel(userAgent: string | null): string {
  if (!userAgent) return 'Navegador desconhecido';
  const ua = userAgent.slice(0, 300);

  let browser = 'Navegador';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera';
  else if (/SamsungBrowser/i.test(ua)) browser = 'Samsung Internet';
  else if (/CriOS|Chrome\//i.test(ua)) browser = 'Chrome';
  else if (/FxiOS|Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/Safari\//i.test(ua)) browser = 'Safari';

  let os = 'Dispositivo';
  if (/iPhone/i.test(ua)) os = 'iPhone';
  else if (/iPad/i.test(ua)) os = 'iPad';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/Windows NT/i.test(ua)) os = 'Windows';
  else if (/Mac OS X|Macintosh/i.test(ua)) os = 'macOS';
  else if (/CrOS/i.test(ua)) os = 'ChromeOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  return `${browser} · ${os}`.slice(0, 60);
}

function extractClientIpHash(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const realIp = req.headers.get('x-real-ip')?.trim();
  const raw = forwarded || realIp || 'unknown';
  return createHash('sha256').update(raw, 'utf8').digest('hex').slice(0, 24);
}

export async function checkRateLimit(
  db: Db,
  params: {
    req: NextRequest;
    bucket: string;
    scopeKey?: string;
    maxAttempts: number;
    windowSeconds: number;
  }
): Promise<{ allowed: true } | { allowed: false; retryAfterSeconds: number }> {
  const ipHash = extractClientIpHash(params.req);
  const key = createHash('sha256')
    .update(`${params.bucket}:${ipHash}:${params.scopeKey ?? ''}`, 'utf8')
    .digest('hex');

  const col = db.collection<CloudRateLimitDocument>('cloud_rate_limits');
  const now = new Date();
  const windowMs = params.windowSeconds * 1000;
  const expiresAt = new Date(now.getTime() + windowMs);

  // Clean up expired record first so window restarts cleanly
  await col.deleteOne({ key, expiresAt: { $lte: now } });

  const doc = await col.findOneAndUpdate(
    { key },
    {
      $inc: { count: 1 },
      $setOnInsert: {
        windowStart: now,
        expiresAt,
      },
    },
    { upsert: true, returnDocument: 'after' }
  );

  if (doc && doc.count > params.maxAttempts) {
    const remainingMs = Math.max(1000, doc.expiresAt.getTime() - now.getTime());
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil(remainingMs / 1000),
    };
  }

  return { allowed: true };
}

export async function issueRefreshTokenForUser(
  db: Db,
  userId: ObjectId,
  req: NextRequest,
  deviceLabelOverride?: string
): Promise<{ rawToken: string; sessionIdHex: string }> {
  const col = db.collection<CloudRefreshTokenDocument>('cloud_refresh_tokens');
  const rawToken = generateRefreshToken();
  const tokenHash = hashRefreshToken(rawToken);
  const now = new Date();
  const expiresAt = new Date(
    now.getTime() + REFRESH_TOKEN_TTL_SECONDS * 1000
  );
  const sessionId = new ObjectId();
  const deviceLabel =
    deviceLabelOverride ?? parseDeviceLabel(req.headers.get('user-agent'));

  // Purge expired tokens for this user + cap active sessions
  await col.deleteMany({
    userId,
    expiresAt: { $lte: now },
  });

  await col.insertOne({
    _id: sessionId,
    userId,
    tokenHash,
    tokenRotatedAt: now,
    deviceLabel,
    createdAt: now,
    lastUsedAt: now,
    expiresAt,
  });

  const activeTokens = await col
    .find({ userId }, { projection: { _id: 1 } })
    .sort({ lastUsedAt: -1, createdAt: -1 })
    .skip(MAX_REFRESH_TOKENS_PER_USER)
    .toArray();

  if (activeTokens.length > 0) {
    await col.deleteMany({
      _id: { $in: activeTokens.map((t) => t._id!) },
    });
  }

  return { rawToken, sessionIdHex: sessionId.toHexString() };
}

export async function deleteMatchingSessionForCookie(
  db: Db,
  userId: ObjectId,
  rawToken: string | null
): Promise<void> {
  if (!rawToken) return;
  const tokenHash = hashRefreshToken(rawToken);
  await db
    .collection<CloudRefreshTokenDocument>('cloud_refresh_tokens')
    .deleteMany({
      userId,
      $or: [
        { tokenHash },
        { pendingTokenHash: tokenHash },
        { prevTokenHash: tokenHash },
      ],
    });
}

export function isObjectIdHex(value: string): boolean {
  return OBJECT_ID_HEX_REGEX.test(value);
}

function isPlainRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

export function sanitizeCloudSyncBody(raw: unknown):
  | {
      ok: true;
      data: {
        global: ReturnType<typeof sanitizeGlobalPreferences>;
        saves: Record<string, GameSaveState>;
        expectedVersion: number | null;
        forceOverwrite: boolean;
      };
    }
  | { ok: false; error: string } {
  if (!isPlainRecord(raw)) {
    return { ok: false, error: 'Formato de sincronização inválido.' };
  }

  const global = sanitizeGlobalPreferences(raw.global);
  global.raUsername = global.raUsername.slice(0, 40);

  const saves: Record<string, GameSaveState> = {};
  if (isPlainRecord(raw.saves)) {
    let saveCount = 0;
    for (const [rawGameId, rawSave] of Object.entries(raw.saves)) {
      if (saveCount >= 20) break;
      if (
        !GAME_ID_REGEX.test(rawGameId) ||
        FORBIDDEN_RECORD_KEYS.has(rawGameId)
      ) {
        continue;
      }
      const cleanSave = sanitizeGameSave(rawGameId.toLowerCase(), rawSave);
      if (cleanSave.journeyStarted) {
        cleanSave.notes = cleanSave.notes.slice(0, 10000);
        cleanSave.completedStepIds = cleanSave.completedStepIds.slice(0, 1000);
        cleanSave.caughtPokemonIds = cleanSave.caughtPokemonIds.slice(0, 1000);
        cleanSave.evolvedPokemonIds = cleanSave.evolvedPokemonIds.slice(0, 1000);
        cleanSave.manualAchievementIds = cleanSave.manualAchievementIds.slice(0, 500);
        saves[cleanSave.gameId] = cleanSave;
        saveCount += 1;
      }
    }
  }

  const expectedVersion =
    typeof raw.expectedVersion === 'number' &&
    Number.isInteger(raw.expectedVersion) &&
    raw.expectedVersion >= 0
      ? raw.expectedVersion
      : null;
  const forceOverwrite = raw.forceOverwrite === true;

  return {
    ok: true,
    data: {
      global,
      saves,
      expectedVersion,
      forceOverwrite,
    },
  };
}

export function formatCloudPayloadResponse(
  doc: {
    global: ReturnType<typeof sanitizeGlobalPreferences>;
    saves: Record<string, GameSaveState>;
    syncVersion?: number;
    updatedAt?: Date;
  } | null
): CloudSyncPayload | null {
  if (!doc) return null;
  const syncVersion =
    typeof doc.syncVersion === 'number' &&
    Number.isInteger(doc.syncVersion) &&
    doc.syncVersion >= 0
      ? doc.syncVersion
      : 0;

  return {
    global: sanitizeGlobalPreferences(doc.global),
    saves: doc.saves ?? {},
    syncVersion,
    updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : undefined,
  };
}
