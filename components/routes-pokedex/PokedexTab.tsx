'use client';

import { ArrowRight, Check, ChevronDown, Sparkles } from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import PokemonTypeBadge from '@/components/PokemonTypeBadge';
import { useAppTheme } from '@/hooks/useAppTheme';
import { getNodeExclusivityNote, PokedexFamily } from '@/data/pokedex-data';
import { analyzeDefensiveMatchups, TYPE_LABEL_PT } from '@/lib/pokemon-types';
import { SpriteStyle } from '@/lib/types';
import { PokedexStats } from './types';

interface PokedexTabProps {
  tokens: ReturnType<typeof useAppTheme>['tokens'];
  isVibrant: boolean;
  compactMode: boolean;
  activeGameId: string;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  isRby: boolean;
  isGen6: boolean;
  filteredPokedexFamilies: PokedexFamily[];
  openDexFamiliesCount: number;
  pokedexStats: PokedexStats;
  caughtPokemonIds: number[];
  evolvedPokemonIds: number[];
  expandedDexWeaknessIds: number[];
  toggleDexWeakness: (pokemonId: number) => void;
  onToggleCaught: (pokemonId: number) => void;
  onToggleEvolved: (pokemonId: number) => void;
  onTogglePokedexFamily: (baseIds: number[], evolvedIds: number[]) => void;
  isOpen: (id: string) => boolean;
  toggle: (id: string) => void;
  setAll: (ids: string[], open: boolean) => void;
  onClearFilters: () => void;
}

export default function PokedexTab({
  tokens,
  isVibrant,
  compactMode,
  activeGameId,
  showPokemonSprites,
  spriteStyle,
  isRby,
  isGen6,
  filteredPokedexFamilies,
  openDexFamiliesCount,
  pokedexStats,
  caughtPokemonIds,
  evolvedPokemonIds,
  expandedDexWeaknessIds,
  toggleDexWeakness,
  onToggleCaught,
  onToggleEvolved,
  onTogglePokedexFamily,
  isOpen,
  toggle,
  setAll,
  onClearFilters,
}: PokedexTabProps) {
  if (filteredPokedexFamilies.length === 0) {
    return (
      <div className={`${tokens.surfaces.card} p-8 text-center`}>
        <p className="font-display text-base font-semibold text-slate-900">
          Nenhuma linha evolutiva encontrada
        </p>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Ajuste os filtros ou limpe o campo de busca para ver toda a
          Pokédex.
        </p>
        <button
          type="button"
          onClick={onClearFilters}
          className={
            isVibrant
              ? `mt-4 ${tokens.controls.buttonPwa}`
              : 'mt-4 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors'
          }
        >
          Limpar filtros
        </button>
      </div>
    );
  }

  if (isVibrant) {
    return (
      <div className={compactMode ? 'space-y-3' : 'space-y-3.5'}>
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
          <span className="font-semibold text-slate-700 tabular-nums">
            {filteredPokedexFamilies.length}{' '}
            {filteredPokedexFamilies.length === 1
              ? 'família evolutiva exibida'
              : 'famílias evolutivas exibidas'}{' '}
            · {openDexFamiliesCount}{' '}
            {openDexFamiliesCount === 1 ? 'expandida' : 'expandidas'}
          </span>
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setAll(
                  filteredPokedexFamilies.map((f) => `dex-${f.familyId}`),
                  true
                )
              }
              className="font-bold text-slate-700 hover:text-slate-950 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 rounded"
            >
              Expandir todas
            </button>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <button
              type="button"
              onClick={() =>
                setAll(
                  filteredPokedexFamilies.map((f) => `dex-${f.familyId}`),
                  false
                )
              }
              className="font-semibold text-slate-500 hover:text-slate-950 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 rounded"
            >
              Minimizar todas
            </button>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 xl:grid-cols-2 ${
            compactMode ? 'gap-3' : 'gap-4'
          }`}
        >
          {filteredPokedexFamilies.map((fam) => {
            const baseIds = fam.nodes
              .filter((n) => !n.evolvesFrom)
              .map((n) => n.pokemonId);
            const evolvedIds = fam.nodes
              .filter((n) => Boolean(n.evolvesFrom))
              .map((n) => n.pokemonId);
            const caughtInFam = fam.nodes.filter((n) =>
              caughtPokemonIds.includes(n.pokemonId)
            ).length;
            const allFamCaught = caughtInFam === fam.nodes.length;
            const allFamEvolvedMarked = evolvedIds.every((id) =>
              evolvedPokemonIds.includes(id)
            );
            const isFamComplete = allFamCaught && allFamEvolvedMarked;
            const hasPendingEvolution =
              caughtInFam > 0 &&
              evolvedIds.some((id) => !caughtPokemonIds.includes(id));

            const famSectionId = `dex-${fam.familyId}`;
            const open = isOpen(famSectionId);
            const isWideFamily = fam.nodes.length > 3;
            const stageGridCols =
              fam.nodes.length === 1
                ? 'grid-cols-1'
                : fam.nodes.length === 2
                ? 'grid-cols-1 sm:grid-cols-2'
                : isWideFamily
                ? 'grid-cols-1 sm:grid-cols-3 lg:grid-cols-4'
                : 'grid-cols-1 sm:grid-cols-3';

            const leadNode = fam.nodes[0];

            return (
              <section
                key={fam.familyId}
                className={`${tokens.surfaces.card} ${
                  open && isWideFamily ? 'xl:col-span-2' : ''
                } ${compactMode ? 'p-3.5' : 'p-4'}`}
              >
                <div
                  className={`flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between ${
                    open ? 'mb-3' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(famSectionId)}
                    aria-expanded={open}
                    className="flex flex-1 items-center justify-between sm:justify-start gap-2 min-w-0 text-left rounded-lg -m-1 p-1 hover:bg-slate-50/80 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {!open && showPokemonSprites && leadNode && (
                        <PokemonSprite
                          pokemonId={leadNode.pokemonId}
                          name={leadNode.name}
                          enabled={showPokemonSprites}
                          styleMode={spriteStyle}
                          size="xs"
                          frameClassName={
                            isFamComplete
                              ? 'border-emerald-200 bg-emerald-50'
                              : caughtInFam > 0
                              ? 'border-red-200 bg-red-50/50'
                              : 'border-slate-200/90 bg-slate-50'
                          }
                        />
                      )}
                      <h2 className="font-display text-base font-bold text-slate-900 truncate">
                        {fam.title}
                      </h2>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                          isFamComplete
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : caughtInFam > 0
                            ? 'border-red-200 bg-red-50 text-red-700'
                            : 'border-slate-200 bg-slate-100 text-slate-600'
                        }`}
                      >
                        {open
                          ? `${caughtInFam}/${fam.nodes.length} na família`
                          : `${caughtInFam}/${fam.nodes.length}`}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {fam.nodes.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        onTogglePokedexFamily(baseIds, evolvedIds)
                      }
                      className={`self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-[11px] font-bold transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        isFamComplete
                          ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                          : hasPendingEvolution
                          ? 'border-blue-700 bg-blue-600 text-white hover:bg-blue-700'
                          : 'border-slate-900 bg-white text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      {isFamComplete ? (
                        <>
                          <Check className="h-3 w-3" aria-hidden="true" />
                          <span>Família completa</span>
                        </>
                      ) : hasPendingEvolution ? (
                        <>
                          <Sparkles
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                          <span>Evoluir pendentes</span>
                        </>
                      ) : (
                        <span>Marcar família</span>
                      )}
                    </button>
                  )}
                </div>

                {open && (
                  <div
                    className={`grid ${stageGridCols} ${
                      compactMode ? 'gap-2' : 'gap-2.5'
                    }`}
                  >
                    {fam.nodes.map((node) => {
                      const isEvolvedStage = Boolean(node.evolvesFrom);
                      const isCaught = caughtPokemonIds.includes(
                        node.pokemonId
                      );
                      const isEvolvedMarked = evolvedPokemonIds.includes(
                        node.pokemonId
                      );
                      const prevName = node.evolvesFrom
                        ? pokedexStats.nameById.get(node.evolvesFrom)
                        : undefined;
                      const exclusivityNote = getNodeExclusivityNote(
                        node,
                        activeGameId
                      );
                      const isSingleRowCard = fam.nodes.length === 1;
                      const weaknessExpanded = expandedDexWeaknessIds.includes(
                        node.pokemonId
                      );
                      const defBreakdown = weaknessExpanded
                        ? analyzeDefensiveMatchups(node.types, {
                            isGen1: isRby,
                            isGen6,
                          })
                        : null;

                      const renderActionButton = (fullWidthDesktop: boolean) => {
                        const widthCls = fullWidthDesktop
                          ? 'w-auto sm:w-full'
                          : 'w-auto';
                        if (isEvolvedStage) {
                          if (isEvolvedMarked) {
                            return (
                              <button
                                type="button"
                                onClick={() =>
                                  onToggleEvolved(node.pokemonId)
                                }
                                className={`inline-flex ${widthCls} items-center justify-center gap-1 rounded-full border-2 border-indigo-800 bg-indigo-700 px-3 py-1 text-[11px] font-bold text-white hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1`}
                              >
                                <Check
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                                <span>Evoluído</span>
                              </button>
                            );
                          }
                          if (isCaught) {
                            return (
                              <button
                                type="button"
                                onClick={() => onToggleCaught(node.pokemonId)}
                                className={`inline-flex ${widthCls} items-center justify-center gap-1 rounded-full border-2 border-emerald-800 bg-emerald-700 px-3 py-1 text-[11px] font-bold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1`}
                              >
                                <Check
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                                <span>Capturado</span>
                              </button>
                            );
                          }
                          return (
                            <button
                              type="button"
                              onClick={() => onToggleEvolved(node.pokemonId)}
                              className={`inline-flex ${widthCls} items-center justify-center gap-1 rounded-full border-2 border-slate-900 bg-blue-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1`}
                            >
                              <Sparkles
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              <span>Marcar evolução</span>
                            </button>
                          );
                        }

                        return (
                          <button
                            type="button"
                            onClick={() => onToggleCaught(node.pokemonId)}
                            className={`inline-flex ${widthCls} items-center justify-center gap-1 rounded-full border-2 px-3 py-1 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                              isCaught
                                ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                                : 'border-slate-900 bg-red-700 text-white hover:bg-red-800'
                            }`}
                          >
                            {isCaught && (
                              <Check
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            )}
                            <span>{isCaught ? 'Capturado' : 'Capturar'}</span>
                          </button>
                        );
                      };

                      return (
                        <div
                          key={node.pokemonId}
                          className={`rounded-xl transition-colors ${
                            compactMode ? 'p-2.5' : 'p-3'
                          } ${
                            isEvolvedMarked
                              ? 'border-2 border-indigo-700 bg-indigo-50/45'
                              : isCaught
                              ? 'border-2 border-emerald-700 bg-emerald-50/45'
                              : 'border border-slate-200 bg-slate-50/55'
                          } flex flex-col justify-between gap-2.5`}
                        >
                          {isSingleRowCard ? (
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3 min-w-0">
                                <PokemonSprite
                                  pokemonId={node.pokemonId}
                                  name={node.name}
                                  enabled={showPokemonSprites}
                                  styleMode={spriteStyle}
                                  size="sm"
                                />
                                <div className="min-w-0">
                                  <div className="flex items-baseline gap-1.5">
                                    <span className="font-mono tabular-nums text-[11px] text-slate-400">
                                      #{String(node.pokemonId).padStart(3, '0')}
                                    </span>
                                    <span className="font-display font-bold text-sm text-slate-900 truncate">
                                      {node.name}
                                    </span>
                                  </div>
                                  <div className="mt-1 flex flex-wrap items-center gap-1">
                                    {node.types.map((t) => (
                                      <PokemonTypeBadge
                                        key={t}
                                        type={t}
                                        size="xs"
                                      />
                                    ))}
                                    <button
                                      type="button"
                                      aria-expanded={weaknessExpanded}
                                      onClick={() =>
                                        toggleDexWeakness(node.pokemonId)
                                      }
                                      className="rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-700 transition-colors whitespace-nowrap"
                                    >
                                      {weaknessExpanded
                                        ? 'Ocultar fraquezas'
                                        : 'Fraquezas'}
                                    </button>
                                    {exclusivityNote && (
                                      <span className="text-[11px] font-medium text-amber-700">
                                        · {exclusivityNote}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                              {renderActionButton(false)}
                            </div>
                          ) : (
                            <>
                              <div className="flex items-center justify-between gap-2.5 sm:flex-col sm:items-stretch sm:justify-between flex-1">
                                {/* Mobile row / Desktop centered top */}
                                <div className="flex items-center gap-2.5 min-w-0 sm:flex-col sm:items-center sm:text-center sm:gap-1.5">
                                  <div className="hidden sm:flex w-full items-center justify-between text-[11px]">
                                    <span className="font-mono tabular-nums text-slate-400">
                                      #{String(node.pokemonId).padStart(3, '0')}
                                    </span>
                                    {isEvolvedMarked ? (
                                      <span
                                        className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-white"
                                        aria-label="Evoluído"
                                      >
                                        <Sparkles
                                          className="h-2.5 w-2.5"
                                          aria-hidden="true"
                                        />
                                      </span>
                                    ) : isCaught ? (
                                      <span
                                        className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white"
                                        aria-label="Capturado"
                                      >
                                        <Check
                                          className="h-2.5 w-2.5"
                                          aria-hidden="true"
                                        />
                                      </span>
                                    ) : (
                                      <span className="h-4" aria-hidden="true" />
                                    )}
                                  </div>

                                  <PokemonSprite
                                    pokemonId={node.pokemonId}
                                    name={node.name}
                                    enabled={showPokemonSprites}
                                    styleMode={spriteStyle}
                                    size="sm"
                                  />

                                  <div className="min-w-0 sm:w-full">
                                    <div className="flex items-baseline gap-1.5 sm:justify-center">
                                      <span className="font-mono tabular-nums text-[11px] text-slate-400 sm:hidden">
                                        #{String(node.pokemonId).padStart(3, '0')}
                                      </span>
                                      <span className="font-display font-bold text-sm text-slate-900 truncate">
                                        {node.name}
                                      </span>
                                    </div>

                                    <div className="mt-1 flex flex-wrap items-center gap-1 sm:justify-center">
                                      {node.types.map((t) => (
                                        <PokemonTypeBadge
                                          key={t}
                                          type={t}
                                          size="xs"
                                        />
                                      ))}
                                    </div>

                                    {isEvolvedStage && node.evolutionMethod ? (
                                      <p
                                        className="mt-1 text-[11px] font-semibold text-blue-700 truncate"
                                        title={`${
                                          prevName ? `De ${prevName} · ` : ''
                                        }${node.evolutionMethod}`}
                                      >
                                        → {node.evolutionMethod}
                                      </p>
                                    ) : exclusivityNote ? (
                                      <p
                                        className="mt-1 text-[11px] font-medium text-amber-700 truncate"
                                        title={exclusivityNote}
                                      >
                                        {exclusivityNote}
                                      </p>
                                    ) : (
                                      <p className="hidden sm:block mt-1 text-[11px] text-slate-500 truncate">
                                        Estágio inicial
                                      </p>
                                    )}

                                    {isEvolvedStage && exclusivityNote && (
                                      <p
                                        className="text-[10px] font-medium text-amber-700 truncate"
                                        title={exclusivityNote}
                                      >
                                        {exclusivityNote}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                <div className="shrink-0 sm:pt-1 space-y-1.5">
                                  {renderActionButton(true)}
                                  <button
                                    type="button"
                                    aria-expanded={weaknessExpanded}
                                    onClick={() =>
                                      toggleDexWeakness(node.pokemonId)
                                    }
                                    className="w-full rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-700 transition-colors whitespace-nowrap text-center block"
                                  >
                                    {weaknessExpanded
                                      ? 'Ocultar fraquezas'
                                      : 'Fraquezas'}
                                  </button>
                                </div>
                              </div>
                            </>
                          )}

                          {weaknessExpanded && defBreakdown && (
                            <div className="rounded-lg border border-slate-200/80 bg-white p-2 text-[10px] space-y-1 leading-relaxed">
                              {defBreakdown.quadWeak.length > 0 && (
                                <p className="font-mono font-bold text-red-700">
                                  4×:{' '}
                                  {defBreakdown.quadWeak
                                    .map((t) => TYPE_LABEL_PT[t])
                                    .join(', ')}
                                </p>
                              )}
                              {defBreakdown.weak.length > 0 && (
                                <p className="font-mono font-semibold text-orange-800">
                                  2×:{' '}
                                  {defBreakdown.weak
                                    .map((t) => TYPE_LABEL_PT[t])
                                    .join(', ')}
                                </p>
                              )}
                              {defBreakdown.immune.length > 0 && (
                                <p className="font-mono text-slate-600">
                                  0×:{' '}
                                  {defBreakdown.immune
                                    .map((t) => TYPE_LABEL_PT[t])
                                    .join(', ')}
                                </p>
                              )}
                              {(defBreakdown.resist.length > 0 ||
                                defBreakdown.quadResist.length > 0) && (
                                <p className="font-mono text-emerald-700">
                                  Resiste:{' '}
                                  {[
                                    ...defBreakdown.quadResist.map(
                                      (t) => `${TYPE_LABEL_PT[t]} (¼×)`
                                    ),
                                    ...defBreakdown.resist.map(
                                      (t) => `${TYPE_LABEL_PT[t]} (½×)`
                                    ),
                                  ].join(', ')}
                                </p>
                              )}
                            </div>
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
      </div>
    );
  }

  return (
    <div className={compactMode ? 'space-y-3' : 'space-y-4'}>
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
        <span className="tabular-nums">
          {filteredPokedexFamilies.length}{' '}
          {filteredPokedexFamilies.length === 1
            ? 'família evolutiva exibida'
            : 'famílias evolutivas exibidas'}{' '}
          · {openDexFamiliesCount}{' '}
          {openDexFamiliesCount === 1 ? 'expandida' : 'expandidas'}
        </span>
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setAll(
                filteredPokedexFamilies.map((f) => `dex-${f.familyId}`),
                true
              )
            }
            className="font-semibold text-slate-700 hover:text-slate-900 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 rounded"
          >
            Expandir todas
          </button>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <button
            type="button"
            onClick={() =>
              setAll(
                filteredPokedexFamilies.map((f) => `dex-${f.familyId}`),
                false
              )
            }
            className="font-medium text-slate-500 hover:text-slate-900 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 rounded"
          >
            Minimizar todas
          </button>
        </div>
      </div>

      {filteredPokedexFamilies.map((fam) => {
        const baseIds = fam.nodes
          .filter((n) => !n.evolvesFrom)
          .map((n) => n.pokemonId);
        const evolvedIds = fam.nodes
          .filter((n) => Boolean(n.evolvesFrom))
          .map((n) => n.pokemonId);
        const caughtInFam = fam.nodes.filter((n) =>
          caughtPokemonIds.includes(n.pokemonId)
        ).length;
        const allFamCaught = caughtInFam === fam.nodes.length;
        const allFamEvolvedMarked = evolvedIds.every((id) =>
          evolvedPokemonIds.includes(id)
        );
        const isFamComplete = allFamCaught && allFamEvolvedMarked;
        const hasPendingEvolution =
          caughtInFam > 0 &&
          evolvedIds.some((id) => !caughtPokemonIds.includes(id));

        const famSectionId = `dex-${fam.familyId}`;
        const open = isOpen(famSectionId);
        const leadNode = fam.nodes[0];

        return (
          <section
            key={fam.familyId}
            className={`${tokens.surfaces.card} overflow-hidden`}
          >
            <div
              className={`flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-between ${
                open ? tokens.surfaces.headerBand : ''
              } ${compactMode ? 'px-4 py-3' : 'px-5 py-3.5 sm:px-6'}`}
            >
              <button
                type="button"
                onClick={() => toggle(famSectionId)}
                aria-expanded={open}
                className="flex flex-1 items-center justify-between sm:justify-start gap-2.5 min-w-0 text-left rounded-lg -m-1 p-1 hover:bg-slate-50/80 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {!open && showPokemonSprites && leadNode && (
                    <PokemonSprite
                      pokemonId={leadNode.pokemonId}
                      name={leadNode.name}
                      enabled={showPokemonSprites}
                      styleMode={spriteStyle}
                      size="xs"
                      frameClassName={
                        isFamComplete
                          ? 'border-emerald-200 bg-emerald-50'
                          : caughtInFam > 0
                          ? 'border-red-200 bg-red-50/50'
                          : 'border-slate-200/90 bg-slate-50'
                      }
                    />
                  )}
                  <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 truncate">
                    {fam.title}
                  </h2>
                  <span
                    className={`font-mono tabular-nums text-xs shrink-0 ${
                      isFamComplete
                        ? 'font-semibold text-emerald-700'
                        : caughtInFam > 0
                        ? 'font-medium text-red-700'
                        : 'text-slate-500'
                    }`}
                  >
                    {open
                      ? `${caughtInFam}/${fam.nodes.length} na família`
                      : `${caughtInFam}/${fam.nodes.length}`}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    open ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {fam.nodes.length > 1 && (
                <button
                  type="button"
                  onClick={() => onTogglePokedexFamily(baseIds, evolvedIds)}
                  className={`self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                    isFamComplete
                      ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      : hasPendingEvolution
                      ? 'border border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {isFamComplete ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Família completa</span>
                    </>
                  ) : hasPendingEvolution ? (
                    <>
                      <Sparkles
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Evoluir pendentes</span>
                    </>
                  ) : (
                    <span>Marcar família</span>
                  )}
                </button>
              )}
            </div>

            {open && (
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${
                  compactMode ? 'gap-2.5 p-3.5' : 'gap-3.5 p-5 sm:px-6'
                }`}
              >
                {fam.nodes.map((node) => {
                  const isEvolvedStage = Boolean(node.evolvesFrom);
                  const isCaught = caughtPokemonIds.includes(node.pokemonId);
                  const isEvolvedMarked = evolvedPokemonIds.includes(
                    node.pokemonId
                  );
                  const prevName = node.evolvesFrom
                    ? pokedexStats.nameById.get(node.evolvesFrom)
                    : undefined;
                  const exclusivityNote = getNodeExclusivityNote(
                    node,
                    activeGameId
                  );
                  const weaknessExpanded = expandedDexWeaknessIds.includes(
                    node.pokemonId
                  );
                  const defBreakdown = weaknessExpanded
                    ? analyzeDefensiveMatchups(node.types, {
                        isGen1: isRby,
                        isGen6,
                      })
                    : null;

                  return (
                    <div
                      key={node.pokemonId}
                      className={`flex flex-col justify-between gap-3 rounded-xl transition-colors ${
                        compactMode ? 'p-3' : 'p-3.5'
                      } ${
                        isEvolvedMarked
                          ? 'border border-indigo-200 bg-indigo-50/35'
                          : isCaught
                          ? 'border border-emerald-200 bg-emerald-50/35'
                          : 'border border-slate-200/90 bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <PokemonSprite
                          pokemonId={node.pokemonId}
                          name={node.name}
                          enabled={showPokemonSprites}
                          styleMode={spriteStyle}
                          size={compactMode ? 'sm' : 'md'}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-mono tabular-nums text-xs text-slate-400">
                              #{String(node.pokemonId).padStart(3, '0')}
                            </span>
                            <span className="font-semibold text-sm text-slate-900 truncate">
                              {node.name}
                            </span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-1">
                            {node.types.map((t) => (
                              <PokemonTypeBadge
                                key={t}
                                type={t}
                                size="xs"
                              />
                            ))}
                          </div>

                          {isEvolvedStage && node.evolutionMethod && (
                            <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-indigo-700">
                              <ArrowRight
                                className="h-3 w-3 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="truncate">
                                {prevName ? `De ${prevName} · ` : ''}
                                {node.evolutionMethod}
                              </span>
                            </p>
                          )}

                          {exclusivityNote && (
                            <p className="mt-0.5 text-[11px] font-medium text-amber-700">
                              {exclusivityNote}
                            </p>
                          )}
                        </div>
                      </div>

                      {weaknessExpanded && defBreakdown && (
                        <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-2 text-[11px] space-y-1 leading-relaxed">
                          {defBreakdown.quadWeak.length > 0 && (
                            <p className="font-mono font-bold text-red-700">
                              4×:{' '}
                              {defBreakdown.quadWeak
                                .map((t) => TYPE_LABEL_PT[t])
                                .join(', ')}
                            </p>
                          )}
                          {defBreakdown.weak.length > 0 && (
                            <p className="font-mono font-semibold text-orange-800">
                              2×:{' '}
                              {defBreakdown.weak
                                .map((t) => TYPE_LABEL_PT[t])
                                .join(', ')}
                            </p>
                          )}
                          {defBreakdown.immune.length > 0 && (
                            <p className="font-mono text-slate-600">
                              0×:{' '}
                              {defBreakdown.immune
                                .map((t) => TYPE_LABEL_PT[t])
                                .join(', ')}
                            </p>
                          )}
                          {(defBreakdown.resist.length > 0 ||
                            defBreakdown.quadResist.length > 0) && (
                            <p className="font-mono text-emerald-700">
                              Resiste:{' '}
                              {[
                                ...defBreakdown.quadResist.map(
                                  (t) => `${TYPE_LABEL_PT[t]} (¼×)`
                                ),
                                ...defBreakdown.resist.map(
                                  (t) => `${TYPE_LABEL_PT[t]} (½×)`
                                ),
                              ].join(', ')}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          aria-expanded={weaknessExpanded}
                          onClick={() => toggleDexWeakness(node.pokemonId)}
                          className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
                        >
                          {weaknessExpanded ? 'Ocultar' : 'Fraquezas'}
                        </button>

                        <div className="flex-1">
                          {isEvolvedStage ? (
                            isEvolvedMarked ? (
                              <button
                                type="button"
                                onClick={() =>
                                  onToggleEvolved(node.pokemonId)
                                }
                                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 transition-colors"
                              >
                                <Sparkles
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Evoluído</span>
                              </button>
                            ) : isCaught ? (
                              <button
                                type="button"
                                onClick={() =>
                                  onToggleCaught(node.pokemonId)
                                }
                                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                              >
                                <Check
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Capturado</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  onToggleEvolved(node.pokemonId)
                                }
                                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                              >
                                <Sparkles
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Marcar evolução</span>
                              </button>
                            )
                          ) : (
                            <button
                              type="button"
                              onClick={() => onToggleCaught(node.pokemonId)}
                              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                isCaught
                                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                  : 'bg-slate-900 text-white hover:bg-slate-800'
                              }`}
                            >
                              {isCaught && (
                                <Check
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              )}
                              <span>
                                {isCaught ? 'Capturado' : 'Capturar'}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
