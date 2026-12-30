'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  Award,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Lock,
  RefreshCw,
  Search,
  Settings,
  ShieldAlert,
  Trophy,
} from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import { getBuiltinAchievementsByGame } from '@/data/game-registry';
import {
  getTranslationsCacheVersion,
  isChallengeAchievement,
  preloadGameTranslations,
  resolveAchievementTranslation,
  subscribeGameTranslations,
} from '@/lib/ra-translations';
import {
  AchievementCategory,
  LiveRetroAchievementsResponse,
} from '@/lib/types';

interface RetroAchievementsViewProps {
  activeGameId: string;
  activeGameTitle: string;
  raUsername: string;
  raGameId: number;
  raLivePolling: boolean;
  onToggleLivePolling: () => void;
  onTriggerSync: () => void;
  isSyncing: boolean;
  liveData: LiveRetroAchievementsResponse | null;
  lastError: string | null;
  newlyUnlockedTitles: string[];
  manualAchievementIds: string[];
  onToggleManualAchievement: (id: string) => void;
  compactMode?: boolean;
  expertMode?: boolean;
  initialSearchQuery?: string;
  onNavigateToChapter: (chapterId: string) => void;
}

type AchFilter = 'todas' | 'desbloqueadas' | 'pendentes' | 'perdíveis';

const CATEGORIES: ('Todas' | AchievementCategory)[] = [
  'Todas',
  'Progressão',
  'Ginásios & Liga',
  'Pokédex & Captura',
  'Lendários & Pós-Game',
  'Perdíveis & Desafios',
];

export default function RetroAchievementsView({
  activeGameId,
  activeGameTitle,
  raUsername,
  raGameId,
  raLivePolling,
  onToggleLivePolling,
  onTriggerSync,
  isSyncing,
  liveData,
  lastError,
  newlyUnlockedTitles,
  manualAchievementIds,
  onToggleManualAchievement,
  compactMode = false,
  expertMode = false,
  initialSearchQuery = '',
  onNavigateToChapter,
}: RetroAchievementsViewProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const [statusFilter, setStatusFilter] = useState<AchFilter>('todas');
  const [categoryFilter, setCategoryFilter] = useState<
    'Todas' | AchievementCategory
  >('Todas');
  const [prevInitialQuery, setPrevInitialQuery] = useState(initialSearchQuery);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  if (initialSearchQuery !== prevInitialQuery) {
    setPrevInitialQuery(initialSearchQuery);
    setSearchQuery(initialSearchQuery);
  }
  const [langMode, setLangMode] = useState<'pt' | 'en'>('pt');
  const { isOpen, toggle, setAll } = useCollapsibleSections(
    !compactMode,
    `pokeplatina:ui-collapse:achievements:${activeGameId}`
  );

  const builtinAchievements = useMemo(
    () => getBuiltinAchievementsByGame(activeGameId, raGameId),
    [activeGameId, raGameId]
  );

  const translationsVersion = useSyncExternalStore(
    subscribeGameTranslations,
    getTranslationsCacheVersion,
    getTranslationsCacheVersion
  );

  useEffect(() => {
    if (raGameId > 0 || activeGameId) {
      void preloadGameTranslations(raGameId || activeGameId);
    }
  }, [raGameId, activeGameId]);

  const hasLiveAchievements =
    Boolean(liveData?.configured) &&
    liveData?.gameId === raGameId &&
    Array.isArray(liveData?.achievements) &&
    (liveData?.achievements?.length ?? 0) > 0;

  const isGameOnlyLive = Boolean(liveData?.gameOnly);

  const filteredLiveAchievements = useMemo(() => {
    void translationsVersion;
    if (!liveData?.achievements) return [];
    const q = searchQuery.trim().toLowerCase();
    return liveData.achievements.filter((ach) => {
      const unlocked = isGameOnlyLive
        ? manualAchievementIds.includes(`ra-${ach.id}`)
        : Boolean(ach.dateEarned || ach.dateEarnedHardcore);
      const isMissable = (ach.type ?? '').toLowerCase() === 'missable';
      if (statusFilter === 'desbloqueadas' && !unlocked) return false;
      if (statusFilter === 'pendentes' && unlocked) return false;
      if (statusFilter === 'perdíveis' && !isMissable) return false;
      if (!q) return true;
      const translated = resolveAchievementTranslation(
        ach.title,
        ach.description,
        raGameId,
        ach.id
      );
      return (
        ach.title.toLowerCase().includes(q) ||
        ach.description.toLowerCase().includes(q) ||
        Boolean(translated?.titlePt.toLowerCase().includes(q)) ||
        Boolean(translated?.descriptionPt.toLowerCase().includes(q))
      );
    });
  }, [
    liveData,
    isGameOnlyLive,
    manualAchievementIds,
    raGameId,
    statusFilter,
    searchQuery,
    translationsVersion,
  ]);

  const filteredBuiltin = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return builtinAchievements.filter((ach) => {
      const unlocked = manualAchievementIds.includes(ach.id);
      if (categoryFilter !== 'Todas' && ach.category !== categoryFilter) {
        return false;
      }
      if (statusFilter === 'desbloqueadas' && !unlocked) return false;
      if (statusFilter === 'pendentes' && unlocked) return false;
      if (statusFilter === 'perdíveis' && !ach.isMissable) return false;
      if (!q) return true;
      return (
        ach.title.toLowerCase().includes(q) ||
        ach.raTitleEn.toLowerCase().includes(q) ||
        ach.descriptionPt.toLowerCase().includes(q) ||
        ach.descriptionEn.toLowerCase().includes(q) ||
        ach.beginnerTip.toLowerCase().includes(q)
      );
    });
  }, [
    builtinAchievements,
    manualAchievementIds,
    categoryFilter,
    statusFilter,
    searchQuery,
  ]);

  const liveManualPoints = useMemo(() => {
    if (!isGameOnlyLive || !liveData?.achievements) return 0;
    return liveData.achievements
      .filter((ach) => manualAchievementIds.includes(`ra-${ach.id}`))
      .reduce((acc, ach) => acc + ach.points, 0);
  }, [isGameOnlyLive, liveData, manualAchievementIds]);

  const liveManualCount = useMemo(() => {
    if (!isGameOnlyLive || !liveData?.achievements) return 0;
    return liveData.achievements.filter((ach) =>
      manualAchievementIds.includes(`ra-${ach.id}`)
    ).length;
  }, [isGameOnlyLive, liveData, manualAchievementIds]);

  const liveAwardedCount = isGameOnlyLive
    ? liveManualCount
    : liveData?.numAwardedToUser ?? 0;
  const liveTotalCount = liveData?.numAchievements ?? 0;
  const liveAwardedPoints = isGameOnlyLive
    ? liveManualPoints
    : liveData?.earnedPoints ?? 0;
  const liveTotalPoints = liveData?.totalPoints ?? 0;
  const livePercent =
    liveTotalCount > 0 ? Math.round((liveAwardedCount / liveTotalCount) * 100) : 0;

  const clearAllFilters = () => {
    setSearchQuery('');
    setStatusFilter('todas');
    setCategoryFilter('Todas');
  };

  const statusFilterOptions = [
    { id: 'todas', label: 'Todas' },
    { id: 'desbloqueadas', label: 'Desbloqueadas' },
    { id: 'pendentes', label: 'Faltam' },
    { id: 'perdíveis', label: 'Perdíveis' },
  ] as const;

  return (
    <div
      className={`mx-auto max-w-[1360px] px-4 sm:px-6 ${
        compactMode ? 'py-4 space-y-3.5' : 'py-5 lg:py-7 space-y-5'
      }`}
    >
      {/* RetroAchievements Header & Sync Card (+ Unified Filters in Vibrante) */}
      <div
        className={`${tokens.surfaces.card} ${
          compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
        } ${isVibrant ? 'space-y-4' : ''}`}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span
                className={
                  isVibrant
                    ? 'rounded-full border-2 border-slate-900 bg-amber-300 px-3 py-0.5 font-bold text-slate-950'
                    : 'rounded-md border border-red-200/70 bg-red-50 px-2 py-0.5 font-semibold text-red-700'
                }
              >
                RetroAchievements
              </span>
              <span className="font-medium text-slate-700">
                {activeGameTitle}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-mono tabular-nums">ID #{raGameId}</span>
              {raUsername && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="font-medium text-slate-800">
                    Usuário: {raUsername}
                  </span>
                </>
              )}
            </div>
            <h1 className={`mt-2 ${tokens.typography.pageTitle}`}>
              Conquistas — {activeGameTitle}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {raUsername ? (
              <>
                <button
                  type="button"
                  onClick={onTriggerSync}
                  disabled={isSyncing}
                  className={
                    isVibrant
                      ? `inline-flex items-center gap-1.5 ${tokens.controls.buttonPrimary}`
                      : 'inline-flex items-center gap-1.5 rounded-full bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 shadow-xs select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
                  }
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>
                    {isSyncing ? 'Sincronizando...' : 'Sincronizar agora'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onToggleLivePolling}
                  aria-pressed={raLivePolling}
                  className={
                    isVibrant
                      ? `inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs font-bold shadow-[0_2px_0_0_#0F172A] transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          raLivePolling
                            ? 'border-emerald-700 bg-emerald-50 text-emerald-900 hover:bg-emerald-100/80'
                            : 'border-slate-900 bg-white text-slate-900 hover:bg-slate-50'
                        }`
                      : `rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          raLivePolling
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            : 'border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50'
                        }`
                  }
                >
                  {isVibrant && (
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {raLivePolling ? 'Tempo Real (30s)' : 'Ativar Tempo Real'}
                  </span>
                </button>
              </>
            ) : (
              <Link
                href="/settings"
                className={
                  isVibrant
                    ? `inline-flex items-center gap-1.5 ${tokens.controls.buttonPwa}`
                    : 'inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
                }
              >
                <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Conectar usuário RA</span>
              </Link>
            )}

            <a
              href={`https://retroachievements.org/game/${raGameId}`}
              target="_blank"
              rel="noopener noreferrer"
              className={
                isVibrant
                  ? `inline-flex items-center gap-1.5 ${tokens.controls.buttonOutline}`
                  : 'inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
              }
            >
              <span>Site oficial</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Newly Unlocked Banner */}
        {newlyUnlockedTitles.length > 0 && (
          <div
            className={`${isVibrant ? '' : 'mt-4 '}rounded-xl ${
              isVibrant ? 'border-2 border-emerald-700' : 'border border-emerald-200/80'
            } bg-emerald-50/80 p-3.5 sm:p-4 flex items-start gap-3`}
          >
            <Award
              className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="text-xs sm:text-sm text-emerald-950">
              <p className="font-semibold">
                Novas conquistas detectadas nesta sessão:
              </p>
              <p className="mt-0.5 text-emerald-900">
                {newlyUnlockedTitles.join(' · ')}
              </p>
            </div>
          </div>
        )}

        {/* Loading Live RA Set Notice */}
        {isSyncing && !hasLiveAchievements && (
          <div
            className={`${isVibrant ? '' : 'mt-4 '}rounded-xl ${
              isVibrant ? 'border-2 border-slate-900/20' : 'border border-slate-200/80'
            } bg-slate-50/70 p-3.5 flex items-center gap-3`}
          >
            <RefreshCw
              className="h-4 w-4 animate-spin text-red-600 shrink-0"
              aria-hidden="true"
            />
            <p className="text-xs text-slate-700">
              Carregando conquistas oficiais de {activeGameTitle} (#{raGameId})
              no RetroAchievements...
            </p>
          </div>
        )}

        {/* Missing Server Secret Notice */}
        {liveData && !liveData.configured && (
          <div
            className={`${isVibrant ? '' : 'mt-4 '}rounded-xl ${
              isVibrant ? 'border-2 border-amber-600/70' : 'border border-amber-200/80'
            } bg-amber-50/70 p-3.5 sm:p-4 flex items-start gap-3`}
          >
            <AlertTriangle
              className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs text-amber-950 leading-relaxed">
              Modo offline para{' '}
              <span className="font-semibold">
                {activeGameTitle} (#{raGameId})
              </span>
              : exibindo os {builtinAchievements.length} marcos principais
              adaptados. Configure{' '}
              <code className="font-mono font-semibold">
                RETROACHIEVEMENTS_API_KEY
              </code>{' '}
              nos Secrets do servidor para carregar o set completo ao vivo do
              RetroAchievements (#{raGameId}).
            </p>
          </div>
        )}

        {lastError && (
          <div
            className={`${isVibrant ? '' : 'mt-4 '}rounded-xl ${
              isVibrant ? 'border-2 border-red-700' : 'border border-red-200/80'
            } bg-red-50/70 p-3.5 text-xs sm:text-sm text-red-900`}
          >
            {lastError}
          </div>
        )}

        {hasLiveAchievements && liveData && (
          isVibrant ? (
            <div className={`${tokens.achievements.statsBox} p-3.5 space-y-2.5`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-bold text-slate-900 tabular-nums">
                    Estatísticas do Set: {liveAwardedCount}/{liveTotalCount}{' '}
                    conquistas ({livePercent}%)
                  </span>
                  <span className="font-mono font-bold text-blue-700 tabular-nums">
                    {liveAwardedPoints}/{liveTotalPoints} pts ·{' '}
                    {isGameOnlyLive ? 'Marcação local' : 'Hardcore'}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <span className="hidden sm:inline">
                    Set sincronizado ao vivo · {liveTotalCount} conquistas no total
                  </span>
                  <button
                    type="button"
                    onClick={() => toggle('ra-stats')}
                    aria-expanded={isOpen('ra-stats')}
                    className="inline-flex items-center gap-1 font-bold text-slate-800 hover:text-slate-950 transition-colors"
                  >
                    <span>Detalhes</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen('ra-stats') ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              <div
                className={`h-2.5 w-full rounded-full overflow-hidden ${tokens.achievements.progressTrack}`}
                role="progressbar"
                aria-valuenow={livePercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progresso de conquistas do set"
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${tokens.achievements.progressFill}`}
                  style={{ width: `${Math.min(100, Math.max(0, livePercent))}%` }}
                />
              </div>

              {isOpen('ra-stats') && (
                <div className="pt-1 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div className="rounded-xl border border-slate-200 bg-white p-3">
                    <p className="text-[11px] font-medium text-slate-500">
                      Conquistas RA
                    </p>
                    <p className="mt-0.5 font-mono tabular-nums text-sm sm:text-base font-bold text-slate-900">
                      {liveAwardedCount} / {liveTotalCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3">
                    <p className="text-[11px] font-medium text-slate-500">
                      {isGameOnlyLive ? 'Modo' : 'Hardcore'}
                    </p>
                    <p className="mt-0.5 font-mono tabular-nums text-sm sm:text-base font-bold text-slate-900">
                      {isGameOnlyLive
                        ? 'Marcação local'
                        : `${liveData.numAwardedToUserHardcore ?? 0} (${
                            liveData.userCompletionHardcore
                          })`}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3">
                    <p className="text-[11px] font-medium text-slate-500">
                      Pontos
                    </p>
                    <p className="mt-0.5 font-mono tabular-nums text-sm sm:text-base font-bold text-slate-900">
                      {liveAwardedPoints} / {liveTotalPoints}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3">
                    <p className="text-[11px] font-medium text-slate-500">
                      Atualizado
                    </p>
                    <p className="mt-0.5 font-mono tabular-nums text-xs sm:text-sm font-semibold text-slate-900">
                      {liveData.fetchedAt
                        ? new Date(liveData.fetchedAt).toLocaleTimeString('pt-BR')
                        : 'Agora'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-4 border-t border-slate-100 pt-3.5">
              <button
                type="button"
                onClick={() => toggle('ra-stats')}
                aria-expanded={isOpen('ra-stats')}
                className="w-full flex items-center justify-between gap-3 text-left text-xs text-slate-600 hover:text-slate-900 transition-colors"
              >
                <span className="font-semibold text-slate-700 tabular-nums">
                  Estatísticas do Set ({liveAwardedCount}/{liveTotalCount}{' '}
                  conquistas · {liveAwardedPoints}/{liveTotalPoints} pts)
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen('ra-stats') ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen('ra-stats') && (
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div
                    className={`${tokens.achievements.statsBox} ${
                      compactMode ? 'p-3' : 'p-3.5'
                    }`}
                  >
                    <p className="text-xs text-slate-500">Conquistas RA</p>
                    <p className="mt-0.5 font-mono tabular-nums text-base sm:text-lg font-semibold text-slate-900">
                      {liveAwardedCount} / {liveTotalCount}
                    </p>
                  </div>
                  <div
                    className={`${tokens.achievements.statsBox} ${
                      compactMode ? 'p-3' : 'p-3.5'
                    }`}
                  >
                    <p className="text-xs text-slate-500">
                      {isGameOnlyLive ? 'Modo' : 'Hardcore'}
                    </p>
                    <p className="mt-0.5 font-mono tabular-nums text-base sm:text-lg font-semibold text-slate-900">
                      {isGameOnlyLive
                        ? 'Marcação local'
                        : `${liveData.numAwardedToUserHardcore ?? 0} (${
                            liveData.userCompletionHardcore
                          })`}
                    </p>
                  </div>
                  <div
                    className={`${tokens.achievements.statsBox} ${
                      compactMode ? 'p-3' : 'p-3.5'
                    }`}
                  >
                    <p className="text-xs text-slate-500">Pontos</p>
                    <p className="mt-0.5 font-mono tabular-nums text-base sm:text-lg font-semibold text-slate-900">
                      {liveAwardedPoints} / {liveTotalPoints}
                    </p>
                  </div>
                  <div
                    className={`${tokens.achievements.statsBox} ${
                      compactMode ? 'p-3' : 'p-3.5'
                    }`}
                  >
                    <p className="text-xs text-slate-500">Atualizado</p>
                    <p className="mt-0.5 font-mono tabular-nums text-xs sm:text-sm font-medium text-slate-900">
                      {liveData.fetchedAt
                        ? new Date(liveData.fetchedAt).toLocaleTimeString('pt-BR')
                        : 'Agora'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )
        )}

        {/* Vibrant Integrated Search & Filter Controls */}
        {isVibrant && (
          <div className="border-t border-slate-200/80 pt-4 space-y-3">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center flex-1">
                <div className="relative w-full sm:flex-1 sm:max-w-md">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filtrar conquista (PT-BR ou inglês)..."
                    aria-label="Filtrar conquistas"
                    className="w-full rounded-full border-2 border-slate-900 bg-white py-2 pl-4 pr-11 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-colors"
                  />
                  <span
                    className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-red-700 text-white"
                    aria-hidden="true"
                  >
                    <Search className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Idioma das conquistas"
                  className={`${tokens.controls.segmentedTrack} self-start sm:self-auto shrink-0 text-xs`}
                >
                  <button
                    type="button"
                    onClick={() => setLangMode('pt')}
                    className={`rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                      langMode === 'pt'
                        ? 'bg-slate-900 text-white'
                        : tokens.controls.segmentedInactive
                    }`}
                  >
                    PT-BR
                  </button>
                  <button
                    type="button"
                    onClick={() => setLangMode('en')}
                    className={`rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                      langMode === 'en'
                        ? 'bg-slate-900 text-white'
                        : tokens.controls.segmentedInactive
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <div
                role="group"
                aria-label="Filtrar por estado"
                className="flex flex-wrap items-center gap-1.5 shrink-0"
              >
                {statusFilterOptions.map((f) => {
                  const active = statusFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setStatusFilter(f.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        active
                          ? 'border-2 border-slate-900 bg-red-700 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                          : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {!hasLiveAchievements && (
              <div
                role="group"
                aria-label="Filtrar por categoria"
                className="flex flex-wrap items-center gap-1.5 pt-0.5"
              >
                {CATEGORIES.map((cat) => {
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`rounded-full px-3.5 py-1.5 text-xs transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        active
                          ? 'border-2 border-slate-900 bg-blue-600 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                          : 'border border-slate-300 bg-slate-50 font-semibold text-slate-700 hover:border-slate-900 hover:bg-white'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Minimalist Separate Search & Filter Card */}
      {!isVibrant && (
        <div
          className={`rounded-2xl border border-slate-200/90 bg-white space-y-3.5 ${
            compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
          }`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar conquista (PT-BR ou inglês)..."
                aria-label="Filtrar conquistas"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:ring-2 focus:ring-red-600/10 focus:outline-none transition-colors"
              />
            </div>

            <div
              role="group"
              aria-label="Idioma das conquistas"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-slate-50/90 p-1 self-start sm:self-auto shrink-0 text-xs"
            >
              <button
                type="button"
                onClick={() => setLangMode('pt')}
                className={`rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  langMode === 'pt'
                    ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                PT-BR
              </button>
              <button
                type="button"
                onClick={() => setLangMode('en')}
                className={`rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  langMode === 'en'
                    ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {!hasLiveAchievements ? (
              <div
                role="group"
                aria-label="Filtrar por categoria"
                className="flex flex-wrap items-center gap-1.5"
              >
                {CATEGORIES.map((cat) => {
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        active
                          ? 'border-slate-900 bg-slate-900 font-semibold text-white'
                          : 'border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="text-xs text-slate-500">
                Set sincronizado ao vivo · {filteredLiveAchievements.length}{' '}
                {filteredLiveAchievements.length === 1
                  ? 'conquista exibida'
                  : 'conquistas exibidas'}
              </span>
            )}

            <div
              role="group"
              aria-label="Filtrar por estado"
              className="flex flex-wrap items-center gap-1.5"
            >
              {statusFilterOptions.map((f) => {
                const active = statusFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStatusFilter(f.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                      active
                        ? 'border border-red-200 bg-red-50 font-semibold text-red-700'
                        : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* LIVE or Built-in Achievements List */}
      {hasLiveAchievements ? (
        isVibrant ? (
          <section className="space-y-4">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between pt-1">
              <div className="flex items-center gap-2.5">
                <span className={tokens.badges.iconWrapAmber}>
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="flex flex-wrap items-baseline gap-2">
                  <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 tabular-nums">
                    Set Oficial RetroAchievements (
                    {filteredLiveAchievements.length})
                  </h2>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 pl-0.5 sm:pl-0">
                <button
                  type="button"
                  onClick={() =>
                    setAll(
                      filteredLiveAchievements.map((a) => `live-${a.id}`),
                      true
                    )
                  }
                  className="font-bold text-slate-800 hover:text-slate-950 transition-colors"
                >
                  Expandir detalhes
                </button>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setAll(
                      filteredLiveAchievements.map((a) => `live-${a.id}`),
                      false
                    )
                  }
                  className="font-medium text-slate-600 hover:text-slate-950 transition-colors"
                >
                  Minimizar
                </button>
                {liveData?.gameTitle && (
                  <span className="hidden sm:inline font-mono text-slate-500">
                    · {liveData.gameTitle}
                  </span>
                )}
              </div>
            </div>

            {filteredLiveAchievements.length === 0 ? (
              <div className={`${tokens.surfaces.card} p-8 text-center space-y-3`}>
                <p className="text-sm font-semibold text-slate-800">
                  Nenhuma conquista encontrada para os filtros aplicados.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className={tokens.controls.buttonPwa}
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredLiveAchievements.map((ach) => {
                  const manualKey = `ra-${ach.id}`;
                  const isHardcore =
                    !isGameOnlyLive && Boolean(ach.dateEarnedHardcore);
                  const isEarned = isGameOnlyLive
                    ? manualAchievementIds.includes(manualKey)
                    : Boolean(ach.dateEarned || ach.dateEarnedHardcore);
                  const isMissable =
                    (ach.type ?? '').toLowerCase() === 'missable';
                  const isChallenge = isChallengeAchievement(
                    ach.title,
                    ach.description,
                    raGameId
                  );
                  const translated = resolveAchievementTranslation(
                    ach.title,
                    ach.description,
                    raGameId,
                    ach.id
                  );

                  const displayTitle =
                    langMode === 'pt' && translated
                      ? translated.titlePt
                      : ach.title;
                  const displayDesc =
                    langMode === 'pt' && translated
                      ? translated.descriptionPt
                      : ach.description;

                  const rowId = `live-${ach.id}`;
                  const detailsOpen = isOpen(rowId);

                  return (
                    <div
                      key={ach.id}
                      className={`${
                        compactMode ? 'p-4' : 'p-4 sm:p-5'
                      } flex items-start gap-3.5 ${
                        isEarned
                          ? tokens.achievements.cardEarned
                          : tokens.achievements.cardPending
                      }`}
                    >
                      <div
                        className={`relative shrink-0 overflow-hidden flex items-center justify-center ${
                          tokens.achievements.badgeFrame
                        } ${compactMode ? 'h-11 w-11' : 'h-12 w-12'}`}
                      >
                        <Image
                          src={ach.badgeUrl}
                          alt={`Insígnia da conquista ${displayTitle}`}
                          width={48}
                          height={48}
                          unoptimized
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={
                            compactMode
                              ? 'h-11 w-11 object-cover'
                              : 'h-12 w-12 object-cover'
                          }
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
                          <button
                            type="button"
                            onClick={() => toggle(rowId)}
                            aria-expanded={detailsOpen}
                            className="text-left min-w-0 flex-1 group inline-flex items-start gap-1.5"
                          >
                            <span className="font-display text-[15px] font-bold leading-snug text-slate-900 group-hover:text-red-700 transition-colors">
                              {displayTitle}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 mt-0.5 shrink-0 text-slate-400 transition-transform duration-200 ${
                                detailsOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          {isGameOnlyLive ? (
                            <button
                              type="button"
                              onClick={() => onToggleManualAchievement(manualKey)}
                              className={`inline-flex items-center gap-1 rounded-full border-2 px-3 py-0.5 text-[11px] font-bold transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                isEarned
                                  ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                                  : 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800'
                              }`}
                            >
                              {isEarned && (
                                <Check className="h-3 w-3" aria-hidden="true" />
                              )}
                              <span>{isEarned ? 'Desbloqueada' : 'Marcar'}</span>
                            </button>
                          ) : (
                            <span
                              className={`inline-flex items-center gap-1 shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${
                                isEarned
                                  ? 'bg-emerald-700 text-white'
                                  : 'border border-slate-300 bg-slate-100 text-slate-600'
                              }`}
                            >
                              {isEarned ? (
                                <Check className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <Lock className="h-3 w-3" aria-hidden="true" />
                              )}
                              <span>{isEarned ? 'Concluída' : 'Pendente'}</span>
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md border border-slate-300 bg-slate-100 px-2 py-0.5 font-mono tabular-nums text-[11px] font-bold text-slate-800">
                            {ach.points} pts
                          </span>
                          {isChallenge && (
                            <span className="rounded-md border border-blue-700 bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white">
                              Desafio
                            </span>
                          )}
                          {isMissable && (
                            <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/80 bg-amber-300/90 px-2 py-0.5 text-[11px] font-bold text-slate-950">
                              <ShieldAlert
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              <span>Perdível</span>
                            </span>
                          )}
                          {!isGameOnlyLive && isEarned && (
                            <span
                              suppressHydrationWarning
                              className="font-mono text-xs font-semibold text-emerald-700"
                            >
                              {isHardcore ? 'Hardcore' : 'Softcore'} ·{' '}
                              {new Date(
                                ach.dateEarnedHardcore || ach.dateEarned || ''
                              ).toLocaleDateString('pt-BR')}
                            </span>
                          )}
                        </div>

                        {detailsOpen && (
                          <div className="mt-2">
                            <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                              {displayDesc}
                            </p>
                            {langMode === 'pt' &&
                              translated &&
                              translated.titlePt !== ach.title && (
                                <p className="mt-1 font-mono text-[11px] text-slate-500">
                                  Original RA: {ach.title}
                                </p>
                              )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden">
            <div
              className={`border-b border-slate-100 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between ${
                compactMode ? 'px-4 py-3' : 'px-4 py-3.5 sm:px-6 sm:py-4'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="flex flex-wrap items-baseline gap-2">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Set Oficial RetroAchievements (
                    {filteredLiveAchievements.length})
                  </h2>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() =>
                    setAll(
                      filteredLiveAchievements.map((a) => `live-${a.id}`),
                      true
                    )
                  }
                  className="font-semibold text-slate-700 hover:text-slate-900 transition-colors"
                >
                  Expandir detalhes
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setAll(
                      filteredLiveAchievements.map((a) => `live-${a.id}`),
                      false
                    )
                  }
                  className="font-medium text-slate-500 hover:text-slate-900 transition-colors"
                >
                  Minimizar
                </button>
                {liveData?.gameTitle && (
                  <span className="hidden sm:inline font-mono text-slate-400">
                    · {liveData.gameTitle}
                  </span>
                )}
              </div>
            </div>

            {filteredLiveAchievements.length === 0 ? (
              <div className="p-8 text-center space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Nenhuma conquista encontrada para os filtros aplicados.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredLiveAchievements.map((ach) => {
                  const manualKey = `ra-${ach.id}`;
                  const isHardcore =
                    !isGameOnlyLive && Boolean(ach.dateEarnedHardcore);
                  const isEarned = isGameOnlyLive
                    ? manualAchievementIds.includes(manualKey)
                    : Boolean(ach.dateEarned || ach.dateEarnedHardcore);
                  const isMissable =
                    (ach.type ?? '').toLowerCase() === 'missable';
                  const isChallenge = isChallengeAchievement(
                    ach.title,
                    ach.description,
                    raGameId
                  );
                  const translated = resolveAchievementTranslation(
                    ach.title,
                    ach.description,
                    raGameId,
                    ach.id
                  );

                  const displayTitle =
                    langMode === 'pt' && translated
                      ? translated.titlePt
                      : ach.title;
                  const displayDesc =
                    langMode === 'pt' && translated
                      ? translated.descriptionPt
                      : ach.description;

                  const rowId = `live-${ach.id}`;
                  const detailsOpen = isOpen(rowId);

                  return (
                    <div
                      key={ach.id}
                      className={`flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4 transition-colors ${
                        compactMode ? 'px-4 py-3' : 'px-4 py-3.5 sm:px-6 sm:py-4'
                      } ${
                        isEarned
                          ? tokens.achievements.cardEarned
                          : tokens.achievements.cardPending
                      }`}
                    >
                      <div className="flex items-start gap-3 sm:gap-4 min-w-0 flex-1">
                        <div
                          className={`relative shrink-0 overflow-hidden flex items-center justify-center ${
                            tokens.achievements.badgeFrame
                          } ${compactMode ? 'h-9 w-9' : 'h-11 w-11'}`}
                        >
                          <Image
                            src={ach.badgeUrl}
                            alt={`Insígnia da conquista ${displayTitle}`}
                            width={44}
                            height={44}
                            unoptimized
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className={
                              compactMode
                                ? 'h-9 w-9 object-cover'
                                : 'h-11 w-11 object-cover'
                            }
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={() => toggle(rowId)}
                            aria-expanded={detailsOpen}
                            className="w-full text-left flex items-center justify-between gap-2 group"
                          >
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
                              <span className="text-sm font-semibold text-slate-900 group-hover:text-red-700 transition-colors">
                                {displayTitle}
                              </span>
                              <span className="font-mono tabular-nums text-xs text-slate-500">
                                {ach.points} pts
                              </span>
                              {isChallenge && (
                                <span className="rounded-md border border-indigo-200/80 bg-indigo-50 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                                  Desafio
                                </span>
                              )}
                              {isMissable && (
                                <span className="inline-flex items-center gap-1 rounded-md border border-amber-200/80 bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">
                                  <ShieldAlert
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                  <span>Perdível</span>
                                </span>
                              )}
                            </div>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                                detailsOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          {detailsOpen && (
                            <div className="mt-1">
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                {displayDesc}
                              </p>
                              {langMode === 'pt' &&
                                translated &&
                                translated.titlePt !== ach.title && (
                                  <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                                    Original RA: {ach.title}
                                  </p>
                                )}
                              {!isGameOnlyLive && isEarned && (
                                <p
                                  suppressHydrationWarning
                                  className="mt-1 font-mono text-xs text-emerald-700"
                                >
                                  {isHardcore ? 'Hardcore' : 'Softcore'} ·{' '}
                                  {new Date(
                                    ach.dateEarnedHardcore || ach.dateEarned || ''
                                  ).toLocaleString('pt-BR')}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="self-end sm:self-start shrink-0">
                        {isGameOnlyLive ? (
                          <button
                            type="button"
                            onClick={() => onToggleManualAchievement(manualKey)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                              isEarned
                                ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                : 'bg-slate-900 text-white hover:bg-slate-800'
                            }`}
                          >
                            {isEarned && (
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{isEarned ? 'Desbloqueada' : 'Marcar'}</span>
                          </button>
                        ) : (
                          <span
                            className={`inline-flex items-center gap-1 shrink-0 rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${
                              isEarned
                                ? 'border-emerald-200/80 bg-emerald-50 text-emerald-700'
                                : 'border-slate-200/80 bg-slate-50 text-slate-500'
                            }`}
                          >
                            {isEarned && (
                              <Check className="h-3 w-3" aria-hidden="true" />
                            )}
                            <span>{isEarned ? 'Concluída' : 'Pendente'}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )
      ) : isVibrant ? (
        <section className="space-y-4">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between pt-1">
            <div className="flex items-center gap-2.5">
              <span className={tokens.badges.iconWrapAmber}>
                <Trophy className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 tabular-nums">
                Marcos da Platina ({filteredBuiltin.length})
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-slate-600">
              <button
                type="button"
                onClick={() =>
                  setAll(
                    filteredBuiltin.map((a) => `builtin-${a.id}`),
                    true
                  )
                }
                className="font-bold text-slate-800 hover:text-slate-950 transition-colors"
              >
                Expandir detalhes
              </button>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <button
                type="button"
                onClick={() =>
                  setAll(
                    filteredBuiltin.map((a) => `builtin-${a.id}`),
                    false
                  )
                }
                className="font-medium text-slate-600 hover:text-slate-950 transition-colors"
              >
                Minimizar
              </button>
            </div>
          </div>

          {filteredBuiltin.length === 0 ? (
            <div className={`${tokens.surfaces.card} p-8 text-center space-y-3`}>
              <p className="text-sm font-semibold text-slate-800">
                Nenhuma conquista encontrada com os filtros atuais.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className={tokens.controls.buttonPwa}
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredBuiltin.map((ach) => {
                const unlocked = manualAchievementIds.includes(ach.id);
                const displayTitle =
                  langMode === 'pt' ? ach.title : ach.raTitleEn;
                const displayDesc =
                  langMode === 'pt' ? ach.descriptionPt : ach.descriptionEn;
                const resolvedBadgeUrl = ach.badgeUrl
                  ? unlocked
                    ? ach.badgeUrl.replace('_lock.png', '.png')
                    : ach.badgeUrl
                  : null;

                const rowId = `builtin-${ach.id}`;
                const detailsOpen = isOpen(rowId);

                return (
                  <div
                    key={ach.id}
                    className={`${
                      compactMode ? 'p-4' : 'p-4 sm:p-5'
                    } flex flex-col justify-between gap-3 ${
                      unlocked
                        ? tokens.achievements.cardEarned
                        : tokens.achievements.cardPending
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      {resolvedBadgeUrl && (
                        <div
                          className={`relative shrink-0 overflow-hidden flex items-center justify-center ${
                            tokens.achievements.badgeFrame
                          } ${compactMode ? 'h-11 w-11' : 'h-12 w-12'}`}
                        >
                          <Image
                            src={resolvedBadgeUrl}
                            alt={`Insígnia da conquista ${displayTitle}`}
                            width={48}
                            height={48}
                            unoptimized
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className={
                              compactMode
                                ? 'h-11 w-11 object-cover'
                                : 'h-12 w-12 object-cover'
                            }
                          />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
                          <button
                            type="button"
                            onClick={() => toggle(rowId)}
                            aria-expanded={detailsOpen}
                            className="text-left min-w-0 flex-1 group inline-flex items-start gap-1.5"
                          >
                            <span className="font-display text-[15px] font-bold leading-snug text-slate-900 group-hover:text-red-700 transition-colors">
                              <span className="font-mono tabular-nums text-xs text-slate-400 mr-1.5">
                                #{String(ach.raOrder).padStart(2, '0')}
                              </span>
                              {displayTitle}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 mt-0.5 shrink-0 text-slate-400 transition-transform duration-200 ${
                                detailsOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          <span
                            className={`inline-flex items-center gap-1 shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${
                              unlocked
                                ? 'bg-emerald-700 text-white'
                                : 'border border-slate-300 bg-slate-100 text-slate-600'
                            }`}
                          >
                            {unlocked ? (
                              <Check className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <Lock className="h-3 w-3" aria-hidden="true" />
                            )}
                            <span>{unlocked ? 'Concluída' : 'Pendente'}</span>
                          </span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md border border-slate-300 bg-slate-100 px-2 py-0.5 font-mono tabular-nums text-[11px] font-bold text-slate-800">
                            {ach.points} pts
                          </span>
                          <span className="text-xs font-medium text-slate-600">
                            {ach.category}
                          </span>
                          {ach.isChallenge && (
                            <span className="rounded-md border border-blue-700 bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white">
                              Desafio Set Mode
                            </span>
                          )}
                          {ach.isMissable && (
                            <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/80 bg-amber-300/90 px-2 py-0.5 text-[11px] font-bold text-slate-950">
                              <ShieldAlert
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              <span>Perdível</span>
                            </span>
                          )}
                        </div>

                        {detailsOpen && (
                          <div className="mt-2">
                            <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                              {displayDesc}
                            </p>
                            {(langMode === 'pt' || !expertMode) && (
                              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                                {langMode === 'pt' && (
                                  <span className="font-mono text-slate-500 mr-2">
                                    RA: &quot;{ach.raTitleEn}&quot;
                                    {!expertMode ? ' ·' : ''}
                                  </span>
                                )}
                                {!expertMode && `Dica: ${ach.beginnerTip}`}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200/70">
                      <button
                        type="button"
                        onClick={() => onNavigateToChapter(ach.chapterId)}
                        className="rounded-full border-2 border-slate-900 bg-white px-3.5 py-1 text-xs font-bold text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                      >
                        Ver capítulo
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleManualAchievement(ach.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          unlocked
                            ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                            : 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {unlocked && (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{unlocked ? 'Desbloqueada' : 'Marcar'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden">
          <div
            className={`border-b border-slate-100 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between ${
              compactMode ? 'px-4 py-3' : 'px-4 py-3.5 sm:px-6 sm:py-4'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                <Trophy className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="font-display text-base font-bold text-slate-900 tabular-nums">
                Marcos da Platina ({filteredBuiltin.length})
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-slate-500">
              <button
                type="button"
                onClick={() =>
                  setAll(
                    filteredBuiltin.map((a) => `builtin-${a.id}`),
                    true
                  )
                }
                className="font-semibold text-slate-700 hover:text-slate-900 transition-colors"
              >
                Expandir detalhes
              </button>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <button
                type="button"
                onClick={() =>
                  setAll(
                    filteredBuiltin.map((a) => `builtin-${a.id}`),
                    false
                  )
                }
                className="font-medium text-slate-500 hover:text-slate-900 transition-colors"
              >
                Minimizar
              </button>
            </div>
          </div>

          {filteredBuiltin.length === 0 ? (
            <div className="p-8 text-center space-y-3">
              <p className="text-sm font-medium text-slate-700">
                Nenhuma conquista encontrada com os filtros atuais.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredBuiltin.map((ach) => {
                const unlocked = manualAchievementIds.includes(ach.id);
                const displayTitle =
                  langMode === 'pt' ? ach.title : ach.raTitleEn;
                const displayDesc =
                  langMode === 'pt' ? ach.descriptionPt : ach.descriptionEn;
                const resolvedBadgeUrl = ach.badgeUrl
                  ? unlocked
                    ? ach.badgeUrl.replace('_lock.png', '.png')
                    : ach.badgeUrl
                  : null;

                const rowId = `builtin-${ach.id}`;
                const detailsOpen = isOpen(rowId);

                return (
                  <div
                    key={ach.id}
                    className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between transition-colors ${
                      compactMode ? 'px-4 py-3' : 'px-5 py-4 sm:px-6'
                    } ${
                      unlocked
                        ? tokens.achievements.cardEarned
                        : tokens.achievements.cardPending
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                      {resolvedBadgeUrl && (
                        <div
                          className={`relative shrink-0 overflow-hidden flex items-center justify-center ${
                            tokens.achievements.badgeFrame
                          } ${compactMode ? 'h-9 w-9' : 'h-11 w-11'}`}
                        >
                          <Image
                            src={resolvedBadgeUrl}
                            alt={`Insígnia da conquista ${displayTitle}`}
                            width={44}
                            height={44}
                            unoptimized
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className={
                              compactMode
                                ? 'h-9 w-9 object-cover'
                                : 'h-11 w-11 object-cover'
                            }
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => toggle(rowId)}
                          aria-expanded={detailsOpen}
                          className="w-full text-left flex items-center justify-between gap-2 group"
                        >
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
                            <span className="font-mono tabular-nums text-xs text-slate-400">
                              #{String(ach.raOrder).padStart(2, '0')}
                            </span>
                            <span className="text-sm font-semibold text-slate-900 group-hover:text-red-700 transition-colors">
                              {displayTitle}
                            </span>
                            <span className="text-xs text-slate-500">
                              · {ach.category} ·{' '}
                              <span className="font-mono tabular-nums">
                                {ach.points} pts
                              </span>
                            </span>
                            {ach.isChallenge && (
                              <span className="rounded-md border border-indigo-200/80 bg-indigo-50 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                                Desafio Set Mode
                              </span>
                            )}
                            {ach.isMissable && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-amber-200/80 bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">
                                <ShieldAlert
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                                <span>Perdível</span>
                              </span>
                            )}
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                              detailsOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {detailsOpen && (
                          <div className="mt-1">
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {displayDesc}
                            </p>
                            {(langMode === 'pt' || !expertMode) && (
                              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                                {langMode === 'pt' && (
                                  <span className="font-mono text-slate-400 mr-2">
                                    RA: &quot;{ach.raTitleEn}&quot;
                                    {!expertMode ? ' ·' : ''}
                                  </span>
                                )}
                                {!expertMode && `Dica: ${ach.beginnerTip}`}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 self-end sm:self-auto shrink-0">
                      <button
                        type="button"
                        onClick={() => onNavigateToChapter(ach.chapterId)}
                        className="rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                      >
                        Ver capítulo
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleManualAchievement(ach.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          unlocked
                            ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {unlocked && (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{unlocked ? 'Desbloqueada' : 'Marcar'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
