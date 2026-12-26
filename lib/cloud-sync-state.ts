import { GameSaveState, GlobalPreferencesState } from '@/lib/types';

export const CLOUD_SYNC_META_STORAGE_KEY = 'pokeplatina:cloud-sync-meta:v1';
const CLOUD_SYNC_CHANNEL_NAME = 'pokeplatina:cloud-sync-v1';

export interface CloudSyncMeta {
  usernameNormalized: string;
  baseVersion: number;
  lastSyncedCoreHash: string | null;
  pendingMutation: boolean;
  lastSyncedAt: string | null;
  updatedByTabId?: string;
}

export type CloudBroadcastMessage =
  | {
      type: 'META_UPDATED';
      senderId: string;
      meta: CloudSyncMeta;
    }
  | {
      type: 'SIGNED_OUT';
      senderId: string;
    };

let localTabIdCache: string | null = null;

export function getCloudTabId(): string {
  if (localTabIdCache) return localTabIdCache;
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    localTabIdCache = crypto.randomUUID();
  } else {
    localTabIdCache = `tab-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
  return localTabIdCache;
}

function fnv1aPairHash(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= code + ((i & 0xff) << 1);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `${input.length.toString(36)}:${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

function dedupeAndSortStrings(arr: readonly string[]): string[] {
  return Array.from(new Set(arr)).sort((a, b) => a.localeCompare(b));
}

function dedupeAndSortNumbers(arr: readonly number[]): number[] {
  return Array.from(new Set(arr)).sort((a, b) => a - b);
}

/**
 * Computes a deterministic, key-order-independent hash of global preferences + started saves,
 * ignoring volatile metadata timestamps (`updatedAt`) so semantically identical payloads match.
 */
export function computeCoreSyncHash(
  global: GlobalPreferencesState,
  saves: Record<string, GameSaveState>
): string {
  const canonicalGlobal = {
    activeGameId: global.activeGameId,
    compactMode: Boolean(global.compactMode),
    displayFontMode: global.displayFontMode,
    expertMode: Boolean(global.expertMode),
    favoriteGameIds: dedupeAndSortStrings(global.favoriteGameIds ?? []),
    raLivePolling: Boolean(global.raLivePolling),
    raUsername: (global.raUsername ?? '').trim(),
    floatingMapEnabled: Boolean(global.floatingMapEnabled),
    showPokemonSprites: Boolean(global.showPokemonSprites),
    soundEffectsEnabled: Boolean(global.soundEffectsEnabled),
    spriteStyle: global.spriteStyle,
    theme: global.theme,
    typeBadgeDisplay: global.typeBadgeDisplay,
    typeBadgeStyle: global.typeBadgeStyle,
  };

  const startedGameIds = Object.keys(saves)
    .filter((gameId) => saves[gameId]?.journeyStarted)
    .sort((a, b) => a.localeCompare(b));

  const canonicalSaves: Record<string, unknown> = {};
  for (const gameId of startedGameIds) {
    const s = saves[gameId];
    if (!s) continue;
    canonicalSaves[gameId] = {
      activeChapterId: s.activeChapterId,
      caughtPokemonIds: dedupeAndSortNumbers(s.caughtPokemonIds ?? []),
      completedStepIds: dedupeAndSortStrings(s.completedStepIds ?? []),
      evolvedPokemonIds: dedupeAndSortNumbers(s.evolvedPokemonIds ?? []),
      gameId: s.gameId,
      journeyStarted: true,
      manualAchievementIds: dedupeAndSortStrings(s.manualAchievementIds ?? []),
      notes: s.notes ?? '',
      raGameId: s.raGameId,
      starter: s.starter,
      // Keep team slot order exact because slot positions 1..6 are user-arranged
      teamPokemonIds: [...(s.teamPokemonIds ?? [])],
    };
  }

  return fnv1aPairHash(
    JSON.stringify({ global: canonicalGlobal, saves: canonicalSaves })
  );
}

export function readCloudSyncMeta(): CloudSyncMeta | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CLOUD_SYNC_META_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CloudSyncMeta> | null;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      typeof parsed.usernameNormalized !== 'string' ||
      !parsed.usernameNormalized
    ) {
      return null;
    }
    const baseVersion =
      typeof parsed.baseVersion === 'number' &&
      Number.isInteger(parsed.baseVersion) &&
      parsed.baseVersion >= 0
        ? parsed.baseVersion
        : 0;
    return {
      usernameNormalized: parsed.usernameNormalized,
      baseVersion,
      lastSyncedCoreHash:
        typeof parsed.lastSyncedCoreHash === 'string'
          ? parsed.lastSyncedCoreHash
          : null,
      pendingMutation: Boolean(parsed.pendingMutation),
      lastSyncedAt:
        typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : null,
      updatedByTabId:
        typeof parsed.updatedByTabId === 'string'
          ? parsed.updatedByTabId
          : undefined,
    };
  } catch {
    return null;
  }
}

function broadcastCloudMessage(message: CloudBroadcastMessage): void {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') {
    return;
  }
  try {
    const channel = new BroadcastChannel(CLOUD_SYNC_CHANNEL_NAME);
    channel.postMessage(message);
    channel.close();
  } catch {
    // Ignore environments where BroadcastChannel is blocked
  }
}

export function writeCloudSyncMeta(
  meta: Omit<CloudSyncMeta, 'updatedByTabId'>,
  options?: { broadcast?: boolean }
): CloudSyncMeta {
  const fullMeta: CloudSyncMeta = {
    ...meta,
    updatedByTabId: getCloudTabId(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        CLOUD_SYNC_META_STORAGE_KEY,
        JSON.stringify(fullMeta)
      );
    } catch {
      // Ignore storage quota errors
    }
    if (options?.broadcast !== false) {
      broadcastCloudMessage({
        type: 'META_UPDATED',
        senderId: getCloudTabId(),
        meta: fullMeta,
      });
    }
  }
  return fullMeta;
}

export function clearCloudSyncMeta(options?: { broadcast?: boolean }): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(CLOUD_SYNC_META_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    if (options?.broadcast !== false) {
      broadcastCloudMessage({
        type: 'SIGNED_OUT',
        senderId: getCloudTabId(),
      });
    }
  }
}

/**
 * Synchronously flags that a local change happened since the last confirmed cloud version,
 * so even an immediate F5 or tab close preserves the pending sync intent across sessions.
 */
export function markCloudMutationPending(): void {
  const existing = readCloudSyncMeta();
  if (!existing) return;
  if (existing.pendingMutation) return;
  writeCloudSyncMeta(
    {
      ...existing,
      pendingMutation: true,
    },
    { broadcast: true }
  );
}

export function subscribeCloudSyncEvents(
  handler: (msg: CloudBroadcastMessage) => void
): () => void {
  if (typeof window === 'undefined') return () => {};
  const selfId = getCloudTabId();

  let channel: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel(CLOUD_SYNC_CHANNEL_NAME);
      channel.onmessage = (event: MessageEvent<CloudBroadcastMessage>) => {
        const msg = event.data;
        if (!msg || msg.senderId === selfId) return;
        handler(msg);
      };
    } catch {
      channel = null;
    }
  }

  const onStorage = (event: StorageEvent) => {
    if (event.key !== CLOUD_SYNC_META_STORAGE_KEY) return;
    if (!event.newValue) {
      handler({ type: 'SIGNED_OUT', senderId: 'storage' });
      return;
    }
    const latest = readCloudSyncMeta();
    if (!latest || latest.updatedByTabId === selfId) return;
    handler({
      type: 'META_UPDATED',
      senderId: latest.updatedByTabId ?? 'storage',
      meta: latest,
    });
  };

  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener('storage', onStorage);
    if (channel) {
      try {
        channel.close();
      } catch {
        // Ignore close errors
      }
    }
  };
}

let inTabLockQueue: Promise<unknown> = Promise.resolve();

/**
 * Coordinates cross-tab refresh/sync operations via Web Locks API when supported,
 * falling back to an in-tab sequential promise chain.
 */
export async function runWithCloudLock<T>(
  lockName: string,
  task: () => Promise<T>
): Promise<T> {
  if (
    typeof navigator !== 'undefined' &&
    navigator.locks &&
    typeof navigator.locks.request === 'function'
  ) {
    return navigator.locks.request(lockName, () => task());
  }

  const run = inTabLockQueue.then(task, task);
  inTabLockQueue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

export interface FormattedCloudSyncTime {
  /** Ex.: "hoje às 18:57", "ontem às 18:57", "em 22/12 às 18:57" */
  label: string;
  /** Compact variant for topbar pill: "18:57", "ontem 18:57", "22/12 18:57" */
  shortLabel: string;
  /** Always full date and time for tooltips: "24/12/2026 às 18:57" */
  fullLabel: string;
}

export function formatCloudSyncTimestamp(
  iso: string | null | undefined,
  now: Date = new Date()
): FormattedCloudSyncTime | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;

  const time = date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const dayMonth = date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
  });
  const fullDate = date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const fullLabel = `${fullDate} às ${time}`;

  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfTarget = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
  const diffDays = Math.round(
    (startOfToday.getTime() - startOfTarget.getTime()) / (24 * 60 * 60 * 1000)
  );

  if (diffDays === 0) {
    return { label: `hoje às ${time}`, shortLabel: time, fullLabel };
  }
  if (diffDays === 1) {
    return {
      label: `ontem às ${time}`,
      shortLabel: `ontem ${time}`,
      fullLabel,
    };
  }
  if (date.getFullYear() === now.getFullYear()) {
    return {
      label: `em ${dayMonth} às ${time}`,
      shortLabel: `${dayMonth} ${time}`,
      fullLabel,
    };
  }
  return {
    label: `em ${fullDate} às ${time}`,
    shortLabel: `${fullDate} ${time}`,
    fullLabel,
  };
}

