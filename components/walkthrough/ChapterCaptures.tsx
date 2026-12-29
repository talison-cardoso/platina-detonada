'use client';

import { Check, ChevronDown, CircleDot } from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import PokemonTypeBadge from '@/components/PokemonTypeBadge';
import { normalizeTypeList } from '@/lib/pokemon-types';
import type { adaptEncounterForGame } from '@/lib/version-adapter';
import type { SpriteStyle } from '@/lib/types';
import type { useAppTheme } from '@/hooks/useAppTheme';
import type { useCollapsibleSections } from '@/hooks/useCollapsibleSections';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];
type CollapsibleState = ReturnType<typeof useCollapsibleSections>;
type AdaptedEncounter = ReturnType<typeof adaptEncounterForGame>;

interface ChapterCapturesProps {
  chapterId: string;
  adaptedEncounters: AdaptedEncounter[];
  priorityEncounters: AdaptedEncounter[];
  visibleEncounters: AdaptedEncounter[];
  captureFilter: 'todas' | 'prioritarias';
  onSetCaptureFilter: (filter: 'todas' | 'prioritarias') => void;
  caughtPokemonIds: number[];
  onToggleCaught: (pokemonId: number) => void;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  isOpen: CollapsibleState['isOpen'];
  toggle: CollapsibleState['toggle'];
  compactMode: boolean;
  expertMode: boolean;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function ChapterCaptures({
  chapterId,
  adaptedEncounters,
  priorityEncounters,
  visibleEncounters,
  captureFilter,
  onSetCaptureFilter,
  caughtPokemonIds,
  onToggleCaught,
  showPokemonSprites,
  spriteStyle,
  isOpen,
  toggle,
  compactMode,
  expertMode,
  isVibrant,
  tokens,
}: ChapterCapturesProps) {
  if (adaptedEncounters.length === 0) return null;

  return (
    <div className={`overflow-hidden ${tokens.surfaces.card}`}>
      <div
        className={`flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between ${
          isOpen('captures') ? tokens.surfaces.headerBand : ''
        } ${compactMode ? 'px-4 py-3' : 'px-5 py-4 sm:px-6'}`}
      >
        <button
          type="button"
          onClick={() => toggle('captures')}
          aria-expanded={isOpen('captures')}
          className="flex w-full sm:flex-1 items-center justify-between gap-3 text-left min-w-0 group rounded-lg select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
        >
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={
                isVibrant
                  ? tokens.badges.iconWrapBlue
                  : 'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600'
              }
            >
              <CircleDot className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                Capturas deste capítulo ({adaptedEncounters.length})
              </h3>
              {isOpen('captures') && (
                <p className="mt-0.5 text-xs text-slate-500">
                  Inclui todas as espécies capturáveis e trocas desta
                  etapa para completar a Pokédex.
                </p>
              )}
            </div>
          </div>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
              isOpen('captures') ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {isOpen('captures') &&
          priorityEncounters.length > 0 &&
          priorityEncounters.length < adaptedEncounters.length && (
            <div
              role="group"
              aria-label="Filtrar capturas do capítulo"
              className={
                isVibrant
                  ? `${tokens.controls.segmentedTrack} self-start sm:self-auto shrink-0 text-xs`
                  : 'inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-slate-50/90 p-1 self-start sm:self-auto shrink-0 text-xs'
              }
            >
              <button
                type="button"
                onClick={() => onSetCaptureFilter('todas')}
                className={
                  isVibrant
                    ? `rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        captureFilter === 'todas'
                          ? tokens.controls.segmentedActiveAlt
                          : tokens.controls.segmentedInactive
                      }`
                    : `rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        captureFilter === 'todas'
                          ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                          : 'border-transparent text-slate-600 hover:text-slate-900'
                      }`
                }
              >
                Todas ({adaptedEncounters.length})
              </button>
              <button
                type="button"
                onClick={() => onSetCaptureFilter('prioritarias')}
                className={
                  isVibrant
                    ? `rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        captureFilter === 'prioritarias'
                          ? tokens.controls.segmentedActiveAlt
                          : tokens.controls.segmentedInactive
                      }`
                    : `rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        captureFilter === 'prioritarias'
                          ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                          : 'border-transparent text-slate-600 hover:text-slate-900'
                      }`
                }
              >
                Prioritárias ({priorityEncounters.length})
              </button>
            </div>
          )}
      </div>

      {isOpen('captures') &&
        (isVibrant ? (
          <div
            className={`grid grid-cols-1 xl:grid-cols-2 ${
              compactMode ? 'gap-2.5 p-3.5' : 'gap-3 p-4 sm:p-5'
            }`}
          >
            {visibleEncounters.map((enc) => {
              const isCaught = caughtPokemonIds.includes(enc.pokemonId);
              const parsedTypes = normalizeTypeList(enc.types);
              const isImportant =
                enc.priority === 'lendario' ||
                enc.priority === 'essencial';
              const isRare = enc.priority === 'raro';

              return (
                <div
                  key={`vib-${chapterId}-${enc.pokemonId}-${enc.location}`}
                  className={`flex flex-col justify-between gap-2 rounded-xl p-3 transition-colors ${
                    isCaught
                      ? 'border-2 border-emerald-700 bg-emerald-50/35'
                      : isImportant
                      ? 'border-2 border-red-300 bg-red-50/25'
                      : isRare
                      ? 'border-2 border-amber-400 bg-amber-50/40'
                      : 'border border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <PokemonSprite
                        pokemonId={enc.pokemonId}
                        name={enc.name}
                        enabled={showPokemonSprites}
                        styleMode={spriteStyle}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-mono tabular-nums text-[11px] text-slate-400">
                            #{String(enc.pokemonId).padStart(3, '0')}
                          </span>
                          <span className="font-display font-bold text-sm text-slate-900 truncate">
                            {enc.name}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-1">
                          {parsedTypes.length > 0
                            ? parsedTypes.map((t) => (
                                <PokemonTypeBadge
                                  key={t}
                                  type={t}
                                  size="xs"
                                />
                              ))
                            : enc.types.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                                >
                                  {t}
                                </span>
                              ))}
                          {enc.priority === 'lendario' && (
                            <span className="rounded-md border border-amber-300 bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                              Lendário
                            </span>
                          )}
                          {enc.priority === 'essencial' && (
                            <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                              Essencial
                            </span>
                          )}
                          {enc.priority === 'raro' && (
                            <span className="rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                              Raro
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleCaught(enc.pokemonId)}
                      className={`inline-flex items-center gap-1 rounded-full border-2 px-3.5 py-1 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        isCaught
                          ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                          : 'border-slate-900 bg-red-700 text-white hover:bg-red-800'
                      }`}
                    >
                      {isCaught && (
                        <Check
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      )}
                      <span>{isCaught ? 'Capturado' : 'Capturar'}</span>
                    </button>
                  </div>

                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 rounded-lg border border-slate-200/80 bg-slate-50/90 px-2.5 py-1.5 text-[11px]">
                    <span className="font-medium text-slate-700 sm:truncate">
                      {enc.location} · {enc.method}
                    </span>
                    <span className="font-mono tabular-nums font-bold text-blue-700 whitespace-nowrap shrink-0">
                      {enc.levelRange} · {enc.rate}
                    </span>
                  </div>

                  {!expertMode && (
                    <p className="text-xs text-slate-600 leading-snug">
                      {enc.beginnerTip}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <>
            {/* Mobile View */}
            <div className="divide-y divide-slate-100 md:hidden">
              {visibleEncounters.map((enc) => {
                const isCaught = caughtPokemonIds.includes(enc.pokemonId);
                const parsedTypes = normalizeTypeList(enc.types);

                return (
                  <div
                    key={`mob-${chapterId}-${enc.pokemonId}-${enc.location}`}
                    className={
                      compactMode ? 'p-3.5 space-y-2' : 'p-4 space-y-2.5'
                    }
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <PokemonSprite
                          pokemonId={enc.pokemonId}
                          name={enc.name}
                          enabled={showPokemonSprites}
                          styleMode={spriteStyle}
                          size={compactMode ? 'sm' : 'md'}
                        />
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-mono tabular-nums text-xs text-slate-400">
                              #{String(enc.pokemonId).padStart(3, '0')}
                            </span>
                            <span className="font-semibold text-sm text-slate-900 truncate">
                              {enc.name}
                            </span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-1">
                            {parsedTypes.length > 0
                              ? parsedTypes.map((t) => (
                                  <PokemonTypeBadge
                                    key={t}
                                    type={t}
                                    size="xs"
                                  />
                                ))
                              : enc.types.map((t) => (
                                  <span
                                    key={t}
                                    className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                                  >
                                    {t}
                                  </span>
                                ))}
                            {enc.priority === 'lendario' && (
                              <span className="rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                                Lendário
                              </span>
                            )}
                            {enc.priority === 'essencial' && (
                              <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
                                Essencial
                              </span>
                            )}
                            {enc.priority === 'raro' && (
                              <span className="rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                                Raro
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleCaught(enc.pokemonId)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          isCaught
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            : 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {isCaught && (
                          <Check
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        )}
                        <span>{isCaught ? 'Capturado' : 'Capturar'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 leading-snug">
                      {enc.location} · {enc.method} ·{' '}
                      <span className="font-mono tabular-nums text-slate-700">
                        {enc.levelRange}
                      </span>{' '}
                      ({enc.rate})
                    </p>
                    {!expertMode && (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {enc.beginnerTip}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-white text-xs font-medium text-slate-400">
                    <th className="py-2.5 pl-6 pr-3 font-medium">
                      Pokémon
                    </th>
                    <th className="py-2.5 px-3 font-medium">
                      Local &amp; Método
                    </th>
                    <th className="py-2.5 px-3 font-medium">
                      Nível / Taxa
                    </th>
                    {!expertMode && (
                      <th className="py-2.5 px-3 font-medium">
                        Dica de captura
                      </th>
                    )}
                    <th className="py-2.5 pl-3 pr-6 text-right font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {visibleEncounters.map((enc) => {
                    const isCaught = caughtPokemonIds.includes(
                      enc.pokemonId
                    );
                    const parsedTypes = normalizeTypeList(enc.types);
                    const cellPad = compactMode ? 'py-2.5' : 'py-3.5';

                    return (
                      <tr
                        key={`${chapterId}-${enc.pokemonId}-${enc.location}`}
                        className="hover:bg-slate-50/60 transition-colors"
                      >
                        <td className={`${cellPad} pl-6 pr-3 align-middle`}>
                          <div className="flex items-center gap-3">
                            <PokemonSprite
                              pokemonId={enc.pokemonId}
                              name={enc.name}
                              enabled={showPokemonSprites}
                              styleMode={spriteStyle}
                              size={compactMode ? 'sm' : 'md'}
                            />
                            <div>
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-mono tabular-nums text-xs text-slate-400">
                                  #{String(enc.pokemonId).padStart(3, '0')}
                                </span>
                                <span className="font-semibold text-sm text-slate-900">
                                  {enc.name}
                                </span>
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-1">
                                {parsedTypes.length > 0
                                  ? parsedTypes.map((t) => (
                                      <PokemonTypeBadge
                                        key={t}
                                        type={t}
                                        size="xs"
                                      />
                                    ))
                                  : enc.types.map((t) => (
                                      <span
                                        key={t}
                                        className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                                      >
                                        {t}
                                      </span>
                                    ))}
                                {enc.priority === 'lendario' && (
                                  <span className="rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                                    Lendário
                                  </span>
                                )}
                                {enc.priority === 'essencial' && (
                                  <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
                                    Essencial
                                  </span>
                                )}
                                {enc.priority === 'raro' && (
                                  <span className="rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                                    Raro
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td
                          className={`${cellPad} px-3 align-middle text-slate-700`}
                        >
                          <p className="font-semibold text-xs sm:text-sm text-slate-900">
                            {enc.location}
                          </p>
                          <p className="text-xs text-slate-500">
                            {enc.method}
                          </p>
                        </td>
                        <td
                          className={`${cellPad} px-3 align-middle font-mono tabular-nums text-xs whitespace-nowrap`}
                        >
                          <p className="font-semibold text-slate-800">
                            {enc.levelRange}
                          </p>
                          <p className="text-slate-500">{enc.rate}</p>
                        </td>
                        {!expertMode && (
                          <td
                            className={`${cellPad} px-3 align-middle text-xs leading-relaxed text-slate-600 max-w-xs`}
                          >
                            {enc.beginnerTip}
                          </td>
                        )}
                        <td
                          className={`${cellPad} pl-3 pr-6 align-middle text-right`}
                        >
                          <button
                            type="button"
                            onClick={() => onToggleCaught(enc.pokemonId)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                              isCaught
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                : 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800'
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
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        ))}
    </div>
  );
}
