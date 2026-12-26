import {
  POKEMON_GAMES,
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGoldSilverGame,
  isHgssGame,
  isHoennGame,
  isPlatinumGame,
  isRbyGame,
  isRubySapphireGame,
  isSinnohGame,
  isXyGame,
  isOrasGame,
  isSunMoonGame,
  isUltraSunMoonGame,
  isLetsGoGame,
  isSwordShieldGame,
  isBdspGame,
  isLegendsArceusGame,
  isScarletVioletGame,
  isLegendsZaGame,
  isYellowGame,
} from '@/data/games';
import { DEFAULT_APP_THEME, isValidAppThemeId } from '@/lib/themes';
import { markCloudMutationPending } from '@/lib/cloud-sync-state';
import {
  GameSaveState,
  GlobalPreferencesState,
  StarterId,
  UserProgressState,
} from '@/lib/types';

const LEGACY_STORAGE_KEY = 'kanto_platinum_firered_v1';
const GLOBAL_STORAGE_KEY = 'pokeplatina_global_v2';
const GAME_SAVE_KEY_PREFIX = 'pokeplatina_save_';
const GAME_SAVE_KEY_SUFFIX = '_v1';

export function getGameSaveStorageKey(gameId: string): string {
  const safeId = gameId.toLowerCase().replace(/[^a-z0-9_-]/g, '');
  return `${GAME_SAVE_KEY_PREFIX}${safeId}${GAME_SAVE_KEY_SUFFIX}`;
}

function getGameIdFromSaveKey(key: string): string | null {
  if (!key.startsWith(GAME_SAVE_KEY_PREFIX) || !key.endsWith(GAME_SAVE_KEY_SUFFIX)) {
    return null;
  }
  const id = key.slice(
    GAME_SAVE_KEY_PREFIX.length,
    key.length - GAME_SAVE_KEY_SUFFIX.length
  );
  return id || null;
}

export function getDefaultStarterForGame(gameId: string): StarterId {
  if (isYellowGame(gameId)) return 'pikachu';
  if (isHgssGame(gameId) || isGoldSilverGame(gameId) || isCrystalGame(gameId)) {
    return 'cyndaquil';
  }
  if (isHoennGame(gameId)) return 'mudkip';
  if (isSinnohGame(gameId)) return 'chimchar';
  if (isBlackWhiteGame(gameId) || isBlackWhite2Game(gameId)) return 'oshawott';
  if (isXyGame(gameId)) return 'froakie';
  if (isOrasGame(gameId)) return 'mudkip';
  if (isSunMoonGame(gameId) || isUltraSunMoonGame(gameId)) return 'rowlet';
  if (gameId === 'letsgopikachu') return 'pikachu';
  if (gameId === 'letsgoeevee') return 'eevee';
  if (isSwordShieldGame(gameId)) return 'scorbunny';
  if (isBdspGame(gameId)) return 'chimchar';
  if (isLegendsArceusGame(gameId)) return 'rowlet';
  if (isScarletVioletGame(gameId)) return 'fuecoco';
  if (isLegendsZaGame(gameId)) return 'totodile';
  return 'bulbasaur';
}

export function getDefaultRaGameIdForGame(gameId: string): number {
  const matched = POKEMON_GAMES.find((g) => g.id === gameId);
  if (matched?.type === 'objetivos') {
    return 0;
  }
  if (matched && matched.retroAchievementsId > 0) {
    return matched.retroAchievementsId;
  }
  if (gameId === 'red') return 724;
  if (gameId === 'blue') return 586;
  if (gameId === 'yellow') return 723;
  if (gameId === 'leafgreen') return 788;
  if (gameId === 'ruby') return 790;
  if (gameId === 'sapphire') return 791;
  if (isEmeraldGame(gameId)) return 668;
  if (gameId === 'gold') return 576;
  if (gameId === 'silver') return 722;
  if (isCrystalGame(gameId)) return 810;
  if (gameId === 'soulsilver') return 39076;
  if (isHgssGame(gameId)) return 7212;
  if (gameId === 'diamond') return 9852;
  if (gameId === 'pearl') return 25369;
  if (isPlatinumGame(gameId)) return 11732;
  if (gameId === 'black') return 3887;
  if (gameId === 'white') return 16211;
  if (gameId === 'black2') return 5853;
  if (gameId === 'white2' || isBlackWhite2Game(gameId)) return 16197;
  return 515;
}

export function getDefaultChapterIdForGame(gameId: string): string {
  if (isYellowGame(gameId)) return 'yel-cap-01';
  if (isRbyGame(gameId)) return 'rb-cap-01';
  if (isCrystalGame(gameId)) return 'cry-cap-01';
  if (isGoldSilverGame(gameId)) return 'gs-cap-01';
  if (isHgssGame(gameId)) return 'hgss-cap-01';
  if (isEmeraldGame(gameId)) return 'em-cap-01';
  if (isRubySapphireGame(gameId)) return 'rs-cap-01';
  if (isDiamondPearlGame(gameId)) return 'dp-cap-01';
  if (isPlatinumGame(gameId)) return 'pt-cap-01';
  if (isBlackWhiteGame(gameId)) return 'bw-cap-01';
  if (isBlackWhite2Game(gameId)) return 'b2w2-cap-01';
  if (isXyGame(gameId)) return 'xy-cap-01';
  if (isOrasGame(gameId)) return 'oras-cap-01';
  if (isSunMoonGame(gameId)) return 'sm-cap-01';
  if (isUltraSunMoonGame(gameId)) return 'usum-cap-01';
  if (isLetsGoGame(gameId)) return 'lgpe-cap-01';
  if (isSwordShieldGame(gameId)) return 'swsh-cap-01';
  if (isBdspGame(gameId)) return 'bdsp-cap-01';
  if (isLegendsArceusGame(gameId)) return 'pla-cap-01';
  if (isScarletVioletGame(gameId)) return 'sv-cap-01';
  if (isLegendsZaGame(gameId)) return 'za-cap-01';
  return 'cap-01';
}

function isValidStarterForAny(val: unknown): val is StarterId {
  return (
    val === 'bulbasaur' ||
    val === 'charmander' ||
    val === 'squirtle' ||
    val === 'pikachu' ||
    val === 'chikorita' ||
    val === 'cyndaquil' ||
    val === 'totodile' ||
    val === 'treecko' ||
    val === 'torchic' ||
    val === 'mudkip' ||
    val === 'turtwig' ||
    val === 'chimchar' ||
    val === 'piplup' ||
    val === 'snivy' ||
    val === 'tepig' ||
    val === 'oshawott' ||
    val === 'chespin' ||
    val === 'fennekin' ||
    val === 'froakie' ||
    val === 'rowlet' ||
    val === 'litten' ||
    val === 'popplio' ||
    val === 'eevee' ||
    val === 'grookey' ||
    val === 'scorbunny' ||
    val === 'sobble' ||
    val === 'sprigatito' ||
    val === 'fuecoco' ||
    val === 'quaxly'
  );
}

export function getDefaultTeamForStarter(starter: StarterId): number[] {
  switch (starter) {
    case 'bulbasaur':
      return [1];
    case 'charmander':
      return [4];
    case 'squirtle':
      return [7];
    case 'pikachu':
      return [25];
    case 'chikorita':
      return [152];
    case 'cyndaquil':
      return [155];
    case 'totodile':
      return [158];
    case 'treecko':
      return [252];
    case 'torchic':
      return [255];
    case 'mudkip':
      return [258];
    case 'turtwig':
      return [387];
    case 'chimchar':
      return [390];
    case 'piplup':
      return [393];
    case 'snivy':
      return [495];
    case 'tepig':
      return [498];
    case 'oshawott':
      return [501];
    case 'chespin':
      return [650];
    case 'fennekin':
      return [653];
    case 'froakie':
      return [656];
    case 'rowlet':
      return [722];
    case 'litten':
      return [725];
    case 'popplio':
      return [728];
    case 'eevee':
      return [133];
    case 'grookey':
      return [810];
    case 'scorbunny':
      return [813];
    case 'sobble':
      return [816];
    case 'sprigatito':
      return [906];
    case 'fuecoco':
      return [909];
    case 'quaxly':
      return [912];
  }
}

export function sanitizeTeamPokemonIds(rawIds: unknown): number[] {
  if (!Array.isArray(rawIds)) return [];
  const seen = new Set<number>();
  const clean: number[] = [];
  for (const raw of rawIds) {
    if (
      typeof raw === 'number' &&
      Number.isInteger(raw) &&
      raw >= 1 &&
      raw <= 1025 &&
      !seen.has(raw)
    ) {
      seen.add(raw);
      clean.push(raw);
      if (clean.length >= 6) break;
    }
  }
  return clean;
}

export function createDefaultGameSave(gameId: string): GameSaveState {
  return {
    gameId,
    journeyStarted: false,
    starter: getDefaultStarterForGame(gameId),
    activeChapterId: getDefaultChapterIdForGame(gameId),
    completedStepIds: [],
    caughtPokemonIds: [],
    evolvedPokemonIds: [],
    teamPokemonIds: [],
    manualAchievementIds: [],
    raGameId: getDefaultRaGameIdForGame(gameId),
    notes: '',
  };
}

export const DEFAULT_GLOBAL_PREFERENCES: GlobalPreferencesState = {
  activeGameId: 'firered',
  raUsername: '',
  raLivePolling: false,
  showPokemonSprites: true,
  spriteStyle: 'gba',
  displayFontMode: 'modern',
  theme: DEFAULT_APP_THEME,
  typeBadgeStyle: 'auto',
  typeBadgeDisplay: 'both',
  compactMode: false,
  expertMode: false,
  soundEffectsEnabled: true,
  floatingMapEnabled: false,
  favoriteGameIds: [],
};

export const DEFAULT_PROGRESS_STATE: UserProgressState = {
  activeGameId: 'firered',
  journeyStarted: false,
  startedGameIds: [],
  starter: 'bulbasaur',
  completedStepIds: [],
  caughtPokemonIds: [],
  evolvedPokemonIds: [],
  teamPokemonIds: [],
  manualAchievementIds: [],
  raUsername: '',
  raGameId: 515,
  raLivePolling: false,
  showPokemonSprites: true,
  spriteStyle: 'gba',
  displayFontMode: 'modern',
  theme: DEFAULT_APP_THEME,
  typeBadgeStyle: 'auto',
  typeBadgeDisplay: 'both',
  compactMode: false,
  expertMode: false,
  soundEffectsEnabled: true,
  floatingMapEnabled: false,
  favoriteGameIds: [],
  notes: '',
};

export interface StorageSnapshot {
  global: GlobalPreferencesState;
  savesByGameId: Record<string, GameSaveState>;
  progress: UserProgressState;
  activeChapterId: string;
}

const SERVER_STORAGE_SNAPSHOT: StorageSnapshot = {
  global: DEFAULT_GLOBAL_PREFERENCES,
  savesByGameId: {},
  progress: DEFAULT_PROGRESS_STATE,
  activeChapterId: 'cap-01',
};

let cachedSignature: string | null = null;
let cachedSnapshot: StorageSnapshot = SERVER_STORAGE_SNAPSHOT;
const listeners = new Set<() => void>();

export function sanitizeGlobalPreferences(rawObj: unknown): GlobalPreferencesState {
  if (!isPlainRecord(rawObj)) {
    return DEFAULT_GLOBAL_PREFERENCES;
  }
  const activeGameId =
    typeof rawObj.activeGameId === 'string' && rawObj.activeGameId.trim()
      ? rawObj.activeGameId.trim()
      : 'firered';

  return {
    activeGameId,
    raUsername: typeof rawObj.raUsername === 'string' ? rawObj.raUsername : '',
    raLivePolling: Boolean(rawObj.raLivePolling),
    showPokemonSprites:
      typeof rawObj.showPokemonSprites === 'boolean'
        ? rawObj.showPokemonSprites
        : true,
    spriteStyle: rawObj.spriteStyle === 'artwork' ? 'artwork' : 'gba',
    displayFontMode: rawObj.displayFontMode === 'retro' ? 'retro' : 'modern',
    theme: isValidAppThemeId(rawObj.theme) ? rawObj.theme : DEFAULT_APP_THEME,
    typeBadgeStyle:
      rawObj.typeBadgeStyle === 'split' ||
      rawObj.typeBadgeStyle === 'soft' ||
      rawObj.typeBadgeStyle === 'solid'
        ? rawObj.typeBadgeStyle
        : 'auto',
    typeBadgeDisplay:
      rawObj.typeBadgeDisplay === 'text' || rawObj.typeBadgeDisplay === 'icon'
        ? rawObj.typeBadgeDisplay
        : 'both',
    compactMode: Boolean(rawObj.compactMode),
    expertMode: Boolean(rawObj.expertMode),
    soundEffectsEnabled:
      typeof rawObj.soundEffectsEnabled === 'boolean'
        ? rawObj.soundEffectsEnabled
        : true,
    floatingMapEnabled: Boolean(rawObj.floatingMapEnabled),
    favoriteGameIds: Array.isArray(rawObj.favoriteGameIds)
      ? Array.from(
          new Set(
            rawObj.favoriteGameIds.filter(
              (id): id is string => typeof id === 'string' && id.trim().length > 0
            )
          )
        )
      : [],
  };
}

export function sanitizeGameSave(gameId: string, rawObj: unknown): GameSaveState {
  if (!isPlainRecord(rawObj)) {
    return createDefaultGameSave(gameId);
  }

  const completedStepIds = Array.isArray(rawObj.completedStepIds)
    ? rawObj.completedStepIds.filter((id): id is string => typeof id === 'string')
    : [];
  const caughtPokemonIds = Array.isArray(rawObj.caughtPokemonIds)
    ? rawObj.caughtPokemonIds.filter((id): id is number => typeof id === 'number')
    : [];
  const evolvedPokemonIds = Array.isArray(rawObj.evolvedPokemonIds)
    ? rawObj.evolvedPokemonIds.filter((id): id is number => typeof id === 'number')
    : [];
  const manualAchievementIds = Array.isArray(rawObj.manualAchievementIds)
    ? rawObj.manualAchievementIds.filter((id): id is string => typeof id === 'string')
    : [];
  const notes = typeof rawObj.notes === 'string' ? rawObj.notes : '';

  const inferredStarted =
    typeof rawObj.journeyStarted === 'boolean'
      ? rawObj.journeyStarted
      : completedStepIds.length > 0 ||
        caughtPokemonIds.length > 0 ||
        evolvedPokemonIds.length > 0 ||
        manualAchievementIds.length > 0 ||
        notes.trim().length > 0;

  const starter = isValidStarterForAny(rawObj.starter)
    ? rawObj.starter
    : getDefaultStarterForGame(gameId);

  const hasExplicitTeam = Array.isArray(rawObj.teamPokemonIds);
  const teamPokemonIds = hasExplicitTeam
    ? sanitizeTeamPokemonIds(rawObj.teamPokemonIds)
    : inferredStarted
    ? getDefaultTeamForStarter(starter)
    : [];

  const defaultRaId = getDefaultRaGameIdForGame(gameId);
  const rawRaId =
    defaultRaId === 0
      ? 0
      : typeof rawObj.raGameId === 'number' && rawObj.raGameId > 0
      ? rawObj.raGameId
      : defaultRaId;
  const raGameId =
    gameId === 'leafgreen' && rawRaId === 790
      ? 788
      : gameId === 'black2' && rawRaId === 16197
      ? 5853
      : gameId === 'soulsilver' && rawRaId === 7212
      ? 39076
      : rawRaId;

  const activeChapterId =
    typeof rawObj.activeChapterId === 'string' && rawObj.activeChapterId.trim()
      ? rawObj.activeChapterId
      : getDefaultChapterIdForGame(gameId);

  return {
    gameId,
    journeyStarted: inferredStarted,
    starter,
    activeChapterId,
    completedStepIds,
    caughtPokemonIds,
    evolvedPokemonIds,
    teamPokemonIds,
    manualAchievementIds,
    raGameId,
    notes,
    updatedAt: typeof rawObj.updatedAt === 'string' ? rawObj.updatedAt : undefined,
  };
}

function parseLegacyState(raw: string): {
  global: GlobalPreferencesState;
  save: GameSaveState | null;
} | null {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!isPlainRecord(parsed)) return null;

    const global = sanitizeGlobalPreferences(parsed);
    const save = sanitizeGameSave(global.activeGameId, parsed);
    return {
      global,
      save: save.journeyStarted ? save : null,
    };
  } catch {
    return null;
  }
}

function migrateLegacyStorageIfNeeded(): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.localStorage.getItem(GLOBAL_STORAGE_KEY) !== null) {
      return;
    }
    const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!legacyRaw) return;

    const migrated = parseLegacyState(legacyRaw);
    if (!migrated) return;

    window.localStorage.setItem(
      GLOBAL_STORAGE_KEY,
      JSON.stringify(migrated.global)
    );
    if (migrated.save) {
      window.localStorage.setItem(
        getGameSaveStorageKey(migrated.save.gameId),
        JSON.stringify(migrated.save)
      );
    }
  } catch {
    // Ignore storage access errors
  }
}

function composeUserProgress(
  global: GlobalPreferencesState,
  savesByGameId: Record<string, GameSaveState>
): { progress: UserProgressState; activeChapterId: string } {
  const activeSave =
    savesByGameId[global.activeGameId] ?? createDefaultGameSave(global.activeGameId);

  const startedGameIds = Object.values(savesByGameId)
    .filter((s) => s.journeyStarted)
    .map((s) => s.gameId);

  return {
    progress: {
      activeGameId: global.activeGameId,
      journeyStarted: activeSave.journeyStarted,
      startedGameIds,
      starter: activeSave.starter,
      completedStepIds: activeSave.completedStepIds,
      caughtPokemonIds: activeSave.caughtPokemonIds,
      evolvedPokemonIds: activeSave.evolvedPokemonIds,
      teamPokemonIds: activeSave.teamPokemonIds,
      manualAchievementIds: activeSave.manualAchievementIds,
      raUsername: global.raUsername,
      raGameId: activeSave.raGameId,
      raLivePolling: global.raLivePolling,
      showPokemonSprites: global.showPokemonSprites,
      spriteStyle: global.spriteStyle,
      displayFontMode: global.displayFontMode,
      theme: global.theme,
      typeBadgeStyle: global.typeBadgeStyle,
      typeBadgeDisplay: global.typeBadgeDisplay,
      compactMode: global.compactMode,
      expertMode: global.expertMode,
      soundEffectsEnabled: global.soundEffectsEnabled,
      floatingMapEnabled: global.floatingMapEnabled,
      favoriteGameIds: global.favoriteGameIds,
      notes: activeSave.notes,
    },
    activeChapterId: activeSave.activeChapterId,
  };
}

function buildSnapshotFromLocalStorage(): StorageSnapshot {
  if (typeof window === 'undefined') return SERVER_STORAGE_SNAPSHOT;

  try {
    migrateLegacyStorageIfNeeded();

    const globalRaw = window.localStorage.getItem(GLOBAL_STORAGE_KEY);
    const saveEntries: [string, string][] = [];

    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (!key) continue;
      const gameId = getGameIdFromSaveKey(key);
      if (!gameId) continue;
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        saveEntries.push([gameId, raw]);
      }
    }

    saveEntries.sort((a, b) => a[0].localeCompare(b[0]));

    const signature = JSON.stringify({ g: globalRaw, s: saveEntries });
    if (signature === cachedSignature) {
      return cachedSnapshot;
    }

    let parsedGlobal: unknown = null;
    if (globalRaw) {
      try {
        parsedGlobal = JSON.parse(globalRaw);
      } catch {
        parsedGlobal = null;
      }
    }
    const global = sanitizeGlobalPreferences(parsedGlobal);

    const savesByGameId: Record<string, GameSaveState> = {};
    for (const [gameId, raw] of saveEntries) {
      try {
        const parsedSave = JSON.parse(raw) as unknown;
        const sanitized = sanitizeGameSave(gameId, parsedSave);
        if (sanitized.journeyStarted) {
          savesByGameId[gameId] = sanitized;
        }
      } catch {
        // Ignore corrupted individual save entry without affecting other games
      }
    }

    const { progress, activeChapterId } = composeUserProgress(global, savesByGameId);

    cachedSignature = signature;
    cachedSnapshot = {
      global,
      savesByGameId,
      progress,
      activeChapterId,
    };

    return cachedSnapshot;
  } catch {
    return cachedSnapshot;
  }
}

export function getServerStorageSnapshot(): StorageSnapshot {
  return SERVER_STORAGE_SNAPSHOT;
}

export function getStorageSnapshot(): StorageSnapshot {
  return buildSnapshotFromLocalStorage();
}

export function getServerProgressSnapshot(): UserProgressState {
  return DEFAULT_PROGRESS_STATE;
}

export function getProgressSnapshot(): UserProgressState {
  return buildSnapshotFromLocalStorage().progress;
}

export function subscribeProgress(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window === 'undefined') {
    return () => {
      listeners.delete(listener);
    };
  }
  const onStorage = (e: StorageEvent) => {
    if (
      e.key === null ||
      e.key === GLOBAL_STORAGE_KEY ||
      e.key === LEGACY_STORAGE_KEY ||
      e.key.startsWith(GAME_SAVE_KEY_PREFIX)
    ) {
      cachedSignature = null;
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function notifyListenersAndRefresh(): void {
  cachedSignature = null;
  buildSnapshotFromLocalStorage();
  listeners.forEach((listener) => listener());
}

export function updateGlobalPreferences(
  updater: (prev: GlobalPreferencesState) => GlobalPreferencesState
): void {
  const current = buildSnapshotFromLocalStorage().global;
  const next = updater(current);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  markCloudMutationPending();
  notifyListenersAndRefresh();
}

export function updateGameSave(
  gameId: string,
  updater: (prev: GameSaveState) => GameSaveState
): void {
  const snapshot = buildSnapshotFromLocalStorage();
  const current = snapshot.savesByGameId[gameId] ?? createDefaultGameSave(gameId);
  const next: GameSaveState = {
    ...updater(current),
    gameId,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        getGameSaveStorageKey(gameId),
        JSON.stringify(next)
      );
    } catch {
      // Ignore storage quota errors
    }
  }
  markCloudMutationPending();
  notifyListenersAndRefresh();
}

export function createNewGameSave(
  gameId: string,
  starter: StarterId,
  initialChapterId?: string
): void {
  const snapshot = buildSnapshotFromLocalStorage();
  const newSave: GameSaveState = {
    ...createDefaultGameSave(gameId),
    journeyStarted: true,
    starter,
    teamPokemonIds: getDefaultTeamForStarter(starter),
    activeChapterId: initialChapterId ?? getDefaultChapterIdForGame(gameId),
    updatedAt: new Date().toISOString(),
  };
  const nextGlobal: GlobalPreferencesState = {
    ...snapshot.global,
    activeGameId: gameId,
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        getGameSaveStorageKey(gameId),
        JSON.stringify(newSave)
      );
      window.localStorage.setItem(
        GLOBAL_STORAGE_KEY,
        JSON.stringify(nextGlobal)
      );
    } catch {
      // Ignore storage quota errors
    }
  }
  markCloudMutationPending();
  notifyListenersAndRefresh();
}

export function switchActiveGame(gameId: string): void {
  const snapshot = buildSnapshotFromLocalStorage();
  if (snapshot.global.activeGameId === gameId) return;

  const nextGlobal: GlobalPreferencesState = {
    ...snapshot.global,
    activeGameId: gameId,
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        GLOBAL_STORAGE_KEY,
        JSON.stringify(nextGlobal)
      );
    } catch {
      // Ignore storage quota errors
    }
  }
  markCloudMutationPending();
  notifyListenersAndRefresh();
}

export function deleteGameSave(gameId: string): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(getGameSaveStorageKey(gameId));
    } catch {
      // Ignore storage access errors
    }
  }
  markCloudMutationPending();
  notifyListenersAndRefresh();
}

export function restoreBackupPayload(
  global: GlobalPreferencesState,
  saves: Record<string, GameSaveState>
): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(global));
      const existingKeys: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && getGameIdFromSaveKey(key)) {
          existingKeys.push(key);
        }
      }
      for (const key of existingKeys) {
        const existingGameId = getGameIdFromSaveKey(key);
        if (existingGameId && !saves[existingGameId]?.journeyStarted) {
          window.localStorage.removeItem(key);
        }
      }
      for (const [gameId, save] of Object.entries(saves)) {
        if (save.journeyStarted) {
          window.localStorage.setItem(
            getGameSaveStorageKey(gameId),
            JSON.stringify({ ...save, gameId })
          );
        }
      }
    } catch {
      // Ignore storage quota errors
    }
  }
  notifyListenersAndRefresh();
}

export function mergeSaveStates(
  localSave: GameSaveState | undefined,
  cloudSave: GameSaveState | undefined,
  options?: { preferLocal?: boolean }
): GameSaveState | null {
  if (!localSave?.journeyStarted && !cloudSave?.journeyStarted) return null;
  if (!localSave?.journeyStarted) return cloudSave ?? null;
  if (!cloudSave?.journeyStarted) return localSave;

  const localTime = localSave.updatedAt ? Date.parse(localSave.updatedAt) : 0;
  const cloudTime = cloudSave.updatedAt ? Date.parse(cloudSave.updatedAt) : 0;
  const preferCloud = options?.preferLocal
    ? false
    : Number.isFinite(cloudTime) &&
      cloudTime >= (Number.isFinite(localTime) ? localTime : 0);
  const newer = preferCloud ? cloudSave : localSave;
  const older = preferCloud ? localSave : cloudSave;

  return {
    gameId: newer.gameId,
    journeyStarted: true,
    starter: newer.starter,
    activeChapterId: newer.activeChapterId,
    completedStepIds: Array.from(
      new Set([...older.completedStepIds, ...newer.completedStepIds])
    ),
    caughtPokemonIds: Array.from(
      new Set([...older.caughtPokemonIds, ...newer.caughtPokemonIds])
    ),
    evolvedPokemonIds: Array.from(
      new Set([...older.evolvedPokemonIds, ...newer.evolvedPokemonIds])
    ),
    teamPokemonIds:
      newer.teamPokemonIds.length > 0 ? newer.teamPokemonIds : older.teamPokemonIds,
    manualAchievementIds: Array.from(
      new Set([...older.manualAchievementIds, ...newer.manualAchievementIds])
    ),
    raGameId: newer.raGameId || older.raGameId,
    notes: newer.notes.trim() ? newer.notes : older.notes,
    updatedAt: new Date().toISOString(),
  };
}

export function mergeLocalAndCloudData(
  localGlobal: GlobalPreferencesState,
  localSaves: Record<string, GameSaveState>,
  cloudGlobal: GlobalPreferencesState,
  cloudSaves: Record<string, GameSaveState>,
  options?: { preferLocalGlobal?: boolean; preferLocalSaves?: boolean }
): { global: GlobalPreferencesState; saves: Record<string, GameSaveState> } {
  const allGameIds = new Set([
    ...Object.keys(localSaves),
    ...Object.keys(cloudSaves),
  ]);
  const mergedSaves: Record<string, GameSaveState> = {};

  for (const gameId of allGameIds) {
    const merged = mergeSaveStates(localSaves[gameId], cloudSaves[gameId], {
      preferLocal: options?.preferLocalSaves,
    });
    if (merged) {
      mergedSaves[gameId] = merged;
    }
  }

  const baseGlobal = options?.preferLocalGlobal ? localGlobal : cloudGlobal;
  const fallbackGlobal = options?.preferLocalGlobal ? cloudGlobal : localGlobal;
  const mergedFavorites = Array.from(
    new Set([
      ...(cloudGlobal.favoriteGameIds ?? []),
      ...(localGlobal.favoriteGameIds ?? []),
    ])
  );

  const mergedGlobal: GlobalPreferencesState = {
    ...baseGlobal,
    favoriteGameIds: mergedFavorites,
    raUsername:
      (baseGlobal.raUsername ?? '').trim() || (fallbackGlobal.raUsername ?? ''),
    activeGameId: mergedSaves[baseGlobal.activeGameId]
      ? baseGlobal.activeGameId
      : mergedSaves[fallbackGlobal.activeGameId]
      ? fallbackGlobal.activeGameId
      : baseGlobal.activeGameId,
  };

  return { global: mergedGlobal, saves: mergedSaves };
}

export interface LocalBackupPayload {
  app: 'platina-detonada' | 'pokeplatina';
  version: 1 | 2;
  exportedAt: string;
  progress: UserProgressState;
  global?: GlobalPreferencesState;
  saves?: Record<string, GameSaveState>;
}

const RECOGNIZED_PROGRESS_KEYS = [
  'activeGameId',
  'journeyStarted',
  'starter',
  'completedStepIds',
  'caughtPokemonIds',
  'evolvedPokemonIds',
  'teamPokemonIds',
  'manualAchievementIds',
  'raUsername',
  'raGameId',
  'theme',
  'compactMode',
  'expertMode',
  'soundEffectsEnabled',
  'floatingMapEnabled',
  'favoriteGameIds',
];

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function sanitizeImportedProgress(
  rawObj: Record<string, unknown>
): UserProgressState {
  const global = sanitizeGlobalPreferences(rawObj);
  const save = sanitizeGameSave(global.activeGameId, rawObj);
  return composeUserProgress(global, {
    ...(save.journeyStarted ? { [save.gameId]: save } : {}),
  }).progress;
}

export function parseBackupFileContent(rawText: string):
  | {
      ok: true;
      progress: UserProgressState;
      global: GlobalPreferencesState;
      saves: Record<string, GameSaveState>;
      exportedAt: string | null;
    }
  | {
      ok: false;
      error: string;
    } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'O arquivo selecionado não é um JSON válido.' };
  }

  if (!isPlainRecord(parsed)) {
    return { ok: false, error: 'Formato de backup inválido.' };
  }

  let candidateProgress: unknown = parsed;
  let exportedAt: string | null = null;

  if ('progress' in parsed || 'saves' in parsed) {
    if (
      typeof parsed.app === 'string' &&
      parsed.app !== 'platina-detonada' &&
      parsed.app !== 'pokeplatina'
    ) {
      return { ok: false, error: 'Este arquivo pertence a outro aplicativo.' };
    }
    candidateProgress = 'progress' in parsed ? parsed.progress : {};
    if (typeof parsed.exportedAt === 'string') {
      exportedAt = parsed.exportedAt;
    }
  }

  // Extract v2 global + per-game saves if present
  const saves: Record<string, GameSaveState> = {};
  if ('saves' in parsed && isPlainRecord(parsed.saves)) {
    for (const [gameId, rawSave] of Object.entries(parsed.saves)) {
      if (!gameId.trim()) continue;
      const sanitizedSave = sanitizeGameSave(gameId, rawSave);
      if (sanitizedSave.journeyStarted) {
        saves[gameId] = sanitizedSave;
      }
    }
  }

  const hasV2Saves = Object.keys(saves).length > 0;
  const hasGlobalBlock = 'global' in parsed && isPlainRecord(parsed.global);

  if (!isPlainRecord(candidateProgress) && !hasV2Saves) {
    return { ok: false, error: 'Dados de progresso ausentes no arquivo.' };
  }

  const hasRecognizedKey =
    hasV2Saves ||
    hasGlobalBlock ||
    (isPlainRecord(candidateProgress) &&
      RECOGNIZED_PROGRESS_KEYS.some((key) => key in candidateProgress));

  if (!hasRecognizedKey) {
    return {
      ok: false,
      error: 'O arquivo JSON não contém dados válidos do Platina Detonada.',
    };
  }

  const global = hasGlobalBlock
    ? sanitizeGlobalPreferences(parsed.global)
    : sanitizeGlobalPreferences(candidateProgress);

  if (isPlainRecord(candidateProgress)) {
    const activeSaveFromProgress = sanitizeGameSave(
      global.activeGameId,
      candidateProgress
    );
    if (
      activeSaveFromProgress.journeyStarted &&
      !saves[activeSaveFromProgress.gameId]
    ) {
      saves[activeSaveFromProgress.gameId] = activeSaveFromProgress;
    }
  }

  const composed = composeUserProgress(global, saves);

  return {
    ok: true,
    progress: composed.progress,
    global,
    saves,
    exportedAt,
  };
}
