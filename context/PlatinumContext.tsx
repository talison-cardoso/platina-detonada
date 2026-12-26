'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { useIsMounted } from '@/hooks/useIsMounted';
import { POKEMON_GAMES, isObjectivesGame } from '@/data/games';
import {
  getBuiltinAchievementsByGame,
  getChaptersForGame,
  getObjectivesForGame,
} from '@/data/game-registry';
import { getPokedexNodesForGame } from '@/data/pokedex-data';
import {
  createNewGameSave,
  deleteGameSave,
  getServerStorageSnapshot,
  getStorageSnapshot,
  mergeLocalAndCloudData,
  restoreBackupPayload,
  sanitizeTeamPokemonIds,
  subscribeProgress,
  switchActiveGame,
  updateGameSave,
  updateGlobalPreferences,
} from '@/lib/storage';
import {
  clearCloudSyncMeta,
  computeCoreSyncHash,
  markCloudMutationPending,
  readCloudSyncMeta,
  runWithCloudLock,
  subscribeCloudSyncEvents,
  writeCloudSyncMeta,
} from '@/lib/cloud-sync-state';
import {
  playCatchSound,
  playEvolveSound,
  playStepCompleteSound,
  playUncheckSound,
  setSoundEffectsMuted,
} from '@/lib/sound-effects';
import {
  AppThemeId,
  CloudActionResult,
  CloudAuthResult,
  CloudRegenerateResult,
  CloudRestoreIssue,
  CloudSessionInfo,
  CloudSyncPayload,
  CloudSyncStatus,
  CloudUserSummary,
  DisplayFontMode,
  GameSaveState,
  GlobalPreferencesState,
  LiveRetroAchievementsResponse,
  PokemonGameModule,
  SpriteStyle,
  StarterId,
  TypeBadgeDisplay,
  TypeBadgeStyle,
  UserProgressState,
} from '@/lib/types';

interface PlatinumContextValue {
  isHydrated: boolean;
  progress: UserProgressState;
  globalPreferences: GlobalPreferencesState;
  savesByGameId: Record<string, GameSaveState>;
  activeGame: PokemonGameModule;
  activeChapterId: string;
  setActiveChapterId: (id: string) => void;
  totalSteps: number;
  totalTrackedEncounters: number;
  achievementsDoneCount: number;
  achievementsTotalCount: number;
  toggleStep: (stepId: string) => void;
  toggleCaught: (pokemonId: number) => void;
  toggleEvolved: (pokemonId: number) => void;
  togglePokedexFamily: (baseIds: number[], evolvedIds: number[]) => void;
  toggleManualAchievement: (achId: string) => void;
  startNewSave: (gameId: string, starter: StarterId) => void;
  switchToGame: (gameId: string) => void;
  resetSave: (targetGameId?: string) => void;
  setRaUsername: (username: string) => void;
  setRaGameId: (gameId: number) => void;
  toggleLivePolling: () => void;
  setShowPokemonSprites: (enabled: boolean) => void;
  setSpriteStyle: (style: SpriteStyle) => void;
  setDisplayFontMode: (mode: DisplayFontMode) => void;
  setTheme: (theme: AppThemeId) => void;
  setTypeBadgeStyle: (style: TypeBadgeStyle) => void;
  setTypeBadgeDisplay: (display: TypeBadgeDisplay) => void;
  setCompactMode: (compact: boolean) => void;
  setExpertMode: (expert: boolean) => void;
  setSoundEffectsEnabled: (enabled: boolean) => void;
  setFloatingMapEnabled: (enabled: boolean) => void;
  toggleFavoriteGame: (gameId: string) => void;
  setTeamPokemonIds: (teamIds: number[]) => void;
  setTeamSlot: (slotIndex: number, pokemonId: number | null) => void;
  setNotes: (notes: string) => void;
  importBackup: (
    nextGlobal: GlobalPreferencesState,
    nextSaves: Record<string, GameSaveState>
  ) => void;
  fetchRetroAchievements: (usernameOverride?: string) => Promise<void>;
  isSyncing: boolean;
  liveData: LiveRetroAchievementsResponse | null;
  lastError: string | null;
  newlyUnlockedTitles: string[];
  isOnline: boolean;
  cloudConfigured: boolean | null;
  cloudSessionRestoring: boolean;
  cloudRestoreIssue: CloudRestoreIssue | null;
  cloudUser: CloudUserSummary | null;
  cloudSyncStatus: CloudSyncStatus;
  cloudSyncVersion: number;
  cloudLastSyncedAt: string | null;
  cloudError: string | null;
  cloudConflictData: CloudSyncPayload | null;
  pendingRecoveryCode: string | null;
  clearPendingRecoveryCode: () => void;
  retryCloudRestore: () => Promise<void>;
  authenticateCloud: (
    mode: 'login' | 'register' | 'recover',
    username: string,
    password: string,
    recoveryCode?: string
  ) => Promise<CloudAuthResult>;
  resolveCloudConflict: (
    strategy: 'merge' | 'use_cloud' | 'use_local'
  ) => Promise<void>;
  syncCloudNow: () => Promise<void>;
  pullCloudNow: () => Promise<void>;
  listCloudSessions: () => Promise<{
    ok: boolean;
    sessions: CloudSessionInfo[];
    error?: string;
  }>;
  renameCloudSession: (
    sessionId: string,
    deviceLabel: string
  ) => Promise<CloudActionResult>;
  revokeCloudSession: (sessionId: string) => Promise<CloudActionResult>;
  revokeOtherCloudSessions: () => Promise<CloudActionResult>;
  changeCloudPassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<CloudActionResult>;
  regenerateCloudRecoveryCode: (
    currentPassword: string
  ) => Promise<CloudRegenerateResult>;
  deleteCloudAccount: (
    currentPassword: string,
    confirmUsername: string
  ) => Promise<CloudActionResult>;
  signOutCloud: () => void;
}

const CLOUD_RETRY_BACKOFF_MS = [5000, 15000, 30000, 60000] as const;
const CLOUD_MAX_AUTO_RETRIES = CLOUD_RETRY_BACKOFF_MS.length;

function isBrowserOnline(): boolean {
  return typeof navigator === 'undefined' ? true : navigator.onLine !== false;
}

const PlatinumContext = createContext<PlatinumContextValue | null>(null);

export function PlatinumProvider({ children }: { children: React.ReactNode }) {
  const rawStorage = useSyncExternalStore(
    subscribeProgress,
    getStorageSnapshot,
    getServerStorageSnapshot
  );

  const isHydrated = useIsMounted();
  const storageSnapshot = isHydrated ? rawStorage : getServerStorageSnapshot();
  const progress = storageSnapshot.progress;
  const globalPreferences = storageSnapshot.global;
  const savesByGameId = storageSnapshot.savesByGameId;

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', progress.theme);
    }
  }, [progress.theme]);

  useEffect(() => {
    setSoundEffectsMuted(!progress.soundEffectsEnabled);
  }, [progress.soundEffectsEnabled]);

  const [isSyncing, setIsSyncing] = useState(false);
  const [liveData, setLiveData] =
    useState<LiveRetroAchievementsResponse | null>(null);
  const [lastError, setLastError] = useState<string | null>(null);
  const [newlyUnlockedTitles, setNewlyUnlockedTitles] = useState<string[]>([]);
  const previousUnlockedIdsRef = useRef<Set<number> | null>(null);

  // Optional Cloud Sync (MongoDB Atlas) - access token kept strictly in React memory;
  // refresh token persists in an HttpOnly cookie rotated on /api/cloud/refresh
  const [cloudConfigured, setCloudConfigured] = useState<boolean | null>(null);
  const [cloudSessionRestoring, setCloudSessionRestoring] = useState(true);
  const [cloudRestoreIssue, setCloudRestoreIssue] =
    useState<CloudRestoreIssue | null>(null);
  const [cloudUser, setCloudUser] = useState<CloudUserSummary | null>(null);
  const [cloudSyncStatus, setCloudSyncStatus] =
    useState<CloudSyncStatus>('idle');
  const [cloudSyncVersion, setCloudSyncVersion] = useState(0);
  const [cloudLastSyncedAt, setCloudLastSyncedAt] = useState<string | null>(
    null
  );
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [cloudConflictData, setCloudConflictData] =
    useState<CloudSyncPayload | null>(null);
  const [pendingRecoveryCode, setPendingRecoveryCode] = useState<string | null>(
    null
  );
  const cloudTokenRef = useRef<string | null>(null);
  const cloudUserRef = useRef<CloudUserSummary | null>(null);
  const cloudSyncVersionRef = useRef<number>(0);
  const lastSyncedCoreHashRef = useRef<string | null>(null);
  const cloudSyncInFlightRef = useRef<boolean>(false);
  const lastKeepaliveFlushKeyRef = useRef<string | null>(null);
  const reconcilingCloudRef = useRef<boolean>(false);
  const cloudRestoreInFlightRef = useRef<boolean>(false);
  const [isOnline, setIsOnline] = useState(true);
  const cloudRetryCountRef = useRef<number>(0);
  const cloudRetryTimerRef = useRef<number | null>(null);
  const pushSnapshotToCloudRef = useRef<
    | ((
        token: string,
        global: GlobalPreferencesState,
        saves: Record<string, GameSaveState>,
        options?: {
          forceOverwrite?: boolean;
          keepalive?: boolean;
          backgroundRetry?: boolean;
          expectedVersionOverride?: number;
          preferLocalGlobal?: boolean;
          usernameOverride?: string;
        }
      ) => Promise<boolean>)
    | null
  >(null);
  const lastCloudFocusCheckRef = useRef<number>(0);
  const lastBadgePrefChangedAtRef = useRef<number>(0);

  const clearCloudRetryTimer = useCallback(() => {
    if (cloudRetryTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(cloudRetryTimerRef.current);
      cloudRetryTimerRef.current = null;
    }
  }, []);

  const resetCloudRetryState = useCallback(() => {
    cloudRetryCountRef.current = 0;
    clearCloudRetryTimer();
  }, [clearCloudRetryTimer]);
  const refreshPromiseRef = useRef<
    Promise<
      | {
          ok: true;
          token: string;
          user: CloudUserSummary;
          cloudData: CloudSyncPayload | null;
        }
      | {
          ok: false;
          reason:
            | 'missing_cookie'
            | 'session_invalid'
            | 'forbidden'
            | 'transient'
            | 'unconfigured';
          error?: string;
        }
    > | null
  >(null);

  useEffect(() => {
    cloudUserRef.current = cloudUser;
  }, [cloudUser]);

  const setSyncedVersion = useCallback((version: number) => {
    const safeVersion =
      typeof version === 'number' && Number.isInteger(version) && version >= 0
        ? version
        : 0;
    cloudSyncVersionRef.current = safeVersion;
    setCloudSyncVersion(safeVersion);
  }, []);

  const clearPendingRecoveryCode = useCallback(() => {
    setPendingRecoveryCode(null);
  }, []);

  const runFetchRa = useCallback(
    async (usernameToFetch: string, gameIdToFetch: number) => {
      const cleanUser = usernameToFetch.trim();
      setIsSyncing(true);
      setLastError(null);

      try {
        const params = new URLSearchParams({
          gameId: String(gameIdToFetch),
        });
        if (cleanUser) {
          params.set('username', cleanUser);
        } else {
          params.set('mode', 'gameinfo');
        }

        const res = await fetch(`/api/retroachievements?${params.toString()}`, {
          cache: 'no-store',
        });
        const data = (await res.json()) as LiveRetroAchievementsResponse;

        if (!data.configured) {
          setLiveData(data);
          return;
        }

        if (!res.ok || data.error) {
          if (cleanUser) {
            setLastError(
              data.error ?? 'Erro ao sincronizar com o RetroAchievements.'
            );
          }
          return;
        }

        if (!data.gameOnly && cleanUser) {
          const currentUnlocked = new Set<number>();
          const newTitles: string[] = [];

          for (const ach of data.achievements ?? []) {
            if (ach.dateEarned || ach.dateEarnedHardcore) {
              currentUnlocked.add(ach.id);
              if (
                previousUnlockedIdsRef.current !== null &&
                !previousUnlockedIdsRef.current.has(ach.id)
              ) {
                newTitles.push(ach.title);
              }
            }
          }

          previousUnlockedIdsRef.current = currentUnlocked;
          if (newTitles.length > 0) {
            setNewlyUnlockedTitles(newTitles);
          }
        }

        setLiveData(data);
      } catch {
        if (cleanUser) {
          setLastError('Falha de rede ao consultar o RetroAchievements.');
        }
      } finally {
        setIsSyncing(false);
      }
    },
    []
  );

  const fetchRetroAchievements = useCallback(
    async (usernameOverride?: string) => {
      if (isObjectivesGame(progress.activeGameId) || progress.raGameId <= 0) {
        return;
      }
      const targetUser =
        usernameOverride !== undefined ? usernameOverride : progress.raUsername;
      await runFetchRa(targetUser, progress.raGameId);
    },
    [progress.activeGameId, progress.raUsername, progress.raGameId, runFetchRa]
  );

  useEffect(() => {
    if (!progress.journeyStarted) return;
    if (isObjectivesGame(progress.activeGameId) || progress.raGameId <= 0) {
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (!cancelled) {
        void runFetchRa(progress.raUsername, progress.raGameId);
      }
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    progress.journeyStarted,
    progress.activeGameId,
    progress.raUsername,
    progress.raGameId,
    runFetchRa,
  ]);

  useEffect(() => {
    if (
      !progress.raLivePolling ||
      !progress.raUsername.trim() ||
      isObjectivesGame(progress.activeGameId) ||
      progress.raGameId <= 0
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      void runFetchRa(progress.raUsername, progress.raGameId);
    }, 30000);

    return () => window.clearInterval(interval);
  }, [
    progress.raLivePolling,
    progress.activeGameId,
    progress.raUsername,
    progress.raGameId,
    runFetchRa,
  ]);

  const chapters = useMemo(
    () => getChaptersForGame(progress.activeGameId),
    [progress.activeGameId]
  );

  const pokedexNodes = useMemo(
    () => getPokedexNodesForGame(progress.activeGameId),
    [progress.activeGameId]
  );

  const resolvedActiveChapterId = useMemo(() => {
    if (chapters.some((ch) => ch.id === storageSnapshot.activeChapterId)) {
      return storageSnapshot.activeChapterId;
    }
    return chapters[0]?.id ?? 'cap-01';
  }, [chapters, storageSnapshot.activeChapterId]);

  const setActiveChapterId = useCallback(
    (chapterId: string) => {
      if (!progress.journeyStarted) return;
      updateGameSave(progress.activeGameId, (prev) => ({
        ...prev,
        activeChapterId: chapterId,
      }));
    },
    [progress.activeGameId, progress.journeyStarted]
  );

  const totalSteps = useMemo(
    () => chapters.reduce((acc, ch) => acc + ch.steps.length, 0),
    [chapters]
  );

  const totalTrackedEncounters = pokedexNodes.length;

  const toggleStep = useCallback(
    (stepId: string) => {
      let checked = false;
      updateGameSave(progress.activeGameId, (prev) => {
        const exists = prev.completedStepIds.includes(stepId);
        checked = !exists;
        return {
          ...prev,
          journeyStarted: true,
          completedStepIds: exists
            ? prev.completedStepIds.filter((id) => id !== stepId)
            : [...prev.completedStepIds, stepId],
        };
      });
      if (getStorageSnapshot().global.soundEffectsEnabled) {
        if (checked) {
          playStepCompleteSound();
        } else {
          playUncheckSound();
        }
      }
    },
    [progress.activeGameId]
  );

  const toggleCaught = useCallback(
    (pokemonId: number) => {
      let caught = false;
      updateGameSave(progress.activeGameId, (prev) => {
        const exists = prev.caughtPokemonIds.includes(pokemonId);
        caught = !exists;
        return {
          ...prev,
          journeyStarted: true,
          caughtPokemonIds: exists
            ? prev.caughtPokemonIds.filter((id) => id !== pokemonId)
            : [...prev.caughtPokemonIds, pokemonId],
          evolvedPokemonIds: exists
            ? prev.evolvedPokemonIds.filter((id) => id !== pokemonId)
            : prev.evolvedPokemonIds,
        };
      });
      if (getStorageSnapshot().global.soundEffectsEnabled) {
        if (caught) {
          playCatchSound();
        } else {
          playUncheckSound();
        }
      }
    },
    [progress.activeGameId]
  );

  const toggleEvolved = useCallback(
    (pokemonId: number) => {
      let evolved = false;
      updateGameSave(progress.activeGameId, (prev) => {
        const isEvolved = prev.evolvedPokemonIds.includes(pokemonId);
        if (isEvolved) {
          evolved = false;
          return {
            ...prev,
            journeyStarted: true,
            evolvedPokemonIds: prev.evolvedPokemonIds.filter(
              (id) => id !== pokemonId
            ),
            caughtPokemonIds: prev.caughtPokemonIds.filter(
              (id) => id !== pokemonId
            ),
          };
        }
        evolved = true;
        return {
          ...prev,
          journeyStarted: true,
          caughtPokemonIds: prev.caughtPokemonIds.includes(pokemonId)
            ? prev.caughtPokemonIds
            : [...prev.caughtPokemonIds, pokemonId],
          evolvedPokemonIds: [...prev.evolvedPokemonIds, pokemonId],
        };
      });
      if (getStorageSnapshot().global.soundEffectsEnabled) {
        if (evolved) {
          playEvolveSound();
        } else {
          playUncheckSound();
        }
      }
    },
    [progress.activeGameId]
  );

  const togglePokedexFamily = useCallback(
    (baseIds: number[], evolvedIds: number[]) => {
      let markedComplete = false;
      updateGameSave(progress.activeGameId, (prev) => {
        const allIds = Array.from(new Set([...baseIds, ...evolvedIds]));
        const allCaught = allIds.every((id) =>
          prev.caughtPokemonIds.includes(id)
        );
        const allEvolvedMarked = evolvedIds.every((id) =>
          prev.evolvedPokemonIds.includes(id)
        );

        if (allCaught && allEvolvedMarked) {
          markedComplete = false;
          const removeSet = new Set(allIds);
          return {
            ...prev,
            journeyStarted: true,
            caughtPokemonIds: prev.caughtPokemonIds.filter(
              (id) => !removeSet.has(id)
            ),
            evolvedPokemonIds: prev.evolvedPokemonIds.filter(
              (id) => !removeSet.has(id)
            ),
          };
        }

        markedComplete = true;
        const nextCaught = Array.from(
          new Set([...prev.caughtPokemonIds, ...allIds])
        );
        const nextEvolved = Array.from(
          new Set([...prev.evolvedPokemonIds, ...evolvedIds])
        );
        return {
          ...prev,
          journeyStarted: true,
          caughtPokemonIds: nextCaught,
          evolvedPokemonIds: nextEvolved,
        };
      });
      if (getStorageSnapshot().global.soundEffectsEnabled) {
        if (markedComplete) {
          playEvolveSound();
        } else {
          playUncheckSound();
        }
      }
    },
    [progress.activeGameId]
  );

  const toggleManualAchievement = useCallback(
    (achId: string) => {
      updateGameSave(progress.activeGameId, (prev) => {
        const exists = prev.manualAchievementIds.includes(achId);
        return {
          ...prev,
          journeyStarted: true,
          manualAchievementIds: exists
            ? prev.manualAchievementIds.filter((id) => id !== achId)
            : [...prev.manualAchievementIds, achId],
        };
      });
    },
    [progress.activeGameId]
  );

  const startNewSave = useCallback((gameId: string, starter: StarterId) => {
    previousUnlockedIdsRef.current = null;
    setNewlyUnlockedTitles([]);
    setLiveData(null);
    setLastError(null);
    const initialChapterId = getChaptersForGame(gameId)[0]?.id ?? 'cap-01';
    createNewGameSave(gameId, starter, initialChapterId);
  }, []);

  const switchToGame = useCallback((gameId: string) => {
    previousUnlockedIdsRef.current = null;
    setNewlyUnlockedTitles([]);
    setLiveData(null);
    setLastError(null);
    switchActiveGame(gameId);
  }, []);

  const resetSave = useCallback(
    (targetGameId?: string) => {
      const gameToReset = targetGameId ?? progress.activeGameId;
      if (gameToReset === progress.activeGameId) {
        previousUnlockedIdsRef.current = null;
        setNewlyUnlockedTitles([]);
        setLiveData(null);
        setLastError(null);
      }
      deleteGameSave(gameToReset);
    },
    [progress.activeGameId]
  );

  const setRaUsername = useCallback((raUsername: string) => {
    previousUnlockedIdsRef.current = null;
    setNewlyUnlockedTitles([]);
    updateGlobalPreferences((prev) => ({ ...prev, raUsername }));
  }, []);

  const setRaGameId = useCallback(
    (raGameId: number) => {
      previousUnlockedIdsRef.current = null;
      setNewlyUnlockedTitles([]);
      setLiveData(null);
      setLastError(null);

      const matchedGame = POKEMON_GAMES.find(
        (g) => g.retroAchievementsId === raGameId && g.status === 'available'
      );

      const currentGameId = progress.activeGameId;

      if (!matchedGame || matchedGame.id === currentGameId) {
        if (progress.journeyStarted) {
          updateGameSave(currentGameId, (prev) => ({
            ...prev,
            raGameId,
          }));
        }
        return;
      }

      switchActiveGame(matchedGame.id);
    },
    [progress.activeGameId, progress.journeyStarted]
  );

  const toggleLivePolling = useCallback(() => {
    updateGlobalPreferences((prev) => ({
      ...prev,
      raLivePolling: !prev.raLivePolling,
    }));
  }, []);

  const setShowPokemonSprites = useCallback((showPokemonSprites: boolean) => {
    updateGlobalPreferences((prev) => ({ ...prev, showPokemonSprites }));
  }, []);

  const setSpriteStyle = useCallback((spriteStyle: SpriteStyle) => {
    updateGlobalPreferences((prev) => ({ ...prev, spriteStyle }));
  }, []);

  const setDisplayFontMode = useCallback((displayFontMode: DisplayFontMode) => {
    updateGlobalPreferences((prev) => ({ ...prev, displayFontMode }));
  }, []);

  const setTheme = useCallback((theme: AppThemeId) => {
    updateGlobalPreferences((prev) => ({ ...prev, theme }));
  }, []);

  const setTypeBadgeStyle = useCallback((typeBadgeStyle: TypeBadgeStyle) => {
    lastBadgePrefChangedAtRef.current = Date.now();
    updateGlobalPreferences((prev) => ({ ...prev, typeBadgeStyle }));
  }, []);

  const setTypeBadgeDisplay = useCallback((typeBadgeDisplay: TypeBadgeDisplay) => {
    lastBadgePrefChangedAtRef.current = Date.now();
    updateGlobalPreferences((prev) => ({ ...prev, typeBadgeDisplay }));
  }, []);

  const setCompactMode = useCallback((compactMode: boolean) => {
    updateGlobalPreferences((prev) => ({ ...prev, compactMode }));
  }, []);

  const setExpertMode = useCallback((expertMode: boolean) => {
    updateGlobalPreferences((prev) => ({ ...prev, expertMode }));
  }, []);

  const setSoundEffectsEnabled = useCallback((soundEffectsEnabled: boolean) => {
    setSoundEffectsMuted(!soundEffectsEnabled);
    updateGlobalPreferences((prev) => ({ ...prev, soundEffectsEnabled }));
  }, []);

  const setFloatingMapEnabled = useCallback((floatingMapEnabled: boolean) => {
    updateGlobalPreferences((prev) => ({ ...prev, floatingMapEnabled }));
  }, []);

  const toggleFavoriteGame = useCallback(
    (gameId: string) => {
      const cleanId = gameId.trim();
      if (!cleanId) return;
      let added = false;
      updateGlobalPreferences((prev) => {
        const exists = prev.favoriteGameIds.includes(cleanId);
        added = !exists;
        const favoriteGameIds = exists
          ? prev.favoriteGameIds.filter((id) => id !== cleanId)
          : [...prev.favoriteGameIds, cleanId];
        return { ...prev, favoriteGameIds };
      });
      if (getStorageSnapshot().global.soundEffectsEnabled) {
        if (added) {
          playStepCompleteSound();
        } else {
          playUncheckSound();
        }
      }
    },
    []
  );

  const setTeamPokemonIds = useCallback(
    (teamIds: number[]) => {
      updateGameSave(progress.activeGameId, (prev) => ({
        ...prev,
        journeyStarted: true,
        teamPokemonIds: sanitizeTeamPokemonIds(teamIds),
      }));
    },
    [progress.activeGameId]
  );

  const setTeamSlot = useCallback(
    (slotIndex: number, pokemonId: number | null) => {
      if (slotIndex < 0 || slotIndex > 5) return;
      updateGameSave(progress.activeGameId, (prev) => {
        const current = [...prev.teamPokemonIds];
        if (pokemonId === null) {
          current.splice(slotIndex, 1);
        } else {
          const existingIdx = current.indexOf(pokemonId);
          if (existingIdx !== -1 && existingIdx !== slotIndex) {
            current.splice(existingIdx, 1);
          }
          if (slotIndex < current.length) {
            current[slotIndex] = pokemonId;
          } else {
            current.push(pokemonId);
          }
        }
        return {
          ...prev,
          journeyStarted: true,
          teamPokemonIds: sanitizeTeamPokemonIds(current),
        };
      });
    },
    [progress.activeGameId]
  );

  const setNotes = useCallback(
    (notes: string) => {
      updateGameSave(progress.activeGameId, (prev) => ({
        ...prev,
        journeyStarted: true,
        notes,
      }));
    },
    [progress.activeGameId]
  );

  const importBackup = useCallback(
    (
      nextGlobal: GlobalPreferencesState,
      nextSaves: Record<string, GameSaveState>
    ) => {
      previousUnlockedIdsRef.current = null;
      setNewlyUnlockedTitles([]);
      setLiveData(null);
      setLastError(null);
      markCloudMutationPending();
      restoreBackupPayload(nextGlobal, nextSaves);
    },
    []
  );

  const persistSyncedCloudMeta = useCallback(
    (
      username: string,
      version: number,
      global: GlobalPreferencesState,
      saves: Record<string, GameSaveState>,
      updatedAt?: string | null,
      pendingMutation = false
    ) => {
      const coreHash = computeCoreSyncHash(global, saves);
      lastSyncedCoreHashRef.current = coreHash;
      setSyncedVersion(version);
      const syncTimestamp = updatedAt ?? new Date().toISOString();
      setCloudLastSyncedAt(syncTimestamp);

      if (username.trim()) {
        writeCloudSyncMeta({
          usernameNormalized: username.trim().toLowerCase(),
          baseVersion: version,
          lastSyncedCoreHash: coreHash,
          pendingMutation,
          lastSyncedAt: syncTimestamp,
        });
      }
    },
    [setSyncedVersion]
  );

  const requestCloudRefreshDetailed = useCallback(async () => {
    if (refreshPromiseRef.current) {
      return refreshPromiseRef.current;
    }

    const promise = runWithCloudLock('pokeplatina-cloud-refresh', async () => {
      const retryDelaysMs = [0, 800, 2000];
      try {
        for (let attempt = 0; attempt < retryDelaysMs.length; attempt += 1) {
          const waitMs = retryDelaysMs[attempt];
          if (waitMs > 0) {
            await new Promise((resolve) => window.setTimeout(resolve, waitMs));
          }

          try {
            const res = await fetch('/api/cloud/refresh', {
              method: 'POST',
              credentials: 'include',
              cache: 'no-store',
              headers: {
                'X-Requested-With': 'XMLHttpRequest',
              },
            });

            if (res.status === 503) {
              const payload = (await res.json().catch(() => null)) as {
                configured?: boolean;
                error?: string;
              } | null;
              if (payload?.configured === false) {
                return {
                  ok: false as const,
                  reason: 'unconfigured' as const,
                  error: payload.error,
                };
              }
              if (attempt < retryDelaysMs.length - 1) continue;
              return {
                ok: false as const,
                reason: 'transient' as const,
                error: payload?.error,
              };
            }

            if (
              res.status === 500 ||
              res.status === 502 ||
              res.status === 504
            ) {
              if (attempt < retryDelaysMs.length - 1) continue;
              const payload = (await res.json().catch(() => null)) as {
                error?: string;
              } | null;
              return {
                ok: false as const,
                reason: 'transient' as const,
                error: payload?.error,
              };
            }

            if (res.status === 403) {
              const payload = (await res.json().catch(() => null)) as {
                error?: string;
              } | null;
              return {
                ok: false as const,
                reason: 'forbidden' as const,
                error: payload?.error,
              };
            }

            if (res.status === 401) {
              const payload = (await res.json().catch(() => null)) as {
                code?: string;
                error?: string;
              } | null;
              const reason =
                payload?.code === 'MISSING_COOKIE'
                  ? ('missing_cookie' as const)
                  : ('session_invalid' as const);
              return {
                ok: false as const,
                reason,
                error: payload?.error,
              };
            }

            if (!res.ok) {
              return {
                ok: false as const,
                reason: 'transient' as const,
              };
            }

            const data = (await res.json()) as {
              token?: string;
              user?: CloudUserSummary;
              cloudData?: CloudSyncPayload | null;
            };
            if (!data.token || !data.user) {
              return {
                ok: false as const,
                reason: 'transient' as const,
              };
            }
            cloudTokenRef.current = data.token;
            cloudUserRef.current = data.user;
            setCloudUser(data.user);
            setCloudRestoreIssue(null);
            return {
              ok: true as const,
              token: data.token,
              user: data.user,
              cloudData: data.cloudData ?? null,
            };
          } catch {
            if (attempt < retryDelaysMs.length - 1) continue;
            return {
              ok: false as const,
              reason: 'transient' as const,
            };
          }
        }
        return { ok: false as const, reason: 'transient' as const };
      } finally {
        refreshPromiseRef.current = null;
      }
    });

    refreshPromiseRef.current = promise;
    return promise;
  }, []);

  const requestCloudRefresh = useCallback(async () => {
    const result = await requestCloudRefreshDetailed();
    return result.ok ? result : null;
  }, [requestCloudRefreshDetailed]);

  const applyCloudPayloadLocally = useCallback(
    (cloudData: CloudSyncPayload, usernameOverride?: string) => {
      restoreBackupPayload(cloudData.global, cloudData.saves);
      const restoredSnap = getStorageSnapshot();
      const activeUsername =
        usernameOverride ?? cloudUserRef.current?.username ?? '';
      persistSyncedCloudMeta(
        activeUsername,
        cloudData.syncVersion ?? 0,
        restoredSnap.global,
        restoredSnap.savesByGameId,
        cloudData.updatedAt ?? new Date().toISOString(),
        false
      );
    },
    [persistSyncedCloudMeta]
  );

  const runAutoMergeLocally = useCallback(
    (
      localGlobal: GlobalPreferencesState,
      localSaves: Record<string, GameSaveState>,
      cloudData: CloudSyncPayload,
      options?: { preferLocalGlobal?: boolean; preferLocalSaves?: boolean }
    ) => {
      const merged = mergeLocalAndCloudData(
        localGlobal,
        localSaves,
        cloudData.global,
        cloudData.saves,
        {
          preferLocalGlobal: options?.preferLocalGlobal,
          preferLocalSaves: options?.preferLocalSaves,
        }
      );
      restoreBackupPayload(merged.global, merged.saves);
      const restoredSnap = getStorageSnapshot();
      return {
        global: restoredSnap.global,
        saves: restoredSnap.savesByGameId,
      };
    },
    []
  );

  const pushSnapshotToCloud = useCallback(
    async (
      token: string,
      global: GlobalPreferencesState,
      saves: Record<string, GameSaveState>,
      options?: {
        forceOverwrite?: boolean;
        keepalive?: boolean;
        backgroundRetry?: boolean;
        expectedVersionOverride?: number;
        preferLocalGlobal?: boolean;
        usernameOverride?: string;
      }
    ): Promise<boolean> => {
      const scheduleRetryIfAllowed = (selfInvoke: () => void): boolean => {
        if (!isBrowserOnline()) {
          setIsOnline(false);
          clearCloudRetryTimer();
          return false;
        }
        if (cloudRetryCountRef.current >= CLOUD_MAX_AUTO_RETRIES) {
          clearCloudRetryTimer();
          return false;
        }
        const delayMs = CLOUD_RETRY_BACKOFF_MS[cloudRetryCountRef.current];
        cloudRetryCountRef.current += 1;
        clearCloudRetryTimer();
        if (typeof window !== 'undefined') {
          cloudRetryTimerRef.current = window.setTimeout(() => {
            cloudRetryTimerRef.current = null;
            if (
              !isBrowserOnline() ||
              !cloudUserRef.current ||
              !cloudTokenRef.current ||
              cloudSyncInFlightRef.current
            ) {
              return;
            }
            selfInvoke();
          }, delayMs);
        }
        return true;
      };

      if (!isBrowserOnline()) {
        setIsOnline(false);
        clearCloudRetryTimer();
        if (!options?.keepalive) {
          setCloudError(
            'Você está offline. As alterações estão salvas localmente e serão enviadas quando a conexão voltar.'
          );
        }
        return false;
      }

      const forceOverwrite = options?.forceOverwrite === true;
      const activeUsername =
        options?.usernameOverride ?? cloudUserRef.current?.username ?? '';
      const activeUserNorm = activeUsername.trim().toLowerCase();
      const initialCoreHash = computeCoreSyncHash(global, saves);

      const persistedMeta = readCloudSyncMeta();
      const sameUserMeta =
        persistedMeta &&
        activeUserNorm &&
        persistedMeta.usernameNormalized === activeUserNorm
          ? persistedMeta
          : null;

      // Fast-path no-op when state matches the latest confirmed cloud snapshot
      if (
        !forceOverwrite &&
        sameUserMeta &&
        !sameUserMeta.pendingMutation &&
        sameUserMeta.lastSyncedCoreHash === initialCoreHash
      ) {
        lastSyncedCoreHashRef.current = initialCoreHash;
        setSyncedVersion(sameUserMeta.baseVersion);
        if (sameUserMeta.lastSyncedAt) {
          setCloudLastSyncedAt(sameUserMeta.lastSyncedAt);
        }
        setCloudSyncStatus('synced');
        return true;
      }

      const flushKey = initialCoreHash;
      if (
        cloudSyncInFlightRef.current &&
        (!options?.keepalive || lastKeepaliveFlushKeyRef.current === flushKey)
      ) {
        return true;
      }

      const executePut = async (): Promise<boolean> => {
        const latestMeta = readCloudSyncMeta();
        const latestSameMeta =
          latestMeta &&
          activeUserNorm &&
          latestMeta.usernameNormalized === activeUserNorm
            ? latestMeta
            : null;
        const latestSnap = getStorageSnapshot();
        const latestSnapCoreHash = computeCoreSyncHash(
          latestSnap.global,
          latestSnap.savesByGameId
        );

        if (
          !forceOverwrite &&
          latestSameMeta &&
          !latestSameMeta.pendingMutation &&
          (latestSameMeta.lastSyncedCoreHash === initialCoreHash ||
            latestSameMeta.lastSyncedCoreHash === latestSnapCoreHash)
        ) {
          lastSyncedCoreHashRef.current = latestSameMeta.lastSyncedCoreHash;
          setSyncedVersion(latestSameMeta.baseVersion);
          if (latestSameMeta.lastSyncedAt) {
            setCloudLastSyncedAt(latestSameMeta.lastSyncedAt);
          }
          setCloudSyncStatus('synced');
          return true;
        }

        cloudSyncInFlightRef.current = true;
        if (options?.keepalive) {
          lastKeepaliveFlushKeyRef.current = flushKey;
        }
        // Keep the current error alert steady during quiet background retries to avoid UI flicker
        if (!options?.keepalive && !options?.backgroundRetry) {
          setCloudSyncStatus('syncing');
          setCloudError(null);
        }

        let curToken = token;
        let curGlobal = global;
        let curSaves = saves;
        let curSentCoreHash = initialCoreHash;
        let curPreferLocalGlobal = options?.preferLocalGlobal ?? true;

        const latestBaseVersion = latestSameMeta
          ? latestSameMeta.baseVersion
          : cloudSyncVersionRef.current;

        let curExpectedVersion: number | undefined = forceOverwrite
          ? undefined
          : options?.expectedVersionOverride ??
            Math.max(cloudSyncVersionRef.current, latestBaseVersion);

        try {
          for (let attempt = 0; attempt < 3; attempt += 1) {
            const bodyString = JSON.stringify({
              global: curGlobal,
              saves: curSaves,
              expectedVersion: curExpectedVersion,
              forceOverwrite,
            });
            const useKeepalive =
              options?.keepalive === true && bodyString.length < 60000;

            const sendPut = (authToken: string) =>
              fetch('/api/cloud/sync', {
                method: 'PUT',
                credentials: 'include',
                keepalive: useKeepalive,
                headers: {
                  'Content-Type': 'application/json',
                  'X-Requested-With': 'XMLHttpRequest',
                  Authorization: `Bearer ${authToken}`,
                },
                body: bodyString,
              });

            let res = await sendPut(curToken);
            let transientRefreshFailure = false;
            if (res.status === 401 && !options?.keepalive) {
              const refreshResult = await requestCloudRefreshDetailed();
              if (refreshResult.ok) {
                curToken = refreshResult.token;
                res = await sendPut(curToken);
              } else if (
                refreshResult.reason === 'transient' ||
                refreshResult.reason === 'forbidden'
              ) {
                transientRefreshFailure = true;
              }
            }

            let data: {
              ok?: boolean;
              syncVersion?: number;
              updatedAt?: string;
              code?: string;
              cloudData?: CloudSyncPayload | null;
              error?: string;
            } = {};
            try {
              data = (await res.json()) as typeof data;
            } catch {
              data = {};
            }

            if (res.status === 401) {
              if (transientRefreshFailure) {
                const retryScheduled = !options?.keepalive
                  ? scheduleRetryIfAllowed(() => {
                      const latestToken = cloudTokenRef.current;
                      if (!latestToken || !pushSnapshotToCloudRef.current) return;
                      const snap = getStorageSnapshot();
                      void pushSnapshotToCloudRef.current(
                        latestToken,
                        snap.global,
                        snap.savesByGameId,
                        { backgroundRetry: true }
                      );
                    })
                  : false;
                setCloudSyncStatus('error');
                setCloudError(
                  retryScheduled
                    ? 'Falha temporária ao renovar sua sessão. Nova tentativa automática agendada.'
                    : 'Não foi possível renovar sua sessão agora. Verifique sua conexão e tente novamente.'
                );
                return false;
              }
              resetCloudRetryState();
              cloudTokenRef.current = null;
              cloudUserRef.current = null;
              setCloudUser(null);
              setCloudConflictData(null);
              setCloudSyncStatus('error');
              setCloudError(
                data.error ?? 'Sua sessão em nuvem expirou. Entre novamente.'
              );
              return false;
            }

            if (res.status === 409 && data.code === 'VERSION_CONFLICT') {
              const remote = data.cloudData ?? null;
              if (!remote) {
                setCloudSyncStatus('error');
                setCloudError(
                  data.error ?? 'Conflito de versão. Tente baixar da nuvem.'
                );
                return false;
              }

              const remoteCoreHash = computeCoreSyncHash(
                remote.global,
                remote.saves
              );
              const latestSnap = getStorageSnapshot();
              const currentCoreHash = computeCoreSyncHash(
                latestSnap.global,
                latestSnap.savesByGameId
              );

              // Case 1: Remote already holds the exact same progress (e.g. pushed by another tab)
              if (currentCoreHash === remoteCoreHash) {
                setCloudConflictData(null);
                persistSyncedCloudMeta(
                  activeUsername,
                  remote.syncVersion,
                  latestSnap.global,
                  latestSnap.savesByGameId,
                  remote.updatedAt,
                  false
                );
                setCloudSyncStatus('synced');
                return true;
              }

              // Case 2: Browser has no unpushed changes relative to baseline -> accept remote silently
              const freshMeta = readCloudSyncMeta();
              const freshSameMeta =
                freshMeta &&
                activeUserNorm &&
                freshMeta.usernameNormalized === activeUserNorm
                  ? freshMeta
                  : null;
              if (
                freshSameMeta &&
                !freshSameMeta.pendingMutation &&
                freshSameMeta.lastSyncedCoreHash === currentCoreHash
              ) {
                setCloudConflictData(null);
                applyCloudPayloadLocally(remote, activeUsername);
                setCloudSyncStatus('synced');
                return true;
              }

              // Case 3: Both sides diverged -> silent smart auto-merge and retry against remote.syncVersion
              if (attempt < 2 && !options?.keepalive) {
                setSyncedVersion(remote.syncVersion);
                const merged = runAutoMergeLocally(
                  latestSnap.global,
                  latestSnap.savesByGameId,
                  remote,
                  {
                    preferLocalGlobal: curPreferLocalGlobal,
                    preferLocalSaves: true,
                  }
                );
                curGlobal = merged.global;
                curSaves = merged.saves;
                curSentCoreHash = computeCoreSyncHash(curGlobal, curSaves);
                curExpectedVersion = remote.syncVersion;
                curPreferLocalGlobal = true;
                continue;
              }

              setSyncedVersion(remote.syncVersion);
              setCloudConflictData(remote);
              setCloudSyncStatus('conflict');
              setCloudError(
                data.error ??
                  'Outro dispositivo atualizou seu progresso. Escolha como mesclar.'
              );
              return false;
            }

            if (!res.ok || !data.ok) {
              const isRetryableStatus = res.status >= 500 || res.status === 429;
              if (isRetryableStatus && !options?.keepalive) {
                const retryScheduled = scheduleRetryIfAllowed(() => {
                  const latestToken = cloudTokenRef.current;
                  if (!latestToken || !pushSnapshotToCloudRef.current) return;
                  const snap = getStorageSnapshot();
                  void pushSnapshotToCloudRef.current(
                    latestToken,
                    snap.global,
                    snap.savesByGameId,
                    { backgroundRetry: true }
                  );
                });
                setCloudSyncStatus('error');
                setCloudError(
                  data.error ??
                    (retryScheduled
                      ? 'Não foi possível enviar o progresso agora. Nova tentativa automática agendada.'
                      : 'Não foi possível conectar à nuvem após várias tentativas. Suas alterações seguem salvas localmente.')
                );
              } else {
                resetCloudRetryState();
                setCloudSyncStatus('error');
                setCloudError(
                  data.error ?? 'Não foi possível enviar o progresso para a nuvem.'
                );
              }
              return false;
            }

            const newVersion =
              typeof data.syncVersion === 'number'
                ? data.syncVersion
                : cloudSyncVersionRef.current + 1;

            // Check whether the user made another local edit while this PUT was in flight
            const afterSnap = getStorageSnapshot();
            const afterCoreHash = computeCoreSyncHash(
              afterSnap.global,
              afterSnap.savesByGameId
            );
            const editedWhileInFlight = afterCoreHash !== curSentCoreHash;

            resetCloudRetryState();
            setCloudConflictData(null);
            setCloudError(null);
            persistSyncedCloudMeta(
              activeUsername,
              newVersion,
              curGlobal,
              curSaves,
              data.updatedAt ?? new Date().toISOString(),
              editedWhileInFlight
            );
            setCloudSyncStatus(editedWhileInFlight ? 'idle' : 'synced');
            return true;
          }
          return false;
        } catch {
          if (!isBrowserOnline()) {
            setIsOnline(false);
            clearCloudRetryTimer();
            if (!options?.keepalive) {
              setCloudSyncStatus('idle');
              setCloudError(
                'Você está offline. As alterações estão salvas localmente e serão enviadas quando a conexão voltar.'
              );
            }
            return false;
          }
          if (!options?.keepalive) {
            const retryScheduled = scheduleRetryIfAllowed(() => {
              const latestToken = cloudTokenRef.current;
              if (!latestToken || !pushSnapshotToCloudRef.current) return;
              const snap = getStorageSnapshot();
              void pushSnapshotToCloudRef.current(
                latestToken,
                snap.global,
                snap.savesByGameId,
                { backgroundRetry: true }
              );
            });
            setCloudSyncStatus('error');
            setCloudError(
              retryScheduled
                ? 'Falha de rede ao sincronizar com a nuvem. Nova tentativa automática agendada.'
                : 'Não foi possível conectar à nuvem após várias tentativas. Suas alterações seguem salvas localmente.'
            );
          }
          return false;
        } finally {
          cloudSyncInFlightRef.current = false;
          lastKeepaliveFlushKeyRef.current = null;
        }
      };

      if (options?.keepalive) {
        return executePut();
      }
      return runWithCloudLock('pokeplatina-cloud-sync', executePut);
    },
    [
      applyCloudPayloadLocally,
      clearCloudRetryTimer,
      persistSyncedCloudMeta,
      requestCloudRefreshDetailed,
      resetCloudRetryState,
      runAutoMergeLocally,
      setSyncedVersion,
    ]
  );

  useEffect(() => {
    pushSnapshotToCloudRef.current = pushSnapshotToCloud;
  }, [pushSnapshotToCloud]);

  const reconcileAuthenticatedSession = useCallback(
    async (
      mode: 'login' | 'register' | 'recover' | 'restore',
      token: string,
      cloudData: CloudSyncPayload | null,
      usernameOverride?: string
    ) => {
      reconcilingCloudRef.current = true;
      try {
        const activeUsername =
          usernameOverride ?? cloudUserRef.current?.username ?? '';
        const activeUserNorm = activeUsername.trim().toLowerCase();
        const remoteVersion = cloudData?.syncVersion ?? 0;
        setSyncedVersion(remoteVersion);

        const localSnap = getStorageSnapshot();
        const hasLocalSaves = Object.values(localSnap.savesByGameId).some(
          (s) => s.journeyStarted
        );
        const hasCloudSaves = Boolean(
          cloudData &&
            Object.values(cloudData.saves).some((s) => s.journeyStarted)
        );

      if (mode === 'register' || !cloudData || !hasCloudSaves) {
        if (hasLocalSaves || mode === 'register') {
          await pushSnapshotToCloud(
            token,
            localSnap.global,
            localSnap.savesByGameId,
            {
              expectedVersionOverride: remoteVersion,
              usernameOverride: activeUsername,
            }
          );
        } else {
          persistSyncedCloudMeta(
            activeUsername,
            remoteVersion,
            localSnap.global,
            localSnap.savesByGameId,
            cloudData?.updatedAt ?? new Date().toISOString(),
            false
          );
          setCloudSyncStatus('synced');
        }
        return;
      }

      if (!hasLocalSaves && hasCloudSaves) {
        applyCloudPayloadLocally(cloudData, activeUsername);
        setCloudConflictData(null);
        setCloudSyncStatus('synced');
        return;
      }

      const localCoreHash = computeCoreSyncHash(
        localSnap.global,
        localSnap.savesByGameId
      );
      const cloudCoreHash = computeCoreSyncHash(
        cloudData.global,
        cloudData.saves
      );

      // Case 1: Semantically identical core saves — never nag on key order or timestamps
      if (localCoreHash === cloudCoreHash) {
        setCloudConflictData(null);
        persistSyncedCloudMeta(
          activeUsername,
          remoteVersion,
          localSnap.global,
          localSnap.savesByGameId,
          cloudData.updatedAt ?? new Date().toISOString(),
          false
        );
        setCloudSyncStatus('synced');
        return;
      }

      // Case 2: Evaluate 3-way baseline (local changes vs cloud changes since last confirmed baseVersion)
      const storedMeta = readCloudSyncMeta();
      const sameUserMeta =
        storedMeta &&
        activeUserNorm &&
        storedMeta.usernameNormalized === activeUserNorm
          ? storedMeta
          : null;

      if (sameUserMeta && sameUserMeta.lastSyncedCoreHash !== null) {
        const localChanged =
          sameUserMeta.pendingMutation ||
          localCoreHash !== sameUserMeta.lastSyncedCoreHash;
        const cloudChanged =
          remoteVersion > sameUserMeta.baseVersion ||
          cloudCoreHash !== sameUserMeta.lastSyncedCoreHash;

        if (localChanged && !cloudChanged) {
          // Only this browser changed (e.g. fast F5/close before previous PUT completed, or unchecked a step)
          await pushSnapshotToCloud(
            token,
            localSnap.global,
            localSnap.savesByGameId,
            {
              expectedVersionOverride: remoteVersion,
              preferLocalGlobal: true,
              usernameOverride: activeUsername,
            }
          );
          return;
        }

        if (!localChanged && cloudChanged) {
          // Only another device updated the cloud
          setCloudConflictData(null);
          applyCloudPayloadLocally(cloudData, activeUsername);
          setCloudSyncStatus('synced');
          return;
        }
      }

      // Case 3: Both sides diverged (or first login/restore with existing local progress) -> Smart Auto-Merge
      setCloudConflictData(null);
      const hasPendingLocal = Boolean(sameUserMeta?.pendingMutation);
      const merged = runAutoMergeLocally(
        localSnap.global,
        localSnap.savesByGameId,
        cloudData,
        {
          preferLocalGlobal: mode === 'restore' || hasPendingLocal,
          preferLocalSaves: hasPendingLocal,
        }
      );
      await pushSnapshotToCloud(
        token,
        merged.global,
        merged.saves,
        {
          expectedVersionOverride: remoteVersion,
          preferLocalGlobal: mode === 'restore',
          usernameOverride: activeUsername,
        }
      );
      } finally {
        reconcilingCloudRef.current = false;
      }
    },
    [
      applyCloudPayloadLocally,
      persistSyncedCloudMeta,
      pushSnapshotToCloud,
      runAutoMergeLocally,
      setSyncedVersion,
    ]
  );

  const runCloudRestore = useCallback(async () => {
    if (cloudRestoreInFlightRef.current) return;
    cloudRestoreInFlightRef.current = true;
    setCloudSessionRestoring(true);
    setCloudRestoreIssue(null);

    try {
      let statusRes: Response | null = null;
      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          statusRes = await fetch('/api/cloud/status', { cache: 'no-store' });
          break;
        } catch {
          if (attempt === 0) {
            await new Promise((resolve) => window.setTimeout(resolve, 600));
          }
        }
      }

      if (!statusRes || !statusRes.ok) {
        setCloudRestoreIssue({
          reason: 'transient',
          message:
            'Não foi possível verificar sua sessão agora (servidor ou internet indisponível). Tente reconectar em instantes.',
        });
        return;
      }

      const data = (await statusRes.json()) as { configured?: boolean };
      const configured = Boolean(data.configured);
      setCloudConfigured(configured);
      if (!configured) {
        return;
      }

      const restored = await requestCloudRefreshDetailed();
      if (!restored.ok) {
        if (restored.reason === 'unconfigured') {
          setCloudConfigured(false);
          return;
        }
        if (restored.reason === 'transient') {
          setCloudRestoreIssue({
            reason: 'transient',
            message:
              'Não foi possível restaurar sua sessão salva agora devido a uma falha temporária de conexão com o servidor.',
          });
          return;
        }
        if (restored.reason === 'forbidden') {
          setCloudRestoreIssue({
            reason: 'forbidden',
            message:
              'O navegador recusou a verificação de origem ao restaurar a sessão. Recarregue a página ou entre novamente.',
          });
          return;
        }
        const hadLocalMeta = readCloudSyncMeta() !== null;
        if (hadLocalMeta) {
          setCloudRestoreIssue(
            restored.reason === 'missing_cookie'
              ? {
                  reason: 'missing_cookie',
                  message:
                    'Não encontramos o cookie de sessão neste navegador. Se você entrou pelo preview ou em outro endereço, ou se o navegador bloqueou cookies, entre novamente.',
                }
              : {
                  reason: 'session_invalid',
                  message:
                    'Sua sessão anterior expirou ou foi encerrada em outro dispositivo. Entre novamente para sincronizar.',
                }
          );
        }
        return;
      }

      setCloudRestoreIssue(null);
      await reconcileAuthenticatedSession(
        'restore',
        restored.token,
        restored.cloudData,
        restored.user.username
      );
    } finally {
      cloudRestoreInFlightRef.current = false;
      setCloudSessionRestoring(false);
    }
  }, [reconcileAuthenticatedSession, requestCloudRefreshDetailed]);

  // Check whether MongoDB Atlas is configured and silently restore persisted HttpOnly session
  useEffect(() => {
    void runCloudRestore();
  }, [runCloudRestore]);

  // Retry session restoration automatically when connectivity returns after a transient error
  useEffect(() => {
    if (cloudUser || cloudRestoreIssue?.reason !== 'transient') return;
    const handleOnline = () => {
      void runCloudRestore();
    };
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('online', handleOnline);
    };
  }, [cloudRestoreIssue, cloudUser, runCloudRestore]);

  const callAuthenticatedCloudFetch = useCallback(
    async (
      url: string,
      init: RequestInit = {}
    ): Promise<{ res: Response; unauthorized: boolean } | null> => {
      let token = cloudTokenRef.current;
      if (!token) {
        token = (await requestCloudRefresh())?.token ?? null;
      }
      if (!token) return null;

      const buildHeaders = (authToken: string): HeadersInit => ({
        'X-Requested-With': 'XMLHttpRequest',
        Authorization: `Bearer ${authToken}`,
        ...(init.headers ?? {}),
      });

      let res = await fetch(url, {
        ...init,
        credentials: 'include',
        cache: 'no-store',
        headers: buildHeaders(token),
      });

      if (res.status === 401) {
        const refreshed = await requestCloudRefresh();
        if (refreshed?.token) {
          res = await fetch(url, {
            ...init,
            credentials: 'include',
            cache: 'no-store',
            headers: buildHeaders(refreshed.token),
          });
        }
      }

      if (res.status === 401) {
        return { res, unauthorized: true };
      }

      return { res, unauthorized: false };
    },
    [requestCloudRefresh]
  );

  // Silently check for newer cloud changes when the user returns to this tab
  useEffect(() => {
    if (!cloudUser) return;

    const checkRemoteOnFocus = async () => {
      if (
        typeof document !== 'undefined' &&
        document.visibilityState !== 'visible'
      ) {
        return;
      }
      if (
        (typeof navigator !== 'undefined' && !navigator.onLine) ||
        cloudSyncStatus === 'syncing' ||
        cloudSyncInFlightRef.current
      ) {
        return;
      }
      const now = Date.now();
      if (now - lastCloudFocusCheckRef.current < 15000) {
        return;
      }
      lastCloudFocusCheckRef.current = now;

      try {
        const result = await callAuthenticatedCloudFetch('/api/cloud/sync', {
          method: 'GET',
        });
        if (!result || result.unauthorized || !result.res.ok) return;

        const data = (await result.res.json()) as {
          cloudData?: CloudSyncPayload | null;
        };
        const remote = data.cloudData;
        if (!remote) return;

        const activeUsername = cloudUserRef.current?.username ?? '';
        const activeUserNorm = activeUsername.trim().toLowerCase();
        const storedMeta = readCloudSyncMeta();
        const sameUserMeta =
          storedMeta &&
          activeUserNorm &&
          storedMeta.usernameNormalized === activeUserNorm
            ? storedMeta
            : null;
        const knownVersion = Math.max(
          cloudSyncVersionRef.current,
          sameUserMeta?.baseVersion ?? 0
        );
        const remoteVersion = remote.syncVersion ?? 0;
        if (remoteVersion <= knownVersion) return;

        const localSnap = getStorageSnapshot();
        const currentCoreHash = computeCoreSyncHash(
          localSnap.global,
          localSnap.savesByGameId
        );
        const remoteCoreHash = computeCoreSyncHash(
          remote.global,
          remote.saves
        );

        if (currentCoreHash === remoteCoreHash) {
          setCloudConflictData(null);
          persistSyncedCloudMeta(
            activeUsername,
            remoteVersion,
            localSnap.global,
            localSnap.savesByGameId,
            remote.updatedAt,
            false
          );
          setCloudSyncStatus('synced');
          return;
        }

        const localChanged = Boolean(
          sameUserMeta?.pendingMutation ||
            (sameUserMeta?.lastSyncedCoreHash &&
              currentCoreHash !== sameUserMeta.lastSyncedCoreHash)
        );

        if (!localChanged) {
          setCloudConflictData(null);
          applyCloudPayloadLocally(remote, activeUsername);
          setCloudSyncStatus('synced');
        } else if (cloudTokenRef.current) {
          setCloudConflictData(null);
          const merged = runAutoMergeLocally(
            localSnap.global,
            localSnap.savesByGameId,
            remote,
            { preferLocalGlobal: true, preferLocalSaves: true }
          );
          await pushSnapshotToCloud(
            cloudTokenRef.current,
            merged.global,
            merged.saves,
            {
              expectedVersionOverride: remoteVersion,
              preferLocalGlobal: true,
              usernameOverride: activeUsername,
            }
          );
        }
      } catch {
        // Ignore transient background focus check errors
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void checkRemoteOnFocus();
      }
    };
    const handleFocus = () => {
      void checkRemoteOnFocus();
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [
    applyCloudPayloadLocally,
    callAuthenticatedCloudFetch,
    cloudSyncStatus,
    cloudUser,
    persistSyncedCloudMeta,
    pushSnapshotToCloud,
    runAutoMergeLocally,
  ]);

  const authenticateCloud = useCallback(
    async (
      mode: 'login' | 'register' | 'recover',
      username: string,
      password: string,
      recoveryCode?: string
    ): Promise<CloudAuthResult> => {
      setCloudSyncStatus('syncing');
      setCloudError(null);
      setCloudConflictData(null);

      try {
        const res = await fetch('/api/cloud/auth', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
          },
          body: JSON.stringify({ mode, username, password, recoveryCode }),
        });

        const data = (await res.json()) as {
          token?: string;
          user?: CloudUserSummary;
          cloudData?: CloudSyncPayload | null;
          recoveryCode?: string;
          retryAfterSeconds?: number;
          error?: string;
        };

        if (!res.ok || !data.token || !data.user) {
          const msg = data.error ?? 'Erro ao autenticar na nuvem.';
          setCloudSyncStatus('error');
          setCloudError(msg);
          return {
            ok: false,
            error: msg,
            retryAfterSeconds: data.retryAfterSeconds,
          };
        }

        cloudTokenRef.current = data.token;
        cloudUserRef.current = data.user;
        setCloudUser(data.user);
        setCloudRestoreIssue(null);
        if (data.recoveryCode) {
          setPendingRecoveryCode(data.recoveryCode);
        }
        await reconcileAuthenticatedSession(
          mode,
          data.token,
          data.cloudData ?? null,
          data.user.username
        );
        return { ok: true, recoveryCode: data.recoveryCode };
      } catch {
        const msg = 'Não foi possível conectar ao servidor de nuvem.';
        setCloudSyncStatus('error');
        setCloudError(msg);
        return { ok: false, error: msg };
      }
    },
    [reconcileAuthenticatedSession]
  );

  const resolveCloudConflict = useCallback(
    async (strategy: 'merge' | 'use_cloud' | 'use_local') => {
      let token = cloudTokenRef.current;
      const cloudData = cloudConflictData;
      if (!cloudData) return;
      if (!token) {
        token = (await requestCloudRefresh())?.token ?? null;
      }
      if (!token) return;

      const localSnap = getStorageSnapshot();

      if (strategy === 'use_cloud') {
        applyCloudPayloadLocally(cloudData);
        setCloudConflictData(null);
        setCloudError(null);
        setCloudSyncStatus('synced');
        return;
      }

      if (strategy === 'use_local') {
        setCloudConflictData(null);
        setSyncedVersion(cloudData.syncVersion ?? cloudSyncVersionRef.current);
        await pushSnapshotToCloud(
          token,
          localSnap.global,
          localSnap.savesByGameId,
          { forceOverwrite: true }
        );
        return;
      }

      const merged = runAutoMergeLocally(
        localSnap.global,
        localSnap.savesByGameId,
        cloudData,
        { preferLocalGlobal: true }
      );
      setSyncedVersion(cloudData.syncVersion ?? cloudSyncVersionRef.current);
      setCloudConflictData(null);
      await pushSnapshotToCloud(
        token,
        merged.global,
        merged.saves,
        { forceOverwrite: true }
      );
    },
    [
      applyCloudPayloadLocally,
      cloudConflictData,
      pushSnapshotToCloud,
      requestCloudRefresh,
      runAutoMergeLocally,
      setSyncedVersion,
    ]
  );

  const syncCloudNow = useCallback(async () => {
    if (!isBrowserOnline()) {
      setIsOnline(false);
      clearCloudRetryTimer();
      setCloudError(
        'Você está offline. As alterações estão salvas localmente e serão enviadas quando a conexão voltar.'
      );
      return;
    }
    resetCloudRetryState();
    let token = cloudTokenRef.current;
    if (!token) {
      token = (await requestCloudRefresh())?.token ?? null;
    }
    if (!token) return;
    const localSnap = getStorageSnapshot();
    await pushSnapshotToCloud(
      token,
      localSnap.global,
      localSnap.savesByGameId
    );
  }, [clearCloudRetryTimer, pushSnapshotToCloud, requestCloudRefresh, resetCloudRetryState]);

  const pullCloudNow = useCallback(async (): Promise<void> => {
    if (!isBrowserOnline()) {
      setIsOnline(false);
      clearCloudRetryTimer();
      setCloudError(
        'Você está offline. Conecte-se à internet para baixar da nuvem.'
      );
      return;
    }
    resetCloudRetryState();
    setCloudSyncStatus('syncing');
    setCloudError(null);

    try {
      const result = await callAuthenticatedCloudFetch('/api/cloud/sync', {
        method: 'GET',
      });
      if (!result) {
        setCloudSyncStatus('error');
        setCloudError('Sua sessão em nuvem expirou. Entre novamente.');
        return;
      }

      const data = (await result.res.json()) as {
        cloudData?: CloudSyncPayload | null;
        error?: string;
      };

      if (result.unauthorized) {
        cloudTokenRef.current = null;
        setCloudUser(null);
        setCloudSyncStatus('error');
        setCloudError(
          data.error ?? 'Sua sessão em nuvem expirou. Entre novamente.'
        );
        return;
      }

      if (!result.res.ok) {
        setCloudSyncStatus('error');
        setCloudError(
          data.error ?? 'Não foi possível buscar dados da nuvem.'
        );
        return;
      }

      if (data.cloudData) {
        applyCloudPayloadLocally(data.cloudData);
        setCloudConflictData(null);
        setCloudLastSyncedAt(
          data.cloudData.updatedAt ?? new Date().toISOString()
        );
      }
      setCloudSyncStatus('synced');
    } catch {
      setCloudSyncStatus('error');
      setCloudError('Falha de rede ao baixar dados da nuvem.');
    }
  }, [
    applyCloudPayloadLocally,
    callAuthenticatedCloudFetch,
    clearCloudRetryTimer,
    resetCloudRetryState,
  ]);

  const clearCloudClientState = useCallback(
    (options?: { broadcast?: boolean }) => {
      resetCloudRetryState();
      cloudTokenRef.current = null;
      cloudUserRef.current = null;
      lastSyncedCoreHashRef.current = null;
      clearCloudSyncMeta({ broadcast: options?.broadcast });
      setSyncedVersion(0);
      setCloudUser(null);
      setCloudRestoreIssue(null);
      setCloudConflictData(null);
      setCloudLastSyncedAt(null);
      setCloudError(null);
      setPendingRecoveryCode(null);
      setCloudSyncStatus('idle');
    },
    [resetCloudRetryState, setSyncedVersion]
  );

  const listCloudSessions = useCallback(async () => {
    try {
      const result = await callAuthenticatedCloudFetch('/api/cloud/sessions', {
        method: 'GET',
      });
      if (!result) {
        return { ok: false, sessions: [], error: 'Sessão expirada.' };
      }
      const data = (await result.res.json()) as {
        sessions?: CloudSessionInfo[];
        error?: string;
      };
      if (result.unauthorized) {
        clearCloudClientState();
        return {
          ok: false,
          sessions: [],
          error: data.error ?? 'Sua sessão expirou. Entre novamente.',
        };
      }
      if (!result.res.ok) {
        return {
          ok: false,
          sessions: [],
          error: data.error ?? 'Erro ao carregar dispositivos.',
        };
      }
      return { ok: true, sessions: data.sessions ?? [] };
    } catch {
      return {
        ok: false,
        sessions: [],
        error: 'Falha de rede ao carregar dispositivos.',
      };
    }
  }, [callAuthenticatedCloudFetch, clearCloudClientState]);

  const revokeCloudSession = useCallback(
    async (sessionId: string): Promise<CloudActionResult> => {
      try {
        const result = await callAuthenticatedCloudFetch(
          `/api/cloud/sessions?id=${encodeURIComponent(sessionId)}`,
          { method: 'DELETE' }
        );
        if (!result) return { ok: false, error: 'Sessão expirada.' };
        const data = (await result.res.json()) as {
          ok?: boolean;
          revokedCount?: number;
          revokedCurrent?: boolean;
          error?: string;
        };
        if (result.unauthorized) {
          clearCloudClientState();
          return {
            ok: false,
            error: data.error ?? 'Sua sessão expirou. Entre novamente.',
          };
        }
        if (!result.res.ok || !data.ok) {
          return {
            ok: false,
            error: data.error ?? 'Não foi possível encerrar a sessão.',
          };
        }
        if (data.revokedCurrent) {
          clearCloudClientState();
        }
        return { ok: true, revokedCount: data.revokedCount ?? 1 };
      } catch {
        return { ok: false, error: 'Falha de rede ao encerrar sessão.' };
      }
    },
    [callAuthenticatedCloudFetch, clearCloudClientState]
  );

  const revokeOtherCloudSessions = useCallback(
    async (): Promise<CloudActionResult> => {
      try {
        const result = await callAuthenticatedCloudFetch(
          '/api/cloud/sessions?scope=others',
          { method: 'DELETE' }
        );
        if (!result) return { ok: false, error: 'Sessão expirada.' };
        const data = (await result.res.json()) as {
          ok?: boolean;
          revokedCount?: number;
          error?: string;
        };
        if (result.unauthorized) {
          clearCloudClientState();
          return {
            ok: false,
            error: data.error ?? 'Sua sessão expirou. Entre novamente.',
          };
        }
        if (!result.res.ok || !data.ok) {
          return {
            ok: false,
            error: data.error ?? 'Não foi possível encerrar outros dispositivos.',
          };
        }
        return { ok: true, revokedCount: data.revokedCount ?? 0 };
      } catch {
        return {
          ok: false,
          error: 'Falha de rede ao encerrar outros dispositivos.',
        };
      }
    },
    [callAuthenticatedCloudFetch, clearCloudClientState]
  );

  const renameCloudSession = useCallback(
    async (
      sessionId: string,
      deviceLabel: string
    ): Promise<CloudActionResult> => {
      try {
        const result = await callAuthenticatedCloudFetch(
          '/api/cloud/sessions',
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: sessionId, deviceLabel }),
          }
        );
        if (!result) return { ok: false, error: 'Sessão expirada.' };
        const data = (await result.res.json()) as {
          ok?: boolean;
          session?: CloudSessionInfo;
          error?: string;
        };
        if (result.unauthorized) {
          clearCloudClientState();
          return {
            ok: false,
            error: data.error ?? 'Sua sessão expirou. Entre novamente.',
          };
        }
        if (!result.res.ok || !data.ok || !data.session) {
          return {
            ok: false,
            error: data.error ?? 'Não foi possível renomear o dispositivo.',
          };
        }
        return { ok: true, deviceLabel: data.session.deviceLabel };
      } catch {
        return {
          ok: false,
          error: 'Falha de rede ao renomear dispositivo.',
        };
      }
    },
    [callAuthenticatedCloudFetch, clearCloudClientState]
  );

  const changeCloudPassword = useCallback(
    async (
      currentPassword: string,
      newPassword: string
    ): Promise<CloudActionResult> => {
      try {
        const result = await callAuthenticatedCloudFetch(
          '/api/cloud/account/password',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ currentPassword, newPassword }),
          }
        );
        if (!result) return { ok: false, error: 'Sessão expirada.' };
        const data = (await result.res.json()) as {
          ok?: boolean;
          revokedCount?: number;
          retryAfterSeconds?: number;
          error?: string;
        };
        if (result.unauthorized && !data.error?.includes('Senha atual')) {
          clearCloudClientState();
          return {
            ok: false,
            error: data.error ?? 'Sua sessão expirou. Entre novamente.',
          };
        }
        if (!result.res.ok || !data.ok) {
          return {
            ok: false,
            error: data.error ?? 'Não foi possível alterar a senha.',
            retryAfterSeconds: data.retryAfterSeconds,
          };
        }
        return { ok: true, revokedCount: data.revokedCount ?? 0 };
      } catch {
        return { ok: false, error: 'Falha de rede ao alterar a senha.' };
      }
    },
    [callAuthenticatedCloudFetch, clearCloudClientState]
  );

  const regenerateCloudRecoveryCode = useCallback(
    async (currentPassword: string): Promise<CloudRegenerateResult> => {
      try {
        const result = await callAuthenticatedCloudFetch(
          '/api/cloud/account/recovery-code',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ currentPassword }),
          }
        );
        if (!result) return { ok: false, error: 'Sessão expirada.' };
        const data = (await result.res.json()) as {
          ok?: boolean;
          recoveryCode?: string;
          retryAfterSeconds?: number;
          error?: string;
        };
        if (result.unauthorized && !data.error?.includes('Senha atual')) {
          clearCloudClientState();
          return {
            ok: false,
            error: data.error ?? 'Sua sessão expirou. Entre novamente.',
          };
        }
        if (!result.res.ok || !data.ok || !data.recoveryCode) {
          return {
            ok: false,
            error: data.error ?? 'Não foi possível gerar novo código.',
            retryAfterSeconds: data.retryAfterSeconds,
          };
        }
        setPendingRecoveryCode(data.recoveryCode);
        return { ok: true, recoveryCode: data.recoveryCode };
      } catch {
        return {
          ok: false,
          error: 'Falha de rede ao gerar novo código de recuperação.',
        };
      }
    },
    [callAuthenticatedCloudFetch, clearCloudClientState]
  );

  const deleteCloudAccount = useCallback(
    async (
      currentPassword: string,
      confirmUsername: string
    ): Promise<CloudActionResult> => {
      try {
        const result = await callAuthenticatedCloudFetch(
          '/api/cloud/account/delete',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ currentPassword, confirmUsername }),
          }
        );
        if (!result) return { ok: false, error: 'Sessão expirada.' };
        const data = (await result.res.json()) as {
          ok?: boolean;
          retryAfterSeconds?: number;
          error?: string;
        };
        if (result.unauthorized && !data.error?.includes('Senha atual')) {
          clearCloudClientState();
          return {
            ok: false,
            error: data.error ?? 'Sua sessão expirou. Entre novamente.',
          };
        }
        if (!result.res.ok || !data.ok) {
          return {
            ok: false,
            error: data.error ?? 'Não foi possível excluir a conta na nuvem.',
            retryAfterSeconds: data.retryAfterSeconds,
          };
        }
        clearCloudClientState();
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: 'Falha de rede ao excluir a conta na nuvem.',
        };
      }
    },
    [callAuthenticatedCloudFetch, clearCloudClientState]
  );

  const signOutCloud = useCallback(() => {
    clearCloudClientState();
    void fetch('/api/cloud/logout', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
      },
    }).catch(() => {
      // Ignore network errors while clearing local session
    });
  }, [clearCloudClientState]);

  // Share cloud version, last synced hash, and sign-out across open tabs in real time
  useEffect(() => {
    return subscribeCloudSyncEvents((msg) => {
      if (msg.type === 'SIGNED_OUT') {
        clearCloudClientState({ broadcast: false });
        return;
      }
      if (msg.type === 'META_UPDATED') {
        const activeUser = cloudUserRef.current?.username.trim().toLowerCase();
        if (!activeUser || msg.meta.usernameNormalized !== activeUser) return;
        setSyncedVersion(msg.meta.baseVersion);
        if (msg.meta.lastSyncedCoreHash) {
          lastSyncedCoreHashRef.current = msg.meta.lastSyncedCoreHash;
        }
        if (msg.meta.lastSyncedAt) {
          setCloudLastSyncedAt(msg.meta.lastSyncedAt);
        }
        if (!msg.meta.pendingMutation) {
          setCloudConflictData(null);
          setCloudError(null);
          setCloudSyncStatus('synced');
        }
      }
    });
  }, [clearCloudClientState, setSyncedVersion]);

  // Track browser online/offline status and cleanly resume pending cloud sync once reconnected
  useEffect(() => {
    const syncNetworkState = () => {
      const online = isBrowserOnline();
      setIsOnline(online);
      if (!online) {
        clearCloudRetryTimer();
      }
    };

    syncNetworkState();

    const handleOnline = () => {
      setIsOnline(true);
      resetCloudRetryState();

      const token = cloudTokenRef.current;
      const activeUserNorm = cloudUserRef.current?.username.trim().toLowerCase();
      if (!token || !activeUserNorm) {
        setCloudError(null);
        return;
      }

      const persistedMeta = readCloudSyncMeta();
      const sameUserMeta =
        persistedMeta && persistedMeta.usernameNormalized === activeUserNorm
          ? persistedMeta
          : null;
      const snap = getStorageSnapshot();
      const currentCoreHash = computeCoreSyncHash(snap.global, snap.savesByGameId);
      const hasPending =
        Boolean(sameUserMeta?.pendingMutation) ||
        !sameUserMeta ||
        currentCoreHash !== sameUserMeta.lastSyncedCoreHash;

      setCloudError(null);
      if (hasPending) {
        void pushSnapshotToCloud(token, snap.global, snap.savesByGameId);
      } else {
        setCloudSyncStatus((prev) => (prev === 'error' ? 'synced' : prev));
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
      clearCloudRetryTimer();
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearCloudRetryTimer();
    };
  }, [clearCloudRetryTimer, pushSnapshotToCloud, resetCloudRetryState]);

  // Fast coalesced auto-sync (250ms) + immediate pagehide/visibility-hidden keepalive flush
  useEffect(() => {
    if (
      !isHydrated ||
      cloudSessionRestoring ||
      reconcilingCloudRef.current ||
      !cloudUser ||
      !cloudTokenRef.current ||
      !isOnline ||
      cloudSyncStatus === 'conflict' ||
      cloudSyncStatus === 'error' ||
      cloudSyncStatus === 'syncing'
    ) {
      return;
    }

    const activeUserNorm = cloudUser.username.trim().toLowerCase();
    const persistedMeta = readCloudSyncMeta();
    const sameUserMeta =
      persistedMeta && persistedMeta.usernameNormalized === activeUserNorm
        ? persistedMeta
        : null;

    const currentCoreHash = computeCoreSyncHash(globalPreferences, savesByGameId);

    const hasPendingChange =
      Boolean(sameUserMeta?.pendingMutation) ||
      !sameUserMeta ||
      currentCoreHash !== sameUserMeta.lastSyncedCoreHash;

    if (!hasPendingChange) {
      return;
    }

    const BADGE_PREF_SYNC_DELAY_MS = 2500;
    const elapsedSinceBadgePref =
      Date.now() - lastBadgePrefChangedAtRef.current;
    const delayMs =
      lastBadgePrefChangedAtRef.current > 0 &&
      elapsedSinceBadgePref < BADGE_PREF_SYNC_DELAY_MS
        ? Math.max(250, BADGE_PREF_SYNC_DELAY_MS - elapsedSinceBadgePref)
        : 250;

    const timer = window.setTimeout(() => {
      const token = cloudTokenRef.current;
      if (!token || !isBrowserOnline()) return;
      void pushSnapshotToCloud(token, globalPreferences, savesByGameId);
    }, delayMs);

    const flushOnLeave = () => {
      if (!isBrowserOnline()) return;
      const token = cloudTokenRef.current;
      if (!token || !cloudUserRef.current) return;
      const latestSnap = getStorageSnapshot();
      const latestMeta = readCloudSyncMeta();
      const latestCoreHash = computeCoreSyncHash(
        latestSnap.global,
        latestSnap.savesByGameId
      );
      const stillNeedsFlush =
        Boolean(latestMeta?.pendingMutation) ||
        latestCoreHash !== latestMeta?.lastSyncedCoreHash;
      if (!stillNeedsFlush) return;

      window.clearTimeout(timer);
      void pushSnapshotToCloud(
        token,
        latestSnap.global,
        latestSnap.savesByGameId,
        { keepalive: true }
      );
    };

    const handleVisibilityLeave = () => {
      if (document.visibilityState === 'hidden') {
        flushOnLeave();
      }
    };

    window.addEventListener('pagehide', flushOnLeave);
    document.addEventListener('visibilitychange', handleVisibilityLeave);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pagehide', flushOnLeave);
      document.removeEventListener('visibilitychange', handleVisibilityLeave);
    };
  }, [
    isHydrated,
    isOnline,
    cloudSessionRestoring,
    cloudUser,
    cloudSyncStatus,
    globalPreferences,
    savesByGameId,
    pushSnapshotToCloud,
  ]);

  const activeGame =
    POKEMON_GAMES.find((g) => g.id === progress.activeGameId) ??
    POKEMON_GAMES[0];

  const isObjectives = activeGame.type === 'objetivos';

  const objectivesList = useMemo(
    () => (isObjectives ? getObjectivesForGame(progress.activeGameId) : []),
    [isObjectives, progress.activeGameId]
  );

  const activeLiveData =
    !isObjectives && liveData && liveData.gameId === progress.raGameId
      ? liveData
      : null;

  const builtinList = useMemo(
    () =>
      isObjectives
        ? []
        : getBuiltinAchievementsByGame(progress.activeGameId, progress.raGameId),
    [isObjectives, progress.activeGameId, progress.raGameId]
  );

  const hasConnectedUserProgress =
    !isObjectives &&
    Boolean(activeLiveData?.configured) &&
    !activeLiveData?.gameOnly &&
    Boolean(progress.raUsername.trim());

  const achievementsDoneCount = isObjectives
    ? objectivesList.filter((obj) =>
        progress.manualAchievementIds.includes(obj.id)
      ).length
    : hasConnectedUserProgress
    ? Number(activeLiveData?.numAwardedToUser ?? 0)
    : activeLiveData?.configured &&
      activeLiveData.gameOnly &&
      activeLiveData.achievements
    ? activeLiveData.achievements.filter((a) =>
        progress.manualAchievementIds.includes(`ra-${a.id}`)
      ).length
    : builtinList.filter((a) => progress.manualAchievementIds.includes(a.id)).length;

  const achievementsTotalCount = isObjectives
    ? objectivesList.length
    : activeLiveData?.configured &&
      typeof activeLiveData.numAchievements === 'number'
    ? activeLiveData.numAchievements
    : builtinList.length;

  return (
    <PlatinumContext.Provider
      value={{
        isHydrated,
        progress,
        globalPreferences,
        savesByGameId,
        activeGame,
        activeChapterId: resolvedActiveChapterId,
        setActiveChapterId,
        totalSteps,
        totalTrackedEncounters,
        achievementsDoneCount,
        achievementsTotalCount,
        toggleStep,
        toggleCaught,
        toggleEvolved,
        togglePokedexFamily,
        toggleManualAchievement,
        startNewSave,
        switchToGame,
        resetSave,
        setRaUsername,
        setRaGameId,
        toggleLivePolling,
        setShowPokemonSprites,
        setSpriteStyle,
        setDisplayFontMode,
        setTheme,
        setTypeBadgeStyle,
        setTypeBadgeDisplay,
        setCompactMode,
        setExpertMode,
        setSoundEffectsEnabled,
        setFloatingMapEnabled,
        toggleFavoriteGame,
        setTeamPokemonIds,
        setTeamSlot,
        setNotes,
        importBackup,
        fetchRetroAchievements,
        isSyncing,
        liveData: activeLiveData,
        lastError,
        newlyUnlockedTitles,
        isOnline,
        cloudConfigured,
        cloudSessionRestoring,
        cloudRestoreIssue,
        cloudUser,
        cloudSyncStatus,
        cloudSyncVersion,
        cloudLastSyncedAt,
        cloudError,
        cloudConflictData,
        pendingRecoveryCode,
        clearPendingRecoveryCode,
        retryCloudRestore: runCloudRestore,
        authenticateCloud,
        resolveCloudConflict,
        syncCloudNow,
        pullCloudNow,
        listCloudSessions,
        renameCloudSession,
        revokeCloudSession,
        revokeOtherCloudSessions,
        changeCloudPassword,
        regenerateCloudRecoveryCode,
        deleteCloudAccount,
        signOutCloud,
      }}
    >
      {children}
    </PlatinumContext.Provider>
  );
}

export function usePlatinum() {
  const ctx = useContext(PlatinumContext);
  if (!ctx) {
    throw new Error('usePlatinum must be used within PlatinumProvider');
  }
  return ctx;
}
