'use client';

import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Compass,
  Flag,
  Lightbulb,
  Search,
  Sparkles,
  Swords,
} from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import {
  isBdspGame,
  isLegendsArceusGame,
  isLetsGoGame,
  isOrasGame,
  isScarletVioletGame,
  isSunMoonGame,
  isSwordShieldGame,
  isUltraSunMoonGame,
  isLegendsZaGame,
} from '@/data/games';
import { getObjectivesForGame } from '@/data/game-registry';
import { GameObjectiveCategory } from '@/lib/types';

interface ObjectivesViewProps {
  activeGameId: string;
  activeGameTitle: string;
  completedIds: string[];
  onToggleObjective: (id: string) => void;
  compactMode?: boolean;
  expertMode?: boolean;
  initialSearchQuery?: string;
  onNavigateToChapter: (chapterId: string) => void;
}

type StatusFilter = 'todos' | 'pendentes' | 'concluidos';

const CATEGORY_ORDER: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários',
  'Lendários e Ultra Beasts',
  'Batalha',
  'Coleção e extras',
  'Conteúdo extra',
];

function getCategoryMeta(category: GameObjectiveCategory) {
  switch (category) {
    case 'História':
      return { Icon: Flag, accent: 'text-emerald-700', softBg: 'bg-emerald-50 border-emerald-200/80' };
    case 'Pokédex':
      return { Icon: BookOpen, accent: 'text-sky-700', softBg: 'bg-sky-50 border-sky-200/80' };
    case 'Lendários':
    case 'Lendários e Ultra Beasts':
      return { Icon: Sparkles, accent: 'text-indigo-700', softBg: 'bg-indigo-50 border-indigo-200/80' };
    case 'Batalha':
      return { Icon: Swords, accent: 'text-rose-700', softBg: 'bg-rose-50 border-rose-200/80' };
    case 'Coleção e extras':
      return { Icon: Compass, accent: 'text-teal-700', softBg: 'bg-teal-50 border-teal-200/80' };
    case 'Conteúdo extra':
      return { Icon: Compass, accent: 'text-violet-700', softBg: 'bg-violet-50 border-violet-200/80' };
  }
}

export default function ObjectivesView({
  activeGameId,
  activeGameTitle,
  completedIds,
  onToggleObjective,
  compactMode = false,
  expertMode = false,
  initialSearchQuery = '',
  onNavigateToChapter,
}: ObjectivesViewProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todos');
  const [categoryFilter, setCategoryFilter] = useState<'Todas' | GameObjectiveCategory>('Todas');
  const [prevInitialQuery, setPrevInitialQuery] = useState(initialSearchQuery);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  if (initialSearchQuery !== prevInitialQuery) {
    setPrevInitialQuery(initialSearchQuery);
    setSearchQuery(initialSearchQuery);
  }
  const { isOpen, toggle, setAll } = useCollapsibleSections(
    !compactMode,
    `pokeplatina:ui-collapse:objectives:${activeGameId}`
  );

  const objectives = useMemo(
    () => getObjectivesForGame(activeGameId),
    [activeGameId]
  );

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const totalCount = objectives.length;
  const doneCount = objectives.filter((obj) => completedSet.has(obj.id)).length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const filteredObjectives = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return objectives.filter((obj) => {
      if (categoryFilter !== 'Todas' && obj.category !== categoryFilter) {
        return false;
      }
      const isDone = completedSet.has(obj.id);
      if (statusFilter === 'pendentes' && isDone) return false;
      if (statusFilter === 'concluidos' && !isDone) return false;
      if (q) {
        const hay = `${obj.title} ${obj.description} ${obj.category} ${obj.tip ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [objectives, categoryFilter, statusFilter, searchQuery, completedSet]);

  const visibleCategories = useMemo(
    () =>
      CATEGORY_ORDER.filter((category) =>
        objectives.some((o) => o.category === category)
      ),
    [objectives]
  );

  const groupedByCategory = useMemo(() => {
    return visibleCategories.map((category) => {
      const allInCat = objectives.filter((o) => o.category === category);
      const visibleInCat = filteredObjectives.filter((o) => o.category === category);
      const doneInCat = allInCat.filter((o) => completedSet.has(o.id)).length;
      return {
        category,
        total: allInCat.length,
        done: doneInCat,
        items: visibleInCat,
      };
    }).filter((g) => g.items.length > 0);
  }, [visibleCategories, objectives, filteredObjectives, completedSet]);

  const groupKeys = visibleCategories.map((c) => `cat-${c}`);

  return (
    <div
      className={`mx-auto max-w-[1360px] px-4 sm:px-6 ${
        compactMode ? 'py-4 space-y-4' : 'py-5 lg:py-7 space-y-5'
      }`}
    >
      {/* Header Card */}
      <section className={`${tokens.surfaces.card} ${compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'} space-y-4`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Checklist manual do jogo · {activeGameTitle}</span>
            </div>
            <h1
              className={
                isVibrant
                  ? tokens.typography.pageTitle
                  : 'font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900'
              }
            >
              Objetivos &amp; Marcos
            </h1>
            <p className="max-w-2xl text-xs sm:text-sm text-slate-600 leading-relaxed">
              Este título não possui conquistas no RetroAchievements nem sistema oficial de troféus.
              Marque manualmente cada meta real da campanha e do pós-game — seu progresso fica salvo
              no save independente desta versão.
            </p>
          </div>

          <div
            className={`shrink-0 rounded-2xl px-4 py-3 text-left sm:text-right min-w-[148px] ${
              isVibrant
                ? 'border-2 border-slate-900 bg-emerald-50 shadow-[0_3px_0_0_#0F172A]'
                : 'border border-emerald-200/80 bg-emerald-50/70'
            }`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
              Progresso
            </p>
            <p className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-slate-950">
              {doneCount}/{totalCount}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/90 border border-emerald-200/80">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-1 font-mono text-[11px] font-semibold tabular-nums text-emerald-800">
              {pct}% concluído
            </p>
          </div>
        </div>

        {/* Category Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {visibleCategories.map((category) => {
            const allInCat = objectives.filter((o) => o.category === category);
            const doneInCat = allInCat.filter((o) => completedSet.has(o.id)).length;
            const catPct = allInCat.length > 0 ? Math.round((doneInCat / allInCat.length) * 100) : 0;
            const { Icon, accent } = getCategoryMeta(category);
            const isSelected = categoryFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() =>
                  setCategoryFilter(isSelected ? 'Todas' : category)
                }
                aria-pressed={isSelected}
                className={`rounded-xl px-3 py-2.5 text-left transition-all ${
                  isVibrant
                    ? isSelected
                      ? 'border-2 border-slate-900 bg-slate-900 text-white shadow-[0_2px_0_0_#0F172A]'
                      : 'border-2 border-slate-900/15 bg-white hover:border-slate-900/60'
                    : isSelected
                    ? 'border border-slate-900 bg-slate-900 text-white'
                    : 'border border-slate-200/90 bg-slate-50/70 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 min-w-0 text-[11px] font-semibold truncate">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${isSelected ? 'text-emerald-300' : accent}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{category}</span>
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums font-bold shrink-0 ${
                      isSelected ? 'text-white' : 'text-slate-700'
                    }`}
                  >
                    {doneInCat}/{allInCat.length}
                  </span>
                </div>
                <div
                  className={`mt-2 h-1 w-full overflow-hidden rounded-full ${
                    isSelected ? 'bg-white/25' : 'bg-slate-200/80'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isSelected ? 'bg-emerald-400' : 'bg-emerald-600'
                    }`}
                    style={{ width: `${catPct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filter Toolbar */}
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {([
            { id: 'todos', label: `Todos (${totalCount})` },
            { id: 'pendentes', label: `Pendentes (${totalCount - doneCount})` },
            { id: 'concluidos', label: `Concluídos (${doneCount})` },
          ] as const).map((item) => {
            const active = statusFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(item.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                  isVibrant
                    ? active
                      ? 'border-2 border-slate-900 bg-emerald-300 text-slate-950 shadow-[0_2px_0_0_#0F172A]'
                      : 'border-2 border-slate-900/15 bg-white text-slate-700 hover:border-slate-900/60'
                    : active
                    ? 'border border-emerald-700 bg-emerald-700 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {categoryFilter !== 'Todas' && (
            <button
              type="button"
              onClick={() => setCategoryFilter('Todas')}
              className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition-colors"
            >
              Limpar categoria: {categoryFilter}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:flex-none sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar marco ou extra..."
              aria-label="Buscar objetivos e marcos"
              className={`${tokens.controls.input} pl-9 py-1.5 text-xs`}
            />
          </div>

          <button
            type="button"
            onClick={() => setAll(groupKeys, true)}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-2 py-1.5"
          >
            Expandir tudo
          </button>
          <button
            type="button"
            onClick={() => setAll(groupKeys, false)}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-2 py-1.5"
          >
            Recolher
          </button>
        </div>
      </div>

      {/* Grouped Checklists */}
      {groupedByCategory.length === 0 ? (
        <div className={`${tokens.surfaces.card} p-10 text-center space-y-2`}>
          <Flag className="mx-auto h-7 w-7 text-slate-300" aria-hidden="true" />
          <p className="text-sm font-semibold text-slate-800">
            Nenhum objetivo encontrado com os filtros atuais.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('todos');
              setCategoryFilter('Todas');
              setSearchQuery('');
            }}
            className="mt-1 inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Mostrar todos os marcos
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {groupedByCategory.map(({ category, total, done, items }) => {
            const sectionKey = `cat-${category}`;
            const expanded = isOpen(sectionKey, true);
            const { Icon, accent, softBg } = getCategoryMeta(category);

            return (
              <section key={category} className={`${tokens.surfaces.card} overflow-hidden`}>
                <button
                  type="button"
                  onClick={() => toggle(sectionKey, true)}
                  aria-expanded={expanded}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-6 text-left transition-colors hover:bg-slate-50/70 ${
                    expanded ? tokens.surfaces.headerBand : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${softBg}`}
                      aria-hidden="true"
                    >
                      <Icon className={`h-4 w-4 ${accent}`} />
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-display text-sm sm:text-base font-bold text-slate-900">
                        {category}
                      </h2>
                      <p className="font-mono text-[11px] tabular-nums text-slate-500">
                        {done}/{total} concluídos
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {expanded && (
                  <div className="divide-y divide-slate-100 border-t border-slate-100">
                    {items.map((obj) => {
                      const isDone = completedSet.has(obj.id);
                      return (
                        <div
                          key={obj.id}
                          className={`flex items-start gap-3 px-4 py-3.5 sm:px-6 transition-colors ${
                            isDone ? 'bg-emerald-50/35' : 'bg-white hover:bg-slate-50/60'
                          }`}
                        >
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={isDone}
                            aria-label={`Marcar "${obj.title}" como ${isDone ? 'pendente' : 'concluído'}`}
                            onClick={() => onToggleObjective(obj.id)}
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 ${
                              isDone
                                ? isVibrant
                                  ? 'border-2 border-slate-900 bg-emerald-500 text-white shadow-[0_1px_0_0_#0F172A]'
                                  : 'border border-emerald-600 bg-emerald-600 text-white'
                                : isVibrant
                                ? 'border-2 border-slate-900/50 bg-white hover:border-slate-900'
                                : 'border border-slate-300 bg-white hover:border-emerald-500'
                            }`}
                          >
                            {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />}
                          </button>

                          <div className="min-w-0 flex-1 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onToggleObjective(obj.id)}
                                className={`text-left text-sm font-semibold leading-snug transition-colors ${
                                  isDone ? 'line-through text-slate-500' : 'text-slate-900 hover:text-emerald-800'
                                }`}
                              >
                                {obj.title}
                              </button>
                              {obj.version && obj.version !== 'ambas' && (
                                <span
                                  className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                                    obj.version === 'X' ||
                                    obj.version === 'AS' ||
                                    obj.version === 'Sword' ||
                                    obj.version === 'BD'
                                      ? 'border-sky-200 bg-sky-50 text-sky-800'
                                      : obj.version === 'Sun' ||
                                        obj.version === 'US' ||
                                        obj.version === 'Pikachu'
                                      ? 'border-amber-200 bg-amber-50 text-amber-800'
                                      : obj.version === 'Eevee'
                                      ? 'border-orange-200 bg-orange-50 text-orange-800'
                                      : obj.version === 'Moon' ||
                                        obj.version === 'UM' ||
                                        obj.version === 'Violet'
                                      ? 'border-indigo-200 bg-indigo-50 text-indigo-800'
                                      : 'border-rose-200 bg-rose-50 text-rose-800'
                                  }`}
                                >
                                  Versão {obj.version}
                                </span>
                              )}
                            </div>

                            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                              {obj.description}
                            </p>

                            {!expertMode && obj.tip && (
                              <p className="inline-flex items-start gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] leading-relaxed text-slate-600 border border-slate-200/70">
                                <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                                <span>{obj.tip}</span>
                              </p>
                            )}
                          </div>

                          {obj.chapterId && (
                            <button
                              type="button"
                              onClick={() => onNavigateToChapter(obj.chapterId!)}
                              className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-slate-300 hover:text-slate-950 transition-colors"
                            >
                              <span className="hidden sm:inline">Ver no guia</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      <footer className="pt-2 text-center text-[11px] text-slate-400">
        Guia de referência de {activeGameTitle}:{' '}
        <a
          href={
            isOrasGame(activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-omegaruby-alphasapphire/'
              : isSunMoonGame(activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-sun-moon/'
              : isUltraSunMoonGame(activeGameId)
              ? 'https://www.pokemythology.net/conteudo/detonados/detonado_usum.htm'
              : isLetsGoGame(activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-lets-go-pikachu-lets-go-eevee/'
              : isSwordShieldGame(activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-sword-shield/'
              : isBdspGame(activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-brilliantdiamond-shiningpearl/'
              : isLegendsArceusGame(activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-legends-arceus/'
              : isScarletVioletGame(activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-scarlet-violet/'
              : isLegendsZaGame(activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-legends-z-a/'
              : 'https://www.pokemythology.net/detonados/detonado-x-y/'
          }
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 underline underline-offset-2 hover:text-slate-700"
        >
          Pokémon Mythology
        </a>{' '}
        e Wiki de Pokémon.
      </footer>
    </div>
  );
}
