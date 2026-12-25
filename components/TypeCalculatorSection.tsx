'use client';

import { RefObject, useMemo, useState } from 'react';
import {
  Calculator,
  ChevronDown,
  RotateCcw,
  Shield,
  Swords,
  X,
} from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { isGen6PlusGame, isRbyGame } from '@/data/games';
import PokemonTypeIcon from '@/components/PokemonTypeIcon';
import PokemonTypeBadge, {
  TYPE_FRAME_STYLES,
} from '@/components/PokemonTypeBadge';
import {
  PokemonType,
  TYPE_LABEL_PT,
  TeamSpeciesEntry,
  analyzeDefensiveMatchups,
  analyzeOffensiveAgainstBosses,
  analyzeOffensiveCoverage,
  formatMultiplier,
  getAvailableTypes,
  getTypeEffectiveness,
  normalizeTypeList,
} from '@/lib/pokemon-types';
import { WalkthroughChapter } from '@/lib/types';

export interface TypeCalculatorTarget {
  mode: 'defense' | 'offense';
  types: PokemonType[];
  label?: string;
  requestId: number;
}

interface TypeCalculatorSectionProps {
  activeGameId: string;
  isOpen: boolean;
  onToggle: () => void;
  teamSpecies: TeamSpeciesEntry[];
  focusedBossChapter: WalkthroughChapter | null;
  gymChapters: WalkthroughChapter[];
  externalTarget?: TypeCalculatorTarget | null;
  compactMode?: boolean;
  containerRef?: RefObject<HTMLElement | null>;
  standalone?: boolean;
}

const DEFENSE_ROW_CONFIG = {
  quadWeak: {
    mult: '4×',
    label: 'Fraqueza crítica',
    rowTint: 'bg-red-50/45',
    multBadge: 'bg-red-700 text-white',
    labelText: 'text-red-900',
    statText: 'text-red-700',
  },
  weak: {
    mult: '2×',
    label: 'Fraqueza',
    rowTint: 'bg-orange-50/35',
    multBadge: 'bg-orange-500 text-white',
    labelText: 'text-orange-950',
    statText: 'text-orange-700',
  },
  resist: {
    mult: '½×',
    label: 'Resiste',
    rowTint: 'bg-emerald-50/30',
    multBadge: 'bg-emerald-600 text-white',
    labelText: 'text-emerald-950',
    statText: 'text-emerald-700',
  },
  quadResist: {
    mult: '¼×',
    label: 'Resiste muito',
    rowTint: 'bg-teal-50/40',
    multBadge: 'bg-teal-700 text-white',
    labelText: 'text-teal-950',
    statText: 'text-teal-700',
  },
  immune: {
    mult: '0×',
    label: 'Imune',
    rowTint: 'bg-slate-50/80',
    multBadge: 'bg-slate-800 text-white',
    labelText: 'text-slate-900',
    statText: 'text-slate-700',
  },
} as const;

const FOCUS_RING =
  'select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1';

export default function TypeCalculatorSection({
  activeGameId,
  isOpen,
  onToggle,
  teamSpecies,
  focusedBossChapter,
  gymChapters,
  externalTarget = null,
  compactMode = false,
  containerRef,
  standalone = false,
}: TypeCalculatorSectionProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const isGen1 = isRbyGame(activeGameId);
  const isGen6 = isGen6PlusGame(activeGameId);
  const matchupOptions = useMemo(
    () => ({ isGen1, isGen6 }),
    [isGen1, isGen6]
  );
  const availableTypes = useMemo(
    () => getAvailableTypes(matchupOptions),
    [matchupOptions]
  );

  const [mode, setMode] = useState<'defense' | 'offense'>('defense');
  const [selectedTypes, setSelectedTypes] = useState<PokemonType[]>([
    'Water',
    'Ground',
  ]);
  const [selectionLabel, setSelectionLabel] = useState<string | null>(null);
  const [prevGameId, setPrevGameId] = useState(activeGameId);
  const [prevTargetRequestId, setPrevTargetRequestId] = useState<number | null>(
    externalTarget?.requestId ?? null
  );

  if (activeGameId !== prevGameId) {
    setPrevGameId(activeGameId);
    const filtered = selectedTypes.filter((t) => availableTypes.includes(t));
    if (filtered.length !== selectedTypes.length) {
      setSelectedTypes(filtered);
      setSelectionLabel(null);
    }
  }

  if (externalTarget && externalTarget.requestId !== prevTargetRequestId) {
    setPrevTargetRequestId(externalTarget.requestId);
    const clean = Array.from(new Set(externalTarget.types))
      .filter((t) => availableTypes.includes(t))
      .slice(0, 2);
    if (clean.length > 0) {
      setMode(externalTarget.mode);
      setSelectedTypes(clean);
      setSelectionLabel(externalTarget.label ?? null);
    }
  }

  const handleToggleType = (type: PokemonType) => {
    setSelectionLabel(null);
    setSelectedTypes((prev) => {
      if (prev.includes(type)) {
        return prev.filter((t) => t !== type);
      }
      if (prev.length >= 2) {
        return [prev[1], type];
      }
      return [...prev, type];
    });
  };

  const handleRemoveType = (type: PokemonType) => {
    setSelectionLabel(null);
    setSelectedTypes((prev) => prev.filter((t) => t !== type));
  };

  const applyPresetTypes = (
    types: PokemonType[],
    nextMode: 'defense' | 'offense',
    label: string
  ) => {
    const clean = Array.from(new Set(types)).slice(0, 2);
    if (clean.length === 0) return;
    setMode(nextMode);
    setSelectedTypes(clean);
    setSelectionLabel(label);
  };

  const defensiveAnalysis = useMemo(
    () => analyzeDefensiveMatchups(selectedTypes, matchupOptions),
    [selectedTypes, matchupOptions]
  );

  const offensiveAnalysis = useMemo(
    () => analyzeOffensiveCoverage(selectedTypes, matchupOptions),
    [selectedTypes, matchupOptions]
  );

  const bossMatches = useMemo(() => {
    if (mode !== 'offense' || selectedTypes.length === 0) return [];
    return analyzeOffensiveAgainstBosses(
      selectedTypes,
      gymChapters,
      matchupOptions
    );
  }, [mode, selectedTypes, gymChapters, matchupOptions]);

  const teamAttackers = useMemo(() => {
    if (
      mode !== 'defense' ||
      selectedTypes.length === 0 ||
      teamSpecies.length === 0
    ) {
      return [];
    }
    const list: {
      pokemonId: number;
      name: string;
      attackType: PokemonType;
      multiplier: number;
    }[] = [];

    for (const member of teamSpecies) {
      let bestType: PokemonType | null = null;
      let bestMult = 1;
      for (const atk of member.types) {
        const mult = getTypeEffectiveness(atk, selectedTypes, matchupOptions);
        if (mult > bestMult) {
          bestMult = mult;
          bestType = atk;
        }
      }
      if (bestType && bestMult >= 2) {
        list.push({
          pokemonId: member.pokemonId,
          name: member.name,
          attackType: bestType,
          multiplier: bestMult,
        });
      }
    }
    return list.sort((a, b) => b.multiplier - a.multiplier);
  }, [mode, selectedTypes, teamSpecies, matchupOptions]);

  const bossQuickTargets = useMemo(() => {
    const team = focusedBossChapter?.gymStrategy?.teamPokemon ?? [];
    const seen = new Set<string>();
    const items: { key: string; name: string; types: PokemonType[] }[] = [];
    for (const p of team) {
      const normalized = normalizeTypeList(p.types);
      if (normalized.length === 0) continue;
      const key = `${p.name}-${normalized.join(',')}`;
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({ key, name: p.name, types: normalized });
    }
    return items.slice(0, 6);
  }, [focusedBossChapter]);

  const summaryTypesText =
    selectedTypes.length > 0
      ? selectedTypes.map((t) => TYPE_LABEL_PT[t]).join(' / ')
      : 'Nenhum tipo selecionado';

  const defenseBuckets = [
    {
      key: 'quadWeak' as const,
      items: defensiveAnalysis.quadWeak,
      cfg: DEFENSE_ROW_CONFIG.quadWeak,
    },
    {
      key: 'weak' as const,
      items: defensiveAnalysis.weak,
      cfg: DEFENSE_ROW_CONFIG.weak,
    },
    {
      key: 'resist' as const,
      items: defensiveAnalysis.resist,
      cfg: DEFENSE_ROW_CONFIG.resist,
    },
    {
      key: 'quadResist' as const,
      items: defensiveAnalysis.quadResist,
      cfg: DEFENSE_ROW_CONFIG.quadResist,
    },
    {
      key: 'immune' as const,
      items: defensiveAnalysis.immune,
      cfg: DEFENSE_ROW_CONFIG.immune,
    },
  ];

  const activeDefenseBuckets = defenseBuckets.filter(
    (b) => b.items.length > 0
  );

  const totalOffenseTypes = availableTypes.length;
  const offSeCount = offensiveAnalysis.superEffective.length;
  const offNeutralCount = offensiveAnalysis.neutral.length;
  const offResistCount = offensiveAnalysis.notVeryEffective.length;
  const offImmuneCount = offensiveAnalysis.immune.length;

  const isPresetActive = (label: string, presetTypes: PokemonType[]) => {
    if (selectionLabel === label) return true;
    if (selectionLabel) return false;
    const clean = Array.from(new Set(presetTypes)).slice(0, 2);
    return (
      clean.length === selectedTypes.length &&
      clean.every((t) => selectedTypes.includes(t))
    );
  };

  return (
    <section
      ref={containerRef}
      id="team-type-calc"
      aria-label="Calculadora de Tipos"
      className={
        standalone
          ? `scroll-mt-24 ${tokens.surfaces.card} overflow-hidden`
          : `scroll-mt-24 border-t ${tokens.surfaces.divider} bg-white`
      }
    >
      {/* Header */}
      <div
        className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${
          standalone
            ? `${tokens.surfaces.headerBand} ${isOpen ? '' : '!border-b-0'}`
            : isOpen
              ? `border-b ${tokens.surfaces.divider}`
              : ''
        } ${
          standalone
            ? compactMode
              ? 'px-4 py-3.5'
              : 'px-5 py-4 sm:px-6'
            : compactMode
              ? 'px-4 py-3'
              : 'px-5 py-3.5 sm:px-6'
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className={`flex items-start gap-3 min-w-0 text-left group rounded-lg ${FOCUS_RING}`}
        >
          <span
            className={
              standalone && isVibrant
                ? tokens.badges.iconWrapPrimary
                : standalone
                  ? 'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600'
                  : `mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-150 ${
                      isVibrant
                        ? 'border border-slate-900 bg-red-600 text-white'
                        : 'bg-red-50 text-red-600'
                    }`
            }
          >
            <Calculator className={standalone ? 'h-4 w-4' : 'h-3.5 w-3.5'} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2
                className={`font-display font-bold tracking-tight text-slate-900 group-hover:text-red-700 transition-colors duration-150 ${
                  standalone ? 'text-base sm:text-lg' : 'text-sm'
                }`}
              >
                Calculadora de Tipos
              </h2>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {mode === 'defense' ? 'Defesa' : 'Ataque'} ·{' '}
              <span className="font-semibold text-slate-700">
                {summaryTypesText}
              </span>
              {selectionLabel ? ` · ${selectionLabel}` : ''}
            </p>
          </div>
        </button>

        {isOpen && (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Modo da calculadora de tipos"
              className={tokens.controls.segmentedTrack}
            >
              <button
                type="button"
                onClick={() => setMode('defense')}
                aria-pressed={mode === 'defense'}
                className={`inline-flex items-center gap-1.5 rounded-full border border-transparent px-3 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${FOCUS_RING} ${
                  mode === 'defense'
                    ? tokens.controls.segmentedActive
                    : tokens.controls.segmentedInactive
                }`}
              >
                <Shield className="h-3 w-3" aria-hidden="true" />
                <span>Defesa</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('offense')}
                aria-pressed={mode === 'offense'}
                className={`inline-flex items-center gap-1.5 rounded-full border border-transparent px-3 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${FOCUS_RING} ${
                  mode === 'offense'
                    ? tokens.controls.segmentedActive
                    : tokens.controls.segmentedInactive
                }`}
              >
                <Swords className="h-3 w-3" aria-hidden="true" />
                <span>Ataque</span>
              </button>
            </div>

            {selectedTypes.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedTypes([]);
                  setSelectionLabel(null);
                }}
                aria-label="Limpar tipos selecionados"
                className={`inline-flex items-center gap-1 rounded-full border border-transparent px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 ${FOCUS_RING}`}
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Limpar</span>
              </button>
            )}
          </div>
        )}
      </div>

      {isOpen && (
        <div className={compactMode ? 'p-4 space-y-5' : 'p-5 sm:p-6 space-y-5'}>
          {/* Generation subtle rule notice */}
          {isGen1 && (
            <p className="border-b border-amber-200/80 pb-2.5 text-xs text-amber-900">
              <span className="font-semibold">Regra Gen 1 ativa:</span> 15 tipos
              (sem Noturno, Metal e Fada). Fantasma causa{' '}
              <span className="font-mono font-semibold">0×</span> em Psíquico,
              Venenoso e Inseto causam{' '}
              <span className="font-mono font-semibold">2×</span> entre si e
              Gelo causa <span className="font-mono font-semibold">1×</span> em
              Fogo.
            </p>
          )}
          {isGen6 && (
            <p className="border-b border-rose-200/80 pb-2.5 text-xs text-rose-900">
              <span className="font-semibold">Regra Gen 6+ ativa:</span> 18
              tipos (com Fada) e Metal recebe{' '}
              <span className="font-mono font-semibold">1×</span> de Fantasma e
              Noturno.
            </p>
          )}

          {/* 1. TYPE PICKER FIRST (On Top) */}
          <div className="space-y-3">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-700">
                  Escolher tipos:
                </span>
                {[0, 1].map((slotIdx) => {
                  const slotType = selectedTypes[slotIdx];
                  if (!slotType) {
                    return (
                      <span
                        key={`calc-slot-${slotIdx}`}
                        className="inline-flex h-8 min-w-[92px] items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3 text-xs font-medium text-slate-400"
                      >
                        Tipo {slotIdx + 1}
                      </span>
                    );
                  }
                  return (
                    <button
                      key={`calc-slot-${slotType}`}
                      type="button"
                      onClick={() => handleRemoveType(slotType)}
                      title={`Remover ${TYPE_LABEL_PT[slotType]}`}
                      aria-label={`Remover ${TYPE_LABEL_PT[slotType]}`}
                      className={`inline-flex rounded-xl transition-opacity duration-150 hover:opacity-90 ${FOCUS_RING}`}
                    >
                      <PokemonTypeBadge
                        type={slotType}
                        size="md"
                        vibrant={isVibrant}
                        trailing={
                          <X
                            className="h-3.5 w-3.5 opacity-85"
                            aria-hidden="true"
                          />
                        }
                      />
                    </button>
                  );
                })}
              </div>

              <span className="font-mono tabular-nums text-[11px] text-slate-400">
                {selectedTypes.length}/2 selecionados
              </span>
            </div>

            <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5">
              {availableTypes.map((type) => {
                const idx = selectedTypes.indexOf(type);
                const selected = idx !== -1;
                const frame = TYPE_FRAME_STYLES[type];
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleToggleType(type)}
                    className={`group flex items-stretch overflow-hidden rounded-lg border text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${FOCUS_RING} ${
                      selected
                        ? isVibrant
                          ? 'border-2 border-slate-900 shadow-[0_2px_0_0_#0F172A]'
                          : `${frame.border} shadow-xs`
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`flex shrink-0 items-center justify-center bg-white px-2 py-1.5 border-r ${
                        selected
                          ? isVibrant
                            ? 'border-slate-900/15'
                            : frame.divider
                          : 'border-slate-200/80'
                      }`}
                    >
                      <PokemonTypeIcon type={type} size={18} />
                    </span>
                    <span
                      className={`flex flex-1 min-w-0 items-center justify-between gap-1 px-2.5 py-1.5 transition-colors duration-150 ${
                        selected
                          ? frame.fill
                          : 'bg-slate-50/80 text-slate-700 group-hover:bg-slate-100/80 group-hover:text-slate-950'
                      }`}
                    >
                      <span className="truncate">{TYPE_LABEL_PT[type]}</span>
                      {selected && (
                        <span className="font-mono text-[10px] opacity-85 shrink-0">
                          {idx + 1}º
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quiet Quick Presets */}
            {(teamSpecies.length > 0 || bossQuickTargets.length > 0) && (
              <div className="flex flex-col gap-2 pt-0.5 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
                {teamSpecies.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-medium text-slate-400 mr-0.5">
                      Time:
                    </span>
                    {teamSpecies.map((m) => {
                      const active = isPresetActive(m.name, m.types);
                      return (
                        <button
                          key={`calc-team-${m.pokemonId}`}
                          type="button"
                          onClick={() => applyPresetTypes(m.types, mode, m.name)}
                          className={`rounded-md border border-transparent px-2 py-0.5 text-[11px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${FOCUS_RING} ${
                            active
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                          }`}
                        >
                          {m.name}
                        </button>
                      );
                    })}
                  </div>
                )}

                {bossQuickTargets.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-medium text-slate-400 mr-0.5">
                      {focusedBossChapter?.gymStrategy?.leader}:
                    </span>
                    {bossQuickTargets.map((b) => {
                      const active =
                        mode === 'defense' && isPresetActive(b.name, b.types);
                      return (
                        <button
                          key={`calc-boss-${b.key}`}
                          type="button"
                          onClick={() =>
                            applyPresetTypes(b.types, 'defense', b.name)
                          }
                          className={`rounded-md border border-transparent px-2 py-0.5 text-[11px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${FOCUS_RING} ${
                            active
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'text-red-700/80 hover:bg-red-50 hover:text-red-900'
                          }`}
                        >
                          {b.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 2. RESULTS BELOW */}
          <div className="space-y-3 border-t border-slate-100 pt-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-600">
                {selectionLabel ? (
                  <>
                    <strong className="font-semibold text-slate-900">
                      {selectionLabel}
                    </strong>
                    {' · '}
                  </>
                ) : null}
                <span className="font-semibold text-slate-900">
                  {summaryTypesText}
                </span>
                {selectedTypes.length > 0 && (
                  <>
                    {' · '}
                    <span>
                      {mode === 'defense'
                        ? 'O que causa dano neste alvo'
                        : 'Cobertura dos golpes'}
                    </span>
                  </>
                )}
              </p>

              {/* Instant Tabular Summary */}
              {selectedTypes.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums text-xs">
                  {mode === 'defense' ? (
                    defenseBuckets.map((b) => {
                      const count = b.items.length;
                      return (
                        <span
                          key={`sum-${b.key}`}
                          className={
                            count > 0
                              ? `font-semibold ${b.cfg.statText}`
                              : 'text-slate-300'
                          }
                        >
                          {b.cfg.mult}: {count}
                        </span>
                      );
                    })
                  ) : (
                    <>
                      <span
                        className={
                          offSeCount > 0
                            ? 'font-semibold text-emerald-700'
                            : 'text-slate-300'
                        }
                      >
                        2×: {offSeCount}
                      </span>
                      <span className="text-slate-600">
                        1×: {offNeutralCount}
                      </span>
                      <span
                        className={
                          offResistCount > 0
                            ? 'font-semibold text-amber-700'
                            : 'text-slate-300'
                        }
                      >
                        ½×: {offResistCount}
                      </span>
                      <span
                        className={
                          offImmuneCount > 0
                            ? 'font-semibold text-red-700'
                            : 'text-slate-300'
                        }
                      >
                        0×: {offImmuneCount}
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Clean Proportional Bar in Offense Mode */}
            {mode === 'offense' && selectedTypes.length > 0 && (
              <div
                aria-label="Distribuição da cobertura ofensiva"
                className="flex h-2 w-full overflow-hidden rounded-full bg-slate-100"
              >
                {offSeCount > 0 && (
                  <div
                    className="h-full bg-emerald-500 transition-all duration-150"
                    style={{
                      width: `${(offSeCount / totalOffenseTypes) * 100}%`,
                    }}
                  />
                )}
                {offNeutralCount > 0 && (
                  <div
                    className="h-full bg-slate-300 transition-all duration-150"
                    style={{
                      width: `${(offNeutralCount / totalOffenseTypes) * 100}%`,
                    }}
                  />
                )}
                {offResistCount > 0 && (
                  <div
                    className="h-full bg-amber-400 transition-all duration-150"
                    style={{
                      width: `${(offResistCount / totalOffenseTypes) * 100}%`,
                    }}
                  />
                )}
                {offImmuneCount > 0 && (
                  <div
                    className="h-full bg-red-600 transition-all duration-150"
                    style={{
                      width: `${(offImmuneCount / totalOffenseTypes) * 100}%`,
                    }}
                  />
                )}
              </div>
            )}

            {/* Breakdown Panel */}
            {selectedTypes.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/50 px-4 py-7 text-center text-xs text-slate-600">
                Selecione 1 ou 2 tipos acima (ou um Pokémon do seu time / chefe)
                para calcular os multiplicadores na hora.
              </div>
            ) : mode === 'defense' ? (
              <div className="space-y-4">
                <div
                  className={`overflow-hidden rounded-xl border ${
                    isVibrant
                      ? 'border-2 border-slate-900/15'
                      : 'border-slate-200'
                  } bg-white divide-y divide-slate-100`}
                >
                  {activeDefenseBuckets.map((bucket) => (
                    <div
                      key={bucket.key}
                      className={`grid grid-cols-1 sm:grid-cols-[164px_1fr_auto] items-start sm:items-center gap-2 sm:gap-4 px-4 py-3 ${bucket.cfg.rowTint}`}
                    >
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span
                          className={`inline-flex h-6 w-9 items-center justify-center rounded-md font-mono tabular-nums text-xs font-bold shrink-0 ${bucket.cfg.multBadge}`}
                        >
                          {bucket.cfg.mult}
                        </span>
                        <span
                          className={`text-xs font-bold ${bucket.cfg.labelText}`}
                        >
                          {bucket.cfg.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {bucket.items.map((t) => (
                          <PokemonTypeBadge
                            key={`${bucket.key}-${t}`}
                            type={t}
                            size="sm"
                          />
                        ))}
                      </div>

                      <span className="hidden sm:inline-block font-mono tabular-nums text-xs font-semibold text-slate-500">
                        {bucket.items.length}
                      </span>
                    </div>
                  ))}

                  {defensiveAnalysis.neutral.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-[164px_1fr_auto] items-start sm:items-center gap-2 sm:gap-4 px-4 py-2.5 bg-white">
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="inline-flex h-6 w-9 items-center justify-center rounded-md bg-slate-100 font-mono tabular-nums text-xs font-semibold text-slate-600 shrink-0">
                          1×
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          Neutro
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {defensiveAnalysis.neutral.map((t) => (
                          <PokemonTypeBadge
                            key={`def-neutral-${t}`}
                            type={t}
                            variant="neutral"
                            size="sm"
                          />
                        ))}
                      </div>
                      <span className="hidden sm:inline-block font-mono tabular-nums text-xs text-slate-400">
                        {defensiveAnalysis.neutral.length}
                      </span>
                    </div>
                  )}
                </div>

                {/* Team STAB Answers */}
                {teamSpecies.length > 0 && (
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between border-t border-slate-100 pt-3 text-xs">
                    <span className="font-semibold text-slate-700 shrink-0">
                      Seu time responde com:
                    </span>
                    {teamAttackers.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono tabular-nums">
                        {teamAttackers.map((att) => (
                          <span
                            key={`team-att-${att.pokemonId}`}
                            className="inline-flex items-center gap-1.5 font-semibold text-slate-900"
                          >
                            <PokemonTypeIcon type={att.attackType} size={16} />
                            <span>{att.name}</span>
                            <span
                              className={
                                att.multiplier >= 4
                                  ? 'font-bold text-red-700'
                                  : 'text-emerald-700'
                              }
                            >
                              {TYPE_LABEL_PT[att.attackType]}{' '}
                              {formatMultiplier(att.multiplier)}
                            </span>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="font-medium text-amber-800">
                        Sem STAB 2×+ no time atual contra {summaryTypesText}.
                      </span>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div
                  className={`overflow-hidden rounded-xl border ${
                    isVibrant
                      ? 'border-2 border-slate-900/15'
                      : 'border-slate-200'
                  } bg-white divide-y divide-slate-100`}
                >
                  {/* Super Effective */}
                  <div className="grid grid-cols-1 sm:grid-cols-[164px_1fr_auto] items-start sm:items-center gap-2 sm:gap-4 px-4 py-3 bg-emerald-50/35">
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="inline-flex h-6 w-9 items-center justify-center rounded-md bg-emerald-600 font-mono tabular-nums text-xs font-bold text-white shrink-0">
                        2×
                      </span>
                      <span className="text-xs font-bold text-emerald-950">
                        Super efetivo
                      </span>
                    </div>
                    {offensiveAnalysis.superEffective.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        Nenhum tipo puro recebe dano super efetivo.
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {offensiveAnalysis.superEffective.map((t) => (
                          <PokemonTypeBadge
                            key={`off-se-${t}`}
                            type={t}
                            size="sm"
                          />
                        ))}
                      </div>
                    )}
                    <span className="hidden sm:inline-block font-mono tabular-nums text-xs font-semibold text-emerald-700">
                      {offSeCount}/{totalOffenseTypes}
                    </span>
                  </div>

                  {/* Neutral */}
                  <div className="grid grid-cols-1 sm:grid-cols-[164px_1fr_auto] items-start sm:items-center gap-2 sm:gap-4 px-4 py-2.5 bg-white">
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="inline-flex h-6 w-9 items-center justify-center rounded-md bg-slate-100 font-mono tabular-nums text-xs font-semibold text-slate-600 shrink-0">
                        1×
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        Neutro
                      </span>
                    </div>
                    {offensiveAnalysis.neutral.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {offensiveAnalysis.neutral.map((t) => (
                          <PokemonTypeBadge
                            key={`off-neutral-${t}`}
                            type={t}
                            variant="neutral"
                            size="sm"
                          />
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500">Nenhum</p>
                    )}
                    <span className="hidden sm:inline-block font-mono tabular-nums text-xs text-slate-400">
                      {offNeutralCount}
                    </span>
                  </div>

                  {/* Resisted by all */}
                  {offResistCount > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-[164px_1fr_auto] items-start sm:items-center gap-2 sm:gap-4 px-4 py-2.5 bg-amber-50/35">
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="inline-flex h-6 w-9 items-center justify-center rounded-md bg-amber-500 font-mono tabular-nums text-xs font-bold text-white shrink-0">
                          ½×
                        </span>
                        <span className="text-xs font-bold text-amber-950">
                          Resistido
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {offensiveAnalysis.notVeryEffective.map((t) => (
                          <PokemonTypeBadge
                            key={`off-res-${t}`}
                            type={t}
                            variant="amber"
                            size="sm"
                          />
                        ))}
                      </div>
                      <span className="hidden sm:inline-block font-mono tabular-nums text-xs font-semibold text-amber-700">
                        {offResistCount}
                      </span>
                    </div>
                  )}

                  {/* Immune to all */}
                  {offImmuneCount > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-[164px_1fr_auto] items-start sm:items-center gap-2 sm:gap-4 px-4 py-2.5 bg-red-50/40">
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="inline-flex h-6 w-9 items-center justify-center rounded-md bg-red-700 font-mono tabular-nums text-xs font-bold text-white shrink-0">
                          0×
                        </span>
                        <span className="text-xs font-bold text-red-950">
                          Imune
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {offensiveAnalysis.immune.map((t) => (
                          <PokemonTypeBadge
                            key={`off-imm-${t}`}
                            type={t}
                            variant="danger"
                            size="sm"
                          />
                        ))}
                      </div>
                      <span className="hidden sm:inline-block font-mono tabular-nums text-xs font-semibold text-red-700">
                        {offImmuneCount}
                      </span>
                    </div>
                  )}
                </div>

                {/* Boss Impact */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-900">
                      Chefes vulneráveis a {summaryTypesText}
                    </span>
                    <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-500">
                      {bossMatches.length}/{gymChapters.length} marcos
                    </span>
                  </div>

                  {bossMatches.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      Nenhum Pokémon de chefe sofre dano 2× ou 4× dos tipos
                      escolhidos.
                    </p>
                  ) : (
                    <div
                      className={`overflow-hidden rounded-xl border ${
                        isVibrant
                          ? 'border-2 border-slate-900/15'
                          : 'border-slate-200'
                      } bg-white divide-y divide-slate-100`}
                    >
                      {bossMatches.map((boss) => (
                        <div
                          key={`off-boss-${boss.chapterId}`}
                          className="px-4 py-2.5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xs"
                        >
                          <div className="min-w-0">
                            <span className="font-semibold text-slate-900">
                              Cap. {boss.chapterNumber} · {boss.leader}
                            </span>
                            <span className="ml-2 font-mono tabular-nums text-[11px] text-slate-500">
                              Nv. {boss.recommendedLevel} ·{' '}
                              {boss.hitEnemies.length}/{boss.totalEnemies} alvos
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono tabular-nums text-[11px]">
                            {boss.hitEnemies.map((enemy, idx) => (
                              <span
                                key={`${boss.chapterId}-${enemy.name}-${idx}`}
                                className={`inline-flex items-center gap-1 ${
                                  enemy.bestMultiplier >= 4
                                    ? 'font-bold text-red-700'
                                    : 'font-semibold text-emerald-700'
                                }`}
                              >
                                <PokemonTypeIcon
                                  type={enemy.bestAttackType}
                                  size={14}
                                />
                                <span>
                                  {enemy.name} (
                                  {TYPE_LABEL_PT[enemy.bestAttackType]}{' '}
                                  {formatMultiplier(enemy.bestMultiplier)})
                                </span>
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
