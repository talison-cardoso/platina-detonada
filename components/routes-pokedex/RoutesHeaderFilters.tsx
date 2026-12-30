'use client';

import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import {
  GameSearchResults,
  RoutePokedexSearchResult,
  SEARCH_MIN_LENGTH,
} from '@/lib/game-search';
import { PokemonType, TYPE_LABEL_PT } from '@/lib/pokemon-types';
import GameSearchDropdown from './GameSearchDropdown';
import {
  PokedexEraFilter,
  PokedexStats,
  PokedexStatusFilter,
  StatusFilter,
  ViewTab,
} from './types';

interface RoutesHeaderFiltersProps {
  tokens: ReturnType<typeof useAppTheme>['tokens'];
  isVibrant: boolean;
  compactMode: boolean;
  headerTitle: string;
  headerSubtitle: string;
  viewTabs: { id: ViewTab; label: string }[];
  viewTab: ViewTab;
  handleSelectTab: (nextTab: ViewTab) => void;
  diffCategories: string[];
  effectiveDiffCategory: string;
  versionDiffCount: number;
  setDiffCategoryFilter: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  regions: string[];
  effectiveRegionFilter: string;
  setRegionFilter: (region: string) => void;
  statusFilter: StatusFilter;
  setStatusFilter: (status: StatusFilter) => void;
  pokedexStats: PokedexStats;
  dexProgressPct: number;
  dexSearch: string;
  setDexSearch: (q: string) => void;
  effectiveDexTypeFilter: PokemonType | 'todos';
  setDexTypeFilter: (t: PokemonType | 'todos') => void;
  availableTypes: PokemonType[];
  eraOptions: { id: PokedexEraFilter; label: string }[];
  effectiveDexEraFilter: PokedexEraFilter;
  setDexEraFilter: (era: PokedexEraFilter) => void;
  dexStatusFilter: PokedexStatusFilter;
  setDexStatusFilter: (st: PokedexStatusFilter) => void;
  isObjectivesGame: boolean;
  onActivateSearchIndex: () => void;
  activeSearchQuery: string;
  searchResults: GameSearchResults | null;
  onSelectChapterResult: (chapterId: string) => void;
  onSelectAchievementResult: (title: string) => void;
  onSelectRoutePokedexResult: (item: RoutePokedexSearchResult) => void;
}

export default function RoutesHeaderFilters({
  tokens,
  isVibrant,
  compactMode,
  headerTitle,
  headerSubtitle,
  viewTabs,
  viewTab,
  handleSelectTab,
  diffCategories,
  effectiveDiffCategory,
  versionDiffCount,
  setDiffCategoryFilter,
  searchQuery,
  setSearchQuery,
  regions,
  effectiveRegionFilter,
  setRegionFilter,
  statusFilter,
  setStatusFilter,
  pokedexStats,
  dexProgressPct,
  dexSearch,
  setDexSearch,
  effectiveDexTypeFilter,
  setDexTypeFilter,
  availableTypes,
  eraOptions,
  effectiveDexEraFilter,
  setDexEraFilter,
  dexStatusFilter,
  setDexStatusFilter,
  isObjectivesGame,
  onActivateSearchIndex,
  activeSearchQuery,
  searchResults,
  onSelectChapterResult,
  onSelectAchievementResult,
  onSelectRoutePokedexResult,
}: RoutesHeaderFiltersProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isDropdownOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isDropdownOpen]);

  const showDropdown =
    isDropdownOpen &&
    activeSearchQuery.trim().length >= SEARCH_MIN_LENGTH &&
    searchResults !== null;

  const handleSearchFocus = () => {
    onActivateSearchIndex();
    setIsDropdownOpen(true);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsDropdownOpen(false);
    }
  };

  const renderDropdown = () =>
    showDropdown ? (
      <GameSearchDropdown
        isVibrant={isVibrant}
        isObjectivesGame={isObjectivesGame}
        query={activeSearchQuery.trim()}
        results={searchResults}
        onSelectChapter={(chapterId) => {
          setIsDropdownOpen(false);
          onSelectChapterResult(chapterId);
        }}
        onSelectAchievement={(title) => {
          setIsDropdownOpen(false);
          onSelectAchievementResult(title);
        }}
        onSelectRoutePokedex={(item) => {
          setIsDropdownOpen(false);
          onSelectRoutePokedexResult(item);
        }}
      />
    ) : null;

  return (
    <div
      className={`${tokens.surfaces.card} space-y-4 ${
        compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex flex-col gap-3.5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <h1 className={tokens.typography.pageTitle}>{headerTitle}</h1>
          <p className={tokens.typography.pageSubtitle}>{headerSubtitle}</p>
        </div>

        <div
          role="tablist"
          aria-label="Alternar entre Rotas, Pokédex e Comparativo"
          className={
            isVibrant
              ? 'grid grid-cols-3 sm:inline-flex items-center gap-1 w-full sm:w-auto rounded-full border-2 border-slate-900 bg-slate-100 p-1 self-start'
              : 'grid grid-cols-3 sm:inline-flex items-center gap-1 w-full sm:w-auto rounded-full border border-slate-200/90 bg-slate-50/90 p-1 self-start'
          }
        >
          {viewTabs.map((tab) => {
            const active = viewTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTab(tab.id)}
                className={
                  isVibrant
                    ? `rounded-full border border-transparent px-2.5 py-1.5 sm:px-4 text-xs font-bold text-center transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        active
                          ? tokens.controls.segmentedActive
                          : tokens.controls.segmentedInactive
                      }`
                    : `rounded-full border px-2.5 py-1.5 sm:px-4 text-xs font-semibold text-center transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                          : 'border-transparent text-slate-600 hover:text-slate-900'
                      }`
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {viewTab === 'diferencas' && (
        <div
          role="group"
          aria-label="Filtrar diferenças por categoria"
          className="flex flex-wrap items-center gap-1.5 pt-0.5"
        >
          {diffCategories.map((cat) => {
            const active = effectiveDiffCategory === cat;
            const label =
              cat === 'Todas' ? `Todas (${versionDiffCount})` : cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setDiffCategoryFilter(cat)}
                className={`rounded-full px-3 py-1 text-xs transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  isVibrant
                    ? active
                      ? 'border-2 border-slate-900 bg-red-700 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                      : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                    : active
                    ? 'border border-red-200 bg-red-50 font-semibold text-red-700'
                    : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      {viewTab === 'rotas' &&
        (isVibrant ? (
          <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between">
            <div
              ref={searchContainerRef}
              className="relative w-full xl:w-72 2xl:w-80 shrink-0"
            >
              <input
                type="search"
                value={searchQuery}
                onFocus={handleSearchFocus}
                onKeyDown={handleSearchKeyDown}
                onChange={(e) => {
                  onActivateSearchIndex();
                  setIsDropdownOpen(true);
                  setSearchQuery(e.target.value);
                }}
                placeholder="Buscar Pokémon, rota, cap. ou TM..."
                aria-label="Buscar Pokémon, rota, capítulo, TM ou conquista"
                className="w-full rounded-full border-2 border-slate-900 bg-white py-1.5 pl-4 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-colors"
              />
              <span
                className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-red-700 text-white"
                aria-hidden="true"
              >
                <Search className="h-3.5 w-3.5" />
              </span>
              {renderDropdown()}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <div
                role="group"
                aria-label="Filtrar por região"
                className="flex flex-wrap items-center gap-1.5"
              >
                {regions.map((region) => {
                  const active = effectiveRegionFilter === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setRegionFilter(region)}
                      className={`rounded-full px-3 py-1.5 text-xs transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        active
                          ? 'border-2 border-slate-900 bg-slate-900 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                          : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                      }`}
                    >
                      {region}
                    </button>
                  );
                })}
              </div>

              <span
                aria-hidden="true"
                className="hidden sm:block h-5 w-px bg-slate-200 mx-0.5"
              />

              <div
                role="group"
                aria-label="Filtrar por status de captura"
                className="flex flex-wrap items-center gap-1.5"
              >
                {(
                  [
                    { id: 'todos', label: 'Todos' },
                    { id: 'faltam', label: 'Faltam' },
                    { id: 'capturados', label: 'Capturados' },
                    { id: 'raros', label: 'Raros' },
                  ] as const
                ).map((st) => {
                  const active = statusFilter === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStatusFilter(st.id)}
                      className={`rounded-full px-3 py-1.5 text-xs transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        active
                          ? 'border-2 border-slate-900 bg-red-700 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                          : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                      }`}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div ref={searchContainerRef} className="relative w-full sm:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onFocus={handleSearchFocus}
                onKeyDown={handleSearchKeyDown}
                onChange={(e) => {
                  onActivateSearchIndex();
                  setIsDropdownOpen(true);
                  setSearchQuery(e.target.value);
                }}
                placeholder="Buscar Pokémon, rota, capítulo ou TM..."
                aria-label="Buscar Pokémon, rota, capítulo, TM ou conquista"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:ring-2 focus:ring-red-600/10 focus:outline-none transition-colors"
              />
              {renderDropdown()}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div
                role="group"
                aria-label="Filtrar por região"
                className="flex flex-wrap items-center gap-1.5"
              >
                {regions.map((region) => {
                  const active = effectiveRegionFilter === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setRegionFilter(region)}
                      className={`rounded-full px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        active
                          ? 'bg-slate-900 font-semibold text-white'
                          : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      {region}
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Filtrar por status de captura"
                className="flex flex-wrap items-center gap-1.5"
              >
                {(
                  [
                    { id: 'todos', label: 'Todos' },
                    { id: 'faltam', label: 'Faltam' },
                    { id: 'capturados', label: 'Capturados' },
                    { id: 'raros', label: 'Raros & Lendários' },
                  ] as const
                ).map((st) => {
                  const active = statusFilter === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStatusFilter(st.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        active
                          ? 'border border-red-200 bg-red-50 font-semibold text-red-700'
                          : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}

      {viewTab === 'pokedex' && (
        <div className="space-y-3">
          {/* Pokédex Completion Strip */}
          <div
            className={
              isVibrant
                ? `${tokens.achievements.statsBox} px-4 py-3 space-y-2`
                : 'rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 space-y-2'
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2 text-slate-700">
                <span className="font-mono font-bold tabular-nums text-slate-900">
                  {pokedexStats.registeredCount}/{pokedexStats.totalNodes}
                </span>
                <span>
                  registrados na Pokédex ({dexProgressPct}%)
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="font-semibold text-blue-700 tabular-nums">
                  {pokedexStats.evolvedMarkedCount} evoluções marcadas
                </span>
                {pokedexStats.familiesReadyToEvolve > 0 && (
                  <>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-semibold text-amber-700 tabular-nums">
                      {pokedexStats.familiesReadyToEvolve}{' '}
                      {pokedexStats.familiesReadyToEvolve === 1
                        ? 'família para evoluir'
                        : 'famílias para evoluir'}
                    </span>
                  </>
                )}
              </div>
              <span className="text-[11px] text-slate-500">
                Capturas nas rotas e evoluções marcadas aqui somam no mesmo
                progresso.
              </span>
            </div>
            <div
              className={
                isVibrant
                  ? `h-2.5 w-full overflow-hidden rounded-full ${tokens.achievements.progressTrack}`
                  : 'h-1.5 w-full overflow-hidden rounded-full bg-slate-200'
              }
            >
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${dexProgressPct}%` }}
              />
            </div>
          </div>

          {isVibrant ? (
            <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-col sm:flex-row gap-2 w-full xl:w-auto shrink-0">
                <div
                  ref={searchContainerRef}
                  className="relative w-full sm:w-64 xl:w-72 shrink-0"
                >
                  <input
                    type="search"
                    value={dexSearch}
                    onFocus={handleSearchFocus}
                    onKeyDown={handleSearchKeyDown}
                    onChange={(e) => {
                      onActivateSearchIndex();
                      setIsDropdownOpen(true);
                      setDexSearch(e.target.value);
                    }}
                    placeholder="Buscar #ID, Pokémon, cap. ou TM..."
                    aria-label="Buscar na Pokédex, capítulos, TMs ou conquistas"
                    className="w-full rounded-full border-2 border-slate-900 bg-white py-1.5 pl-4 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-colors"
                  />
                  <span
                    className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-red-700 text-white"
                    aria-hidden="true"
                  >
                    <Search className="h-3.5 w-3.5" />
                  </span>
                  {renderDropdown()}
                </div>

                <select
                  value={effectiveDexTypeFilter}
                  onChange={(e) =>
                    setDexTypeFilter(e.target.value as PokemonType | 'todos')
                  }
                  aria-label="Filtrar Pokédex por tipo"
                  className="rounded-full border-2 border-slate-900 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900 focus:border-blue-600 focus:outline-none shrink-0"
                >
                  <option value="todos">Tipo: Todos</option>
                  {availableTypes.map((t) => (
                    <option key={`dex-type-${t}`} value={t}>
                      Tipo: {TYPE_LABEL_PT[t]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <div
                  role="group"
                  aria-label="Filtrar Pokédex por região"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {eraOptions.map((opt) => {
                    const active = effectiveDexEraFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDexEraFilter(opt.id)}
                        className={`rounded-full px-3 py-1.5 text-xs transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? 'border-2 border-slate-900 bg-slate-900 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                            : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:block h-5 w-px bg-slate-200 mx-0.5"
                />

                <div
                  role="group"
                  aria-label="Filtrar Pokédex por status evolutivo"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {(
                    [
                      { id: 'todos', label: 'Todos' },
                      { id: 'faltam', label: 'Faltam' },
                      { id: 'para_evoluir', label: 'Para evoluir' },
                      { id: 'completos', label: 'Completos' },
                    ] as const
                  ).map((st) => {
                    const active = dexStatusFilter === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setDexStatusFilter(st.id)}
                        className={`rounded-full px-3 py-1.5 text-xs transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? 'border-2 border-slate-900 bg-red-700 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                            : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                        }`}
                      >
                        {st.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <div
                  ref={searchContainerRef}
                  className="relative w-full sm:max-w-md"
                >
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={dexSearch}
                    onFocus={handleSearchFocus}
                    onKeyDown={handleSearchKeyDown}
                    onChange={(e) => {
                      onActivateSearchIndex();
                      setIsDropdownOpen(true);
                      setDexSearch(e.target.value);
                    }}
                    placeholder="Buscar #ID, Pokémon, capítulo ou conquista..."
                    aria-label="Buscar na Pokédex, capítulos, TMs ou conquistas"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:ring-2 focus:ring-red-600/10 focus:outline-none transition-colors"
                  />
                  {renderDropdown()}
                </div>

                <select
                  value={effectiveDexTypeFilter}
                  onChange={(e) =>
                    setDexTypeFilter(e.target.value as PokemonType | 'todos')
                  }
                  aria-label="Filtrar Pokédex por tipo"
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:border-red-600 focus:outline-none shrink-0"
                >
                  <option value="todos">Todos os tipos</option>
                  {availableTypes.map((t) => (
                    <option key={`dex-type-min-${t}`} value={t}>
                      Tipo: {TYPE_LABEL_PT[t]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div
                  role="group"
                  aria-label="Filtrar Pokédex por região"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {eraOptions.map((opt) => {
                    const active = effectiveDexEraFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDexEraFilter(opt.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? 'bg-slate-900 font-semibold text-white'
                            : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  role="group"
                  aria-label="Filtrar Pokédex por status evolutivo"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {(
                    [
                      { id: 'todos', label: 'Todos' },
                      { id: 'faltam', label: 'Faltam' },
                      { id: 'para_evoluir', label: 'Para evoluir' },
                      { id: 'completos', label: 'Completos' },
                    ] as const
                  ).map((st) => {
                    const active = dexStatusFilter === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setDexStatusFilter(st.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? 'border border-red-200 bg-red-50 font-semibold text-red-700'
                            : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {st.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
