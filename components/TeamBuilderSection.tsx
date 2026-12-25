'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  Check,
  ChevronDown,
  Compass,
  Disc,
  Plus,
  PlusCircle,
  Search,
  ShieldCheck,
  Swords,
  Trash2,
  X,
} from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import TypeCalculatorSection, {
  TypeCalculatorTarget,
} from '@/components/TypeCalculatorSection';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import { isGen6PlusGame, isRbyGame } from '@/data/games';
import { getChaptersForGame } from '@/data/game-registry';
import {
  getTeamSpeciesCatalogForGame,
  resolveTeamSpeciesList,
} from '@/data/team-catalog';
import { getDefaultTeamForStarter } from '@/lib/storage';
import {
  PokemonType,
  TYPE_LABEL_PT,
  analyzeTeamAgainstGym,
  formatMultiplier,
} from '@/lib/pokemon-types';
import PokemonTypeBadge from '@/components/PokemonTypeBadge';
import { analyzeTeamGaps } from '@/lib/team-strategy';
import { SpriteStyle, StarterId, WalkthroughChapter } from '@/lib/types';

interface TeamBuilderSectionProps {
  activeGameId: string;
  activeChapterId: string;
  focusedGymChapterId?: string | null;
  onSelectGym?: (chapterId: string) => void;
  starter: StarterId;
  completedStepIds: string[];
  caughtPokemonIds: number[];
  evolvedPokemonIds?: number[];
  teamPokemonIds: number[];
  onSetTeamSlot: (slotIndex: number, pokemonId: number | null) => void;
  onSetTeamIds: (teamIds: number[]) => void;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode?: boolean;
}

const TYPE_TEXT_COLOR: Record<PokemonType, string> = {
  Normal: 'text-stone-600',
  Fire: 'text-orange-700',
  Water: 'text-sky-700',
  Grass: 'text-emerald-700',
  Electric: 'text-amber-700',
  Ice: 'text-cyan-700',
  Fighting: 'text-red-700',
  Poison: 'text-purple-700',
  Ground: 'text-yellow-800',
  Flying: 'text-indigo-700',
  Psychic: 'text-pink-700',
  Bug: 'text-lime-700',
  Rock: 'text-stone-700',
  Ghost: 'text-violet-700',
  Dragon: 'text-indigo-800',
  Dark: 'text-slate-800',
  Steel: 'text-slate-600',
  Fairy: 'text-rose-700',
};

export default function TeamBuilderSection({
  activeGameId,
  activeChapterId,
  focusedGymChapterId = null,
  onSelectGym,
  starter,
  completedStepIds,
  caughtPokemonIds,
  evolvedPokemonIds = [],
  teamPokemonIds,
  onSetTeamSlot,
  onSetTeamIds,
  showPokemonSprites,
  spriteStyle,
  compactMode = false,
}: TeamBuilderSectionProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const isGen1 = isRbyGame(activeGameId);
  const isGen6 = isGen6PlusGame(activeGameId);
  const { isOpen, setOpen, toggle } = useCollapsibleSections(
    !compactMode,
    `pokeplatina:ui-collapse:guide:${activeGameId}`
  );
  const typeCalcRef = useRef<HTMLElement | null>(null);
  const [calcTarget, setCalcTarget] = useState<TypeCalculatorTarget | null>(null);
  const spriteFrameClass = isVibrant
    ? 'border-2 border-slate-900/80 bg-white'
    : 'border-slate-200/90 bg-white';

  const catalog = useMemo(
    () => getTeamSpeciesCatalogForGame(activeGameId),
    [activeGameId]
  );

  const teamSpecies = useMemo(
    () => resolveTeamSpeciesList(activeGameId, teamPokemonIds),
    [activeGameId, teamPokemonIds]
  );

  const gymChapters = useMemo<WalkthroughChapter[]>(() => {
    return getChaptersForGame(activeGameId).filter((ch) =>
      Boolean(ch.gymStrategy)
    );
  }, [activeGameId]);

  const defaultGymChapterId = useMemo(() => {
    if (gymChapters.some((ch) => ch.id === activeChapterId)) {
      return activeChapterId;
    }
    const nextIncompleteGym = gymChapters.find((ch) =>
      ch.steps.some((s) => !completedStepIds.includes(s.id))
    );
    return nextIncompleteGym?.id ?? gymChapters[0]?.id ?? '';
  }, [gymChapters, activeChapterId, completedStepIds]);

  const [selectedGymChapterId, setSelectedGymChapterId] =
    useState<string>(() => focusedGymChapterId || defaultGymChapterId);
  const [lastFocusedGymChapterId, setLastFocusedGymChapterId] = useState(
    focusedGymChapterId
  );

  if (focusedGymChapterId !== lastFocusedGymChapterId) {
    setLastFocusedGymChapterId(focusedGymChapterId);
    if (
      focusedGymChapterId &&
      gymChapters.some((ch) => ch.id === focusedGymChapterId)
    ) {
      setSelectedGymChapterId(focusedGymChapterId);
    }
  }

  const [pickerSlotIndex, setPickerSlotIndex] = useState<number | null>(null);
  const [pickerSearch, setPickerSearch] = useState('');
  const [pickerScope, setPickerScope] = useState<'todos' | 'capturados'>(
    'todos'
  );

  useEffect(() => {
    if (pickerSlotIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPickerSlotIndex(null);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [pickerSlotIndex]);

  useEffect(() => {
    if (focusedGymChapterId && gymChapters.some((ch) => ch.id === focusedGymChapterId)) {
      setOpen('team-gym-matchup', true);
    }
  }, [focusedGymChapterId, gymChapters, setOpen]);

  const handleOpenCalculatorWith = useCallback(
    (types: PokemonType[], label: string, mode: 'defense' | 'offense' = 'defense') => {
      if (types.length === 0) return;
      setOpen('team-type-calc', true);
      setCalcTarget({
        mode,
        types,
        label,
        requestId: Date.now() + Math.random(),
      });
      window.requestAnimationFrame(() => {
        typeCalcRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      });
    },
    [setOpen]
  );

  const resolvedGymChapter =
    gymChapters.find((ch) => ch.id === selectedGymChapterId) ??
    gymChapters.find((ch) => ch.id === defaultGymChapterId) ??
    gymChapters[0] ??
    null;

  const matchup = useMemo(() => {
    if (!resolvedGymChapter?.gymStrategy) return null;
    return analyzeTeamAgainstGym(teamSpecies, resolvedGymChapter.gymStrategy, {
      isGen1,
      isGen6,
    });
  }, [teamSpecies, resolvedGymChapter, isGen1, isGen6]);

  const gapAnalysis = useMemo(
    () =>
      analyzeTeamGaps(
        activeGameId,
        teamSpecies,
        caughtPokemonIds,
        completedStepIds,
        evolvedPokemonIds
      ),
    [
      activeGameId,
      teamSpecies,
      caughtPokemonIds,
      completedStepIds,
      evolvedPokemonIds,
    ]
  );

  const handleAddSuggestedPokemon = (pokemonId: number) => {
    if (teamPokemonIds.includes(pokemonId) || teamPokemonIds.length >= 6) {
      return;
    }
    const nextSlot = teamPokemonIds.length;
    onSetTeamSlot(nextSlot, pokemonId);
  };

  const caughtInCatalogCount = useMemo(
    () => catalog.filter((s) => caughtPokemonIds.includes(s.pokemonId)).length,
    [catalog, caughtPokemonIds]
  );

  const filteredPickerSpecies = useMemo(() => {
    const q = pickerSearch.trim().toLowerCase();
    return catalog
      .filter((entry) => {
        if (
          pickerScope === 'capturados' &&
          !caughtPokemonIds.includes(entry.pokemonId)
        ) {
          return false;
        }
        if (!q) return true;
        const typeMatch = entry.types.some(
          (t) =>
            t.toLowerCase().includes(q) ||
            TYPE_LABEL_PT[t].toLowerCase().includes(q)
        );
        return (
          entry.name.toLowerCase().includes(q) ||
          String(entry.pokemonId).includes(q) ||
          typeMatch
        );
      })
      .sort((a, b) => {
        const aCaught = caughtPokemonIds.includes(a.pokemonId) ? 0 : 1;
        const bCaught = caughtPokemonIds.includes(b.pokemonId) ? 0 : 1;
        if (aCaught !== bCaught) return aCaught - bCaught;
        return a.pokemonId - b.pokemonId;
      });
  }, [catalog, pickerSearch, pickerScope, caughtPokemonIds]);

  const openPickerForSlot = (slotIdx: number) => {
    setPickerSearch('');
    setPickerScope('todos');
    setPickerSlotIndex(slotIdx);
  };

  const slots = Array.from({ length: 6 }, (_, idx) => teamSpecies[idx] ?? null);

  return (
    <div className={compactMode ? 'space-y-4' : 'space-y-6'}>
      {/* Card 1: Construtor de Time (6 Slots) + Assistente de Vagas */}
      <section
        id="team-slots"
        aria-label="Construtor de Equipe"
        className={`scroll-mt-24 ${tokens.surfaces.card} overflow-hidden`}
      >
        {/* Header */}
        <div
          className={`${tokens.surfaces.headerBand} flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${
            compactMode ? 'px-4 py-3.5' : 'px-5 py-4 sm:px-6'
          }`}
        >
          <button
            type="button"
            onClick={() => toggle('team-slots')}
            aria-expanded={isOpen('team-slots')}
            className="flex items-start gap-3 min-w-0 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 rounded-lg"
          >
            <div
              className={
                isVibrant
                  ? tokens.badges.iconWrapPrimary
                  : 'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600'
              }
            >
              <Disc className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 group-hover:text-red-700 transition-colors">
                  Meu Time
                </h2>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen('team-slots') ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </div>
              <p className={`mt-0.5 ${tokens.typography.metaText}`}>
                Monte até 6 Pokémon do seu save para analisar cobertura e fraquezas.
              </p>
            </div>
          </button>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <span
            className={`font-mono tabular-nums text-xs text-slate-600 whitespace-nowrap ${
              isVibrant
                ? 'rounded-full border border-slate-200 bg-white px-3 py-1'
                : ''
            }`}
          >
            <strong className="font-bold text-slate-900">
              {teamSpecies.length}
            </strong>{' '}
            / 6 Pokémon
          </span>
          {teamSpecies.length === 0 ? (
            <button
              type="button"
              onClick={() => onSetTeamIds(getDefaultTeamForStarter(starter))}
              className={
                isVibrant
                  ? tokens.controls.buttonOutline
                  : 'rounded-lg border border-slate-200/90 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0'
              }
            >
              Adicionar inicial
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSetTeamIds([])}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                isVibrant
                  ? tokens.controls.buttonOutline
                  : 'rounded-lg border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-red-700 hover:border-red-200 transition-colors'
              }`}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limpar time</span>
            </button>
          )}
        </div>
      </div>

      {/* 6 Slots Grid */}
      {isOpen('team-slots') && (
        <div className={compactMode ? 'p-4' : 'p-5 sm:p-6'}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {slots.map((member, slotIdx) => {
            if (!member) {
              return (
                <button
                  key={`empty-slot-${slotIdx}`}
                  type="button"
                  onClick={() => openPickerForSlot(slotIdx)}
                  className={`flex flex-col items-center justify-center gap-1.5 rounded-xl px-3 py-4 text-center transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 min-h-[124px] ${tokens.team.emptySlot}`}
                >
                  <PlusCircle
                    className="h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-500">
                    Slot {slotIdx + 1}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    Adicionar
                  </span>
                </button>
              );
            }

            return (
              <div
                key={`slot-${slotIdx}-${member.pokemonId}`}
                className={`relative group rounded-xl transition-colors min-h-[124px] flex flex-col ${tokens.team.filledSlot}`}
              >
                <button
                  type="button"
                  onClick={() => onSetTeamSlot(slotIdx, null)}
                  aria-label={`Remover ${member.name} do slot ${slotIdx + 1}`}
                  className="absolute right-2 top-2 z-10 rounded-md p-1 text-slate-400 hover:bg-white hover:text-red-700 transition-colors"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => openPickerForSlot(slotIdx)}
                  className="flex-1 w-full p-3 pb-2 text-left flex flex-col items-center justify-center gap-1.5 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600/70 rounded-t-xl"
                >
                  <PokemonSprite
                    pokemonId={member.pokemonId}
                    name={member.name}
                    enabled={showPokemonSprites}
                    styleMode={spriteStyle}
                    size="md"
                    frameClassName={spriteFrameClass}
                  />
                  <div className="w-full text-center min-w-0">
                    <p className="font-mono tabular-nums text-[10px] text-slate-400">
                      #{String(member.pokemonId).padStart(3, '0')}
                    </p>
                    <p className="font-display text-sm font-bold text-slate-900 truncate">
                      {member.name}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center justify-center gap-1">
                      {member.types.map((t) => (
                        <PokemonTypeBadge key={t} type={t} size="xs" />
                      ))}
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenCalculatorWith(member.types, member.name, 'defense')
                  }
                  className="w-full border-t border-slate-100 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-700 transition-colors rounded-b-xl inline-flex items-center justify-center gap-1"
                >
                  <Calculator className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Fraquezas</span>
                </button>
              </div>
            );
          })}
          </div>
        </div>
      )}

      {/* Smart Slot-Gap Assistant */}
      {teamSpecies.length > 0 && (
        <div
          className={`border-t ${tokens.surfaces.divider} bg-slate-50/60`}
        >
          <button
            type="button"
            onClick={() => toggle('team-assistant')}
            aria-expanded={isOpen('team-assistant')}
            className={`w-full text-left flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-100/60 transition-colors ${
              compactMode ? 'px-4 py-3.5' : 'px-5 py-4 sm:px-6'
            }`}
          >
            <div className="flex items-start gap-2 min-w-0">
              <Compass
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  gapAnalysis.remainingSlots === 0 &&
                  gapAnalysis.uncoveredGyms.length === 0
                    ? 'text-emerald-600'
                    : 'text-red-600'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900">
                  {gapAnalysis.remainingSlots > 0
                    ? `Assistente de vagas (${gapAnalysis.remainingSlots} ${
                        gapAnalysis.remainingSlots === 1
                          ? 'vaga livre'
                          : 'vagas livres'
                      })`
                    : 'Resumo de cobertura do time completo'}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {gapAnalysis.uncoveredGyms.length === 0 &&
                  gapAnalysis.sharedWeaknesses.length === 0
                    ? `Excelente equilíbrio! Sua equipe cobre ofensivamente todos os ${gapAnalysis.totalRemainingGyms} líderes restantes.`
                    : gapAnalysis.recommendedTypes.length > 0
                    ? `Tipos prioritários: ${gapAnalysis.recommendedTypes
                        .slice(0, 3)
                        .map((t) => TYPE_LABEL_PT[t])
                        .join(' · ')}${
                        gapAnalysis.uncoveredGyms.length > 0
                          ? ` — faltam respostas para ${gapAnalysis.uncoveredGyms
                              .slice(0, 2)
                              .map((g) => g.leader)
                              .join(', ')}${
                              gapAnalysis.uncoveredGyms.length > 2
                                ? ` +${gapAnalysis.uncoveredGyms.length - 2}`
                                : ''
                            }.`
                          : '.'
                      }`
                    : 'Adicione variedade de tipos para reduzir fraquezas acumuladas.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 sm:justify-end">
              {gapAnalysis.sharedWeaknesses.length > 0 && (
                <p className="text-[11px] font-medium text-amber-800">
                  Alerta defensivo:{' '}
                  {gapAnalysis.sharedWeaknesses
                    .slice(0, 2)
                    .map((t) => TYPE_LABEL_PT[t])
                    .join(' / ')}
                </p>
              )}
              <ChevronDown
                className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                  isOpen('team-assistant') ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </div>
          </button>

          {isOpen('team-assistant') &&
            gapAnalysis.remainingSlots > 0 &&
            gapAnalysis.candidates.length > 0 && (
              <div
                className={`grid grid-cols-1 md:grid-cols-3 gap-2.5 ${
                  compactMode ? 'px-4 pb-3.5' : 'px-5 pb-4 sm:px-6'
                }`}
              >
                {gapAnalysis.candidates.map((cand) => (
                  <div
                    key={cand.pokemonId}
                    className={`flex items-center justify-between gap-2.5 rounded-xl bg-white px-3 py-2.5 border ${
                      isVibrant ? 'border-slate-900/20' : 'border-slate-200/90'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <PokemonSprite
                        pokemonId={cand.pokemonId}
                        name={cand.name}
                        enabled={showPokemonSprites}
                        styleMode={spriteStyle}
                        size="sm"
                        frameClassName={spriteFrameClass}
                      />
                      <div className="min-w-0">
                        <p className="font-display text-xs font-bold text-slate-900 truncate">
                          {cand.name}
                          {cand.isEvolved ? (
                            <span className="ml-1.5 font-sans text-[10px] font-semibold text-indigo-700">
                              · sua evolução
                            </span>
                          ) : cand.isCaught ? (
                            <span className="ml-1.5 font-sans text-[10px] font-semibold text-emerald-700">
                              · capturado
                            </span>
                          ) : null}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1">
                          {cand.types.map((t) => (
                            <PokemonTypeBadge key={t} type={t} size="xs" />
                          ))}
                          {cand.finalFormName && (
                            <span className="text-[11px] text-slate-500">
                              → {cand.finalFormName}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-600 truncate">
                          {cand.reason}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddSuggestedPokemon(cand.pokemonId)}
                      className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 ${
                        isVibrant
                          ? 'border border-slate-900 bg-slate-900 text-white hover:bg-red-700 hover:border-red-700'
                          : 'border border-slate-200 bg-slate-50 text-slate-800 hover:border-red-200 hover:bg-red-50 hover:text-red-700'
                      }`}
                    >
                      + Vaga {teamPokemonIds.length + 1}
                    </button>
                  </div>
                ))}
              </div>
            )}
        </div>
      )}
      </section>

      {/* Card 2: Comparação contra Ginásio / Chefe */}
      {resolvedGymChapter?.gymStrategy && matchup && (
        <section
          id="team-gym-matchup"
          aria-label="Comparação contra Ginásio ou Chefe"
          className={`scroll-mt-24 ${tokens.surfaces.card} overflow-hidden`}
        >
          <div
            className={`${tokens.surfaces.headerBand} flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${
              isOpen('team-gym-matchup')
                ? ''
                : '!border-b-0'
            } ${compactMode ? 'px-4 py-3.5' : 'px-5 py-4 sm:px-6'}`}
          >
            <button
              type="button"
              onClick={() => toggle('team-gym-matchup')}
              aria-expanded={isOpen('team-gym-matchup')}
              className="flex w-full sm:w-auto sm:flex-1 items-center justify-between gap-3 min-w-0 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 rounded-lg"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className={
                    isVibrant
                      ? tokens.badges.iconWrapPrimary
                      : 'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600'
                  }
                >
                  <Swords className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 group-hover:text-red-700 transition-colors">
                      Comparação contra Ginásio / Chefe
                    </h2>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen('team-gym-matchup') ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 font-mono tabular-nums truncate">
                    {resolvedGymChapter.gymStrategy.leader} ·{' '}
                    {resolvedGymChapter.gymStrategy.specialty} · Cap Nv.{' '}
                    {resolvedGymChapter.gymStrategy.recommendedLevel}
                  </p>
                </div>
              </div>
            </button>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <label htmlFor="team-gym-select" className="sr-only">
                Escolher ginásio ou chefe para análise
              </label>
              <select
                id="team-gym-select"
                value={resolvedGymChapter.id}
                onChange={(e) => {
                  const nextId = e.target.value;
                  setSelectedGymChapterId(nextId);
                  setOpen('team-gym-matchup', true);
                  onSelectGym?.(nextId);
                }}
                className={
                  isVibrant
                    ? 'w-full sm:w-auto sm:max-w-[260px] rounded-full border-2 border-slate-900 bg-white px-4 py-2 text-xs font-bold text-slate-900 shadow-[0_2px_0_0_#0F172A] focus:border-blue-600 focus:outline-none'
                    : 'w-full sm:w-auto sm:max-w-[260px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-red-600 focus:outline-none'
                }
              >
                {gymChapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    Cap. {ch.number} — {ch.gymStrategy?.leader} (
                    {ch.gymStrategy?.specialty})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {isOpen('team-gym-matchup') &&
            (teamSpecies.length === 0 ? (
              <div className="px-6 py-7 text-center space-y-2.5">
                <p className="text-sm text-slate-600">
                  Adicione pelo menos 1 Pokémon nos slots acima para calcular a vantagem STAB e as fraquezas contra{' '}
                  <span className="font-semibold text-slate-900">
                    {resolvedGymChapter.gymStrategy.leader}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => openPickerForSlot(0)}
                  className={`inline-flex items-center gap-1.5 ${tokens.controls.buttonPrimary}`}
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Escolher primeiro Pokémon</span>
                </button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 gap-6 ${
                  compactMode ? 'p-4' : 'p-5 sm:p-6'
                }`}
              >
                {/* Offensive STAB Coverage */}
                <div className="space-y-2.5 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-semibold text-slate-900 flex items-center gap-1.5 min-w-0">
                      <ShieldCheck
                        className="h-4 w-4 text-emerald-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        Cobertura Ofensiva (STAB 2× / 4×)
                      </span>
                    </h3>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                        matchup.coveredEnemyCount === matchup.totalEnemyCount
                          ? 'border-emerald-200/80 bg-emerald-50 text-emerald-700'
                          : matchup.coveredEnemyCount === 0
                          ? 'border-red-200/80 bg-red-50 text-red-700'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      {matchup.coveredEnemyCount}/{matchup.totalEnemyCount}{' '}
                      cobertos
                    </span>
                  </div>

                  <div
                    className={`divide-y divide-slate-100 ${tokens.team.analysisInnerCard}`}
                  >
                    {matchup.enemyMatchups.map((enemy, idx) => {
                      const enemyMeta =
                        resolvedGymChapter.gymStrategy?.teamPokemon?.[idx];
                      return (
                        <div
                          key={`${resolvedGymChapter.id}-enemy-${enemy.pokemonId}-${idx}`}
                          className="p-3 sm:px-3.5 sm:py-3 space-y-2 text-xs"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            {enemy.pokemonId > 0 && (
                              <PokemonSprite
                                pokemonId={enemy.pokemonId}
                                name={enemy.name}
                                enabled={showPokemonSprites}
                                styleMode={spriteStyle}
                                size="sm"
                              />
                            )}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <p className="font-semibold text-slate-900 leading-snug min-w-0">
                                  {enemy.name}{' '}
                                  <span className="font-mono font-normal tabular-nums text-slate-400 whitespace-nowrap">
                                    Nv. {enemy.level}
                                  </span>
                                </p>
                                {enemy.types.length > 0 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleOpenCalculatorWith(
                                        enemy.types,
                                        enemy.name,
                                        'defense'
                                      )
                                    }
                                    title={`Simular fraquezas de ${enemy.name}`}
                                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
                                  >
                                    Simular
                                  </button>
                                )}
                              </div>
                              <div className="mt-1.5 flex flex-wrap items-center gap-1">
                                {enemy.types.map((t) => (
                                  <PokemonTypeBadge key={t} type={t} size="xs" />
                                ))}
                              </div>
                              {enemyMeta?.moves && (
                                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                                  {enemyMeta.moves}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-100/90">
                            {enemy.coveringMembers.length > 0 ? (
                              enemy.coveringMembers.slice(0, 3).map((cov) => (
                                <span
                                  key={`${enemy.pokemonId}-cov-${cov.pokemonId}`}
                                  className="inline-flex items-center rounded-md border border-emerald-200/70 bg-emerald-50/70 px-2 py-0.5 font-mono tabular-nums text-[11px] font-semibold text-emerald-800 whitespace-nowrap"
                                >
                                  {cov.name} ({TYPE_LABEL_PT[cov.attackType]}{' '}
                                  {formatMultiplier(cov.multiplier)})
                                </span>
                              ))
                            ) : (
                              <span className="inline-flex items-center rounded-md border border-amber-200/80 bg-amber-50/80 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800 whitespace-nowrap">
                                Sem STAB 2×+
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Defensive Weaknesses & Resistances */}
                <div className="flex flex-col space-y-2.5 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-semibold text-slate-900 flex items-center gap-1.5 min-w-0">
                      <AlertTriangle
                        className="h-4 w-4 text-amber-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        Defesa contra os Tipos do Chefe
                      </span>
                    </h3>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                        matchup.criticalWeaknessCount === 0
                          ? 'border-emerald-200/80 bg-emerald-50 text-emerald-700'
                          : 'border-amber-200/80 bg-amber-50 text-amber-800'
                      }`}
                    >
                      {matchup.criticalWeaknessCount === 0
                        ? 'Sem risco crítico'
                        : `${matchup.criticalWeaknessCount} alerta(s)`}
                    </span>
                  </div>

                  {matchup.defensiveThreats.length === 0 ? (
                    <div
                      className={`flex-1 flex items-center px-3.5 py-5 text-xs text-slate-600 ${tokens.team.analysisInnerCard}`}
                    >
                      Sua equipe recebe dano neutro (1×) dos tipos principais deste ginásio.
                    </div>
                  ) : (
                    <div
                      className={`divide-y divide-slate-100 ${tokens.team.analysisInnerCard}`}
                    >
                      {matchup.defensiveThreats.map((threat) => (
                        <div
                          key={threat.attackType}
                          className="p-3 sm:px-3.5 sm:py-3 space-y-1.5 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                            <span className="inline-flex items-center gap-1.5">
                              <PokemonTypeBadge
                                type={threat.attackType}
                                size="xs"
                              />
                              <span
                                className={`font-semibold ${TYPE_TEXT_COLOR[threat.attackType]}`}
                              >
                                Ataques {TYPE_LABEL_PT[threat.attackType]}
                              </span>
                            </span>
                            <span className="font-mono tabular-nums text-[11px] text-slate-500 whitespace-nowrap">
                              {threat.weakMembers.length} fraco(s) ·{' '}
                              {threat.resistantMembers.length} resiste(m)
                            </span>
                          </div>
                          {threat.weakMembers.length > 0 && (
                            <p className="text-[11px] leading-relaxed text-red-700 font-mono">
                              Fracos:{' '}
                              {threat.weakMembers
                                .map(
                                  (w) =>
                                    `${w.name} (${formatMultiplier(w.multiplier)})`
                                )
                                .join(' · ')}
                            </p>
                          )}
                          {threat.resistantMembers.length > 0 && (
                            <p className="text-[11px] leading-relaxed text-emerald-700 font-mono">
                              Resistem:{' '}
                              {threat.resistantMembers
                                .map(
                                  (r) =>
                                    `${r.name} (${formatMultiplier(r.multiplier)})`
                                )
                                .join(' · ')}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
        </section>
      )}

      {/* Card 3: Calculadora de Tipos */}
      <TypeCalculatorSection
        activeGameId={activeGameId}
        isOpen={isOpen('team-type-calc')}
        onToggle={() => toggle('team-type-calc')}
        teamSpecies={teamSpecies}
        focusedBossChapter={resolvedGymChapter}
        gymChapters={gymChapters}
        externalTarget={calcTarget}
        compactMode={compactMode}
        containerRef={typeCalcRef}
        standalone
      />

      {/* Centered Modal: Pokémon Slot Picker */}
      {pickerSlotIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-picker-modal-title"
          onClick={() => setPickerSlotIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-[2px] p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl rounded-2xl bg-white flex flex-col max-h-[88vh] overflow-hidden ${
              isVibrant
                ? 'border-2 border-slate-900 shadow-[0_8px_0_0_#0F172A]'
                : 'border border-slate-200 shadow-2xl'
            }`}
          >
            <div
              className={`p-5 border-b ${tokens.surfaces.divider} space-y-3.5`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-mono tabular-nums text-slate-500">
                    Slot {pickerSlotIndex + 1} de 6
                  </p>
                  <h3
                    id="team-picker-modal-title"
                    className="mt-0.5 font-display text-lg font-bold text-slate-900"
                  >
                    Selecionar Pokémon para a equipe
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Fechar seletor de Pokémon"
                  onClick={() => setPickerSlotIndex(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={pickerSearch}
                    onChange={(e) => setPickerSearch(e.target.value)}
                    placeholder="Buscar nome, número (#006) ou tipo (Fogo, Terra...)"
                    aria-label="Buscar Pokémon para equipe"
                    autoFocus
                    className={`${tokens.controls.input} !pl-10`}
                  />
                </div>

                <div
                  role="group"
                  aria-label="Filtrar espécies disponíveis"
                  className={`${tokens.controls.segmentedTrack} self-start sm:self-auto shrink-0`}
                >
                  <button
                    type="button"
                    onClick={() => setPickerScope('todos')}
                    className={`rounded-full border border-transparent px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                      pickerScope === 'todos'
                        ? tokens.controls.segmentedActive
                        : tokens.controls.segmentedInactive
                    }`}
                  >
                    Todos ({catalog.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPickerScope('capturados')}
                    className={`rounded-full border border-transparent px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                      pickerScope === 'capturados'
                        ? tokens.controls.segmentedActive
                        : tokens.controls.segmentedInactive
                    }`}
                  >
                    Capturados ({caughtInCatalogCount})
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              {filteredPickerSpecies.length === 0 ? (
                <div className="py-10 text-center space-y-2.5">
                  <p className="text-sm text-slate-600">
                    {pickerScope === 'capturados' && caughtInCatalogCount === 0
                      ? 'Você ainda não marcou nenhum Pokémon como capturado neste save.'
                      : 'Nenhum Pokémon encontrado com esse filtro.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPickerSearch('');
                      setPickerScope('todos');
                    }}
                    className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Mostrar todos do jogo
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {filteredPickerSpecies.map((entry) => {
                    const isInTeam = teamPokemonIds.includes(entry.pokemonId);
                    const isCaught = caughtPokemonIds.includes(entry.pokemonId);

                    return (
                      <button
                        key={entry.pokemonId}
                        type="button"
                        onClick={() => {
                          onSetTeamSlot(pickerSlotIndex, entry.pokemonId);
                          setPickerSlotIndex(null);
                        }}
                        className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          isInTeam
                            ? 'border-red-300 bg-red-50/40'
                            : 'border-slate-200/90 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <PokemonSprite
                            pokemonId={entry.pokemonId}
                            name={entry.name}
                            enabled={showPokemonSprites}
                            styleMode={spriteStyle}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono tabular-nums text-[11px] text-slate-400">
                                #{String(entry.pokemonId).padStart(3, '0')}
                              </span>
                              <span className="font-semibold text-sm text-slate-900 truncate">
                                {entry.name}
                              </span>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-1">
                              {entry.types.map((t) => (
                                <PokemonTypeBadge key={t} type={t} size="xs" />
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0 text-[11px] font-medium">
                          {isInTeam ? (
                            <span className="inline-flex items-center gap-1 text-red-700 font-semibold">
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span>No time</span>
                            </span>
                          ) : isCaught ? (
                            <span className="text-emerald-700 font-semibold">
                              Capturado
                            </span>
                          ) : (
                            <span className="text-slate-400">Selecionar</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
