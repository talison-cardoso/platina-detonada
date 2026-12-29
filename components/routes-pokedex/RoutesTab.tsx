'use client';

import { Check, ChevronDown, Lightbulb } from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import PokemonTypeBadge from '@/components/PokemonTypeBadge';
import { useAppTheme } from '@/hooks/useAppTheme';
import { normalizeTypeList } from '@/lib/pokemon-types';
import { RouteGuideArea, SpriteStyle } from '@/lib/types';
import { getRegionBadgeClasses } from './helpers';

interface RoutesTabProps {
  tokens: ReturnType<typeof useAppTheme>['tokens'];
  isVibrant: boolean;
  compactMode: boolean;
  expertMode: boolean;
  filteredAreas: RouteGuideArea[];
  openAreasCount: number;
  caughtPokemonIds: number[];
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  onToggleCaught: (pokemonId: number) => void;
  isOpen: (id: string) => boolean;
  toggle: (id: string) => void;
  setAll: (ids: string[], open: boolean) => void;
  onClearFilters: () => void;
}

export default function RoutesTab({
  tokens,
  isVibrant,
  compactMode,
  expertMode,
  filteredAreas,
  openAreasCount,
  caughtPokemonIds,
  showPokemonSprites,
  spriteStyle,
  onToggleCaught,
  isOpen,
  toggle,
  setAll,
  onClearFilters,
}: RoutesTabProps) {
  if (filteredAreas.length === 0) {
    return (
      <div className={`${tokens.surfaces.card} p-8 text-center`}>
        <p className="font-display text-base font-semibold text-slate-900">
          Nenhum resultado encontrado
        </p>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Ajuste os filtros ou limpe o campo de busca para ver todas as rotas.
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
            {filteredAreas.length}{' '}
            {filteredAreas.length === 1 ? 'área exibida' : 'áreas exibidas'} ·{' '}
            {openAreasCount}{' '}
            {openAreasCount === 1 ? 'expandida' : 'expandidas'}
          </span>
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setAll(
                  filteredAreas.map((a) => `area-${a.id}`),
                  true
                )
              }
              className="font-bold text-slate-700 hover:text-slate-950 transition-colors"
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
                  filteredAreas.map((a) => `area-${a.id}`),
                  false
                )
              }
              className="font-semibold text-slate-500 hover:text-slate-950 transition-colors"
            >
              Minimizar todas
            </button>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 lg:grid-cols-2 ${
            compactMode ? 'gap-3' : 'gap-3.5'
          }`}
        >
          {filteredAreas.map((area) => {
            const areaSectionId = `area-${area.id}`;
            const open = isOpen(areaSectionId);
            const caughtInArea = area.encounters.filter((enc) =>
              caughtPokemonIds.includes(enc.pokemonId)
            ).length;
            const allInAreaCaught =
              area.encounters.length > 0 &&
              caughtInArea === area.encounters.length;

            return (
              <section
                key={area.id}
                className={`${tokens.surfaces.card} overflow-hidden ${
                  open ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(areaSectionId)}
                  aria-expanded={open}
                  className={`w-full text-left flex flex-col gap-1.5 hover:bg-slate-50/70 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600/70 ${
                    open
                      ? compactMode
                        ? 'px-4 py-3'
                        : 'px-4 py-3.5 sm:px-5'
                      : 'px-4 py-3'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold shrink-0 ${getRegionBadgeClasses(
                          area.regionGroup
                        )}`}
                      >
                        {area.regionGroup}
                      </span>
                      <span className="hidden sm:inline text-xs text-slate-500 truncate">
                        {area.unlockedAfter}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono tabular-nums text-[11px] font-bold whitespace-nowrap ${
                          allInAreaCaught
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : caughtInArea > 0
                            ? 'border-red-200 bg-red-50 text-red-700'
                            : 'border-slate-200 bg-slate-50 text-slate-600'
                        }`}
                      >
                        {open
                          ? `${caughtInArea}/${area.encounters.length} capturados`
                          : `${caughtInArea}/${area.encounters.length}`}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                          open ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="w-full min-w-0">
                    <h2
                      className={`font-display font-bold tracking-tight text-slate-900 ${
                        open
                          ? 'text-base sm:text-lg leading-snug'
                          : 'text-sm sm:text-base sm:truncate leading-snug'
                      }`}
                    >
                      {area.name}
                    </h2>
                    <p className="sm:hidden mt-0.5 text-xs text-slate-500 leading-snug">
                      {area.unlockedAfter}
                    </p>
                  </div>
                </button>

                {open && (
                  <div className="border-t border-slate-100">
                    {!expertMode && (
                      <div className="flex items-start gap-2 border-b border-slate-100 bg-blue-50/60 px-4 py-2.5 sm:px-5">
                        <Lightbulb
                          className="h-4 w-4 text-blue-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-xs text-slate-700 leading-snug">
                          {area.catchAdvice}
                        </p>
                      </div>
                    )}

                    <div
                      className={`grid grid-cols-1 lg:grid-cols-2 ${
                        compactMode
                          ? 'gap-2.5 p-3.5'
                          : 'gap-3 p-3.5 sm:p-4 sm:px-5'
                      }`}
                    >
                      {area.encounters.map((enc) => {
                        const isCaught = caughtPokemonIds.includes(
                          enc.pokemonId
                        );
                        const parsedTypes = normalizeTypeList(enc.types);
                        const isHighlightPriority =
                          enc.priority === 'lendario' ||
                          enc.priority === 'raro';

                        return (
                          <div
                            key={`${area.id}-${enc.pokemonId}-${enc.location}`}
                            className={`flex flex-col justify-between gap-2 rounded-xl p-3 transition-colors ${
                              isCaught
                                ? 'border-2 border-emerald-700 bg-emerald-50/35'
                                : isHighlightPriority
                                ? 'border-2 border-amber-400 bg-amber-50/45'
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
                                    {enc.priority === 'raro' && (
                                      <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                                        Raro
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => onToggleCaught(enc.pokemonId)}
                                className={`inline-flex items-center gap-1 rounded-full border-2 px-3.5 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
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
                                <span>
                                  {isCaught ? 'Capturado' : 'Capturar'}
                                </span>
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
          {filteredAreas.length}{' '}
          {filteredAreas.length === 1 ? 'área exibida' : 'áreas exibidas'} ·{' '}
          {openAreasCount}{' '}
          {openAreasCount === 1 ? 'expandida' : 'expandidas'}
        </span>
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setAll(
                filteredAreas.map((a) => `area-${a.id}`),
                true
              )
            }
            className="font-semibold text-slate-700 hover:text-slate-900 transition-colors"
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
                filteredAreas.map((a) => `area-${a.id}`),
                false
              )
            }
            className="font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            Minimizar todas
          </button>
        </div>
      </div>

      {filteredAreas.map((area) => {
        const areaSectionId = `area-${area.id}`;
        const open = isOpen(areaSectionId);
        const caughtInArea = area.encounters.filter((enc) =>
          caughtPokemonIds.includes(enc.pokemonId)
        ).length;
        const allInAreaCaught =
          area.encounters.length > 0 &&
          caughtInArea === area.encounters.length;

        return (
          <section
            key={area.id}
            className={`${tokens.surfaces.card} overflow-hidden`}
          >
            <button
              type="button"
              onClick={() => toggle(areaSectionId)}
              aria-expanded={open}
              className={`w-full text-left flex flex-col gap-1.5 hover:bg-slate-50/70 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600/70 ${
                compactMode ? 'px-4 py-3.5' : 'px-5 py-4 sm:px-6'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold shrink-0 ${getRegionBadgeClasses(
                      area.regionGroup
                    )}`}
                  >
                    {area.regionGroup}
                  </span>
                  <span className="hidden sm:inline text-xs text-slate-500 truncate">
                    {area.unlockedAfter}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-mono tabular-nums text-xs whitespace-nowrap ${
                      allInAreaCaught
                        ? 'font-semibold text-emerald-700'
                        : caughtInArea > 0
                        ? 'font-semibold text-red-600'
                        : 'text-slate-500'
                    }`}
                  >
                    {caughtInArea}/{area.encounters.length} capturados
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      open ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="w-full min-w-0">
                <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 leading-snug">
                  {area.name}
                </h2>
                <p className="sm:hidden mt-0.5 text-xs text-slate-500 leading-snug">
                  {area.unlockedAfter}
                </p>
              </div>
            </button>

            {open && (
              <div className="border-t border-slate-100">
                {!expertMode && (
                  <div
                    className={`flex items-start gap-2.5 ${tokens.surfaces.headerBand} ${
                      compactMode
                        ? 'px-4 py-2.5'
                        : 'px-5 py-3 sm:px-6'
                    }`}
                  >
                    <Lightbulb
                      className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {area.catchAdvice}
                    </p>
                  </div>
                )}

                {/* Mobile View */}
                <div className="divide-y divide-slate-100 md:hidden">
                  {area.encounters.map((enc) => {
                    const isCaught = caughtPokemonIds.includes(enc.pokemonId);
                    const parsedTypes = normalizeTypeList(enc.types);

                    return (
                      <div
                        key={`mob-${area.id}-${enc.pokemonId}-${enc.location}`}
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
                                {enc.priority === 'raro' && (
                                  <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
                                    Raro
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onToggleCaught(enc.pokemonId)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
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
                          Localização
                        </th>
                        <th className="py-2.5 px-3 font-medium">Método</th>
                        <th className="py-2.5 px-3 font-medium">
                          Nível / Taxa
                        </th>
                        {!expertMode && (
                          <th className="py-2.5 px-3 font-medium">
                            Dica para iniciantes
                          </th>
                        )}
                        <th className="py-2.5 pl-3 pr-6 text-right font-medium">
                          Registro
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {area.encounters.map((enc) => {
                        const isCaught = caughtPokemonIds.includes(
                          enc.pokemonId
                        );
                        const parsedTypes = normalizeTypeList(enc.types);
                        const cellPad = compactMode ? 'py-2.5' : 'py-3.5';

                        return (
                          <tr
                            key={`${area.id}-${enc.pokemonId}-${enc.location}`}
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
                                    {enc.priority === 'raro' && (
                                      <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
                                        Raro
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td
                              className={`${cellPad} px-3 align-middle text-slate-700 font-medium text-xs sm:text-sm`}
                            >
                              {enc.location}
                            </td>
                            <td
                              className={`${cellPad} px-3 align-middle text-xs text-slate-600 whitespace-nowrap`}
                            >
                              {enc.method}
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
                                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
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
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
