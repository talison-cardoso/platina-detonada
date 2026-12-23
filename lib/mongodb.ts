import { Db, MongoClient, ObjectId } from 'mongodb';
import { GameSaveState, GlobalPreferencesState } from '@/lib/types';

export interface CloudUserDocument {
  _id?: ObjectId;
  username: string;
  usernameNormalized: string;
  passwordHash: string;
  recoveryCodeHash?: string;
  recoveryCodeUpdatedAt?: Date;
  passwordUpdatedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CloudSaveDocument {
  _id?: ObjectId;
  userId: ObjectId;
  usernameNormalized: string;
  global: GlobalPreferencesState;
  saves: Record<string, GameSaveState>;
  syncVersion?: number;
  updatedAt: Date;
}

export interface CloudRefreshTokenDocument {
  _id?: ObjectId;
  userId: ObjectId;
  tokenHash: string;
  pendingTokenHash?: string;
  pendingTokenIssuedAt?: Date;
  tokenRotatedAt?: Date;
  prevTokenHash?: string;
  prevTokenGraceUntil?: Date;
  deviceLabel?: string;
  createdAt: Date;
  lastUsedAt?: Date;
  expiresAt: Date;
}

export interface CloudRateLimitDocument {
  _id?: ObjectId;
  key: string;
  count: number;
  windowStart: Date;
  expiresAt: Date;
}

export interface CloudSystemConfigDocument {
  _id: string;
  secretHex: string;
  createdAt: Date;
  updatedAt: Date;
}

interface MongoGlobalCache {
  clientPromise?: Promise<MongoClient>;
  clientUri?: string;
  indexesReady?: boolean;
}

const globalForMongo = globalThis as typeof globalThis & {
  __pokeplatinaMongo?: MongoGlobalCache;
};

const DB_NAME = 'pokeplatina';

function getMongoUri(): string | null {
  const raw = process.env.MONGODB_URI?.trim();
  if (!raw) return null;
  if (!raw.startsWith('mongodb://') && !raw.startsWith('mongodb+srv://')) {
    return null;
  }
  return raw;
}

export function isMongoConfigured(): boolean {
  return getMongoUri() !== null;
}

function resolveDatabaseName(uri: string): string {
  const envDb = process.env.MONGODB_DB_NAME?.trim();
  if (envDb) return envDb;

  try {
    const parsed = new URL(uri);
    const pathName = parsed.pathname.replace(/^\/+/, '').split('/')[0];
    if (pathName) return pathName;
  } catch {
    // Fallback to default database name when URI omits a path
  }
  return DB_NAME;
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = getMongoUri();
  if (!uri) {
    throw new Error('MONGODB_URI_NOT_CONFIGURED');
  }

  if (!globalForMongo.__pokeplatinaMongo) {
    globalForMongo.__pokeplatinaMongo = {};
  }

  const cache = globalForMongo.__pokeplatinaMongo;
  if (!cache.clientPromise || cache.clientUri !== uri) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    cache.clientUri = uri;
    cache.indexesReady = false;
    cache.clientPromise = client.connect().catch((err) => {
      cache.clientPromise = undefined;
      throw err;
    });
  }

  return cache.clientPromise;
}

export async function getMongoDb(): Promise<Db> {
  const uri = getMongoUri();
  if (!uri) {
    throw new Error('MONGODB_URI_NOT_CONFIGURED');
  }

  const client = await getMongoClient();
  const db = client.db(resolveDatabaseName(uri));

  const cache = globalForMongo.__pokeplatinaMongo;
  if (cache && !cache.indexesReady) {
    const refreshTokensCol = db.collection<CloudRefreshTokenDocument>(
      'cloud_refresh_tokens'
    );
    const rateLimitsCol = db.collection<CloudRateLimitDocument>(
      'cloud_rate_limits'
    );
    await Promise.all([
      db
        .collection<CloudUserDocument>('cloud_users')
        .createIndex({ usernameNormalized: 1 }, { unique: true }),
      db
        .collection<CloudSaveDocument>('cloud_saves')
        .createIndex({ userId: 1 }, { unique: true }),
      refreshTokensCol.createIndex({ tokenHash: 1 }, { unique: true }),
      refreshTokensCol.createIndex({ pendingTokenHash: 1 }, { sparse: true }),
      refreshTokensCol.createIndex({ prevTokenHash: 1 }, { sparse: true }),
      refreshTokensCol.createIndex({ userId: 1, createdAt: -1 }),
      refreshTokensCol.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      rateLimitsCol.createIndex({ key: 1 }, { unique: true }),
      rateLimitsCol.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    ]);
    cache.indexesReady = true;
  }

  return db;
}
