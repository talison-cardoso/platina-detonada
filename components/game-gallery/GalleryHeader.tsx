'use client';

import { ArrowRight, Loader2, Star } from 'lucide-react';
import type { PokemonGameModule, StarterId } from '@/lib/types';
import type { useAppTheme } from '@/hooks/useAppTheme';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];

interface GalleryHeaderProps {
  journeyStarted: boolean;
  activeGameObj: PokemonGameModule;
  lockedStarter: StarterId;
  isNavigating: boolean;
  navigatingAction: 'start' | 'continue' | null;
  onContinueSave: () => void;
  uniquePlatforms: string[];
  activeFilter: string;
  onSetActiveFilter: (filter: string) => void;
  activeTypeFilter: 'ALL' | 'RA' | 'NO_RA';
  onSetActiveTypeFilter: (filter: 'ALL' | 'RA' | 'NO_RA') => void;
  favoriteCount: number;
  availableGamesCount: number;
  filteredGamesCount: number;
  compactMode: boolean;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function GalleryHeader({
  journeyStarted,
  activeGameObj,
  lockedStarter,
  isNavigating,
  navigatingAction,
  onContinueSave,
  uniquePlatforms,
  activeFilter,
  onSetActiveFilter,
  activeTypeFilter,
  onSetActiveTypeFilter,
  favoriteCount,
  availableGamesCount,
  filteredGamesCount,
  compactMode,
  isVibrant,
  tokens,
}: GalleryHeaderProps) {
  return (
    <>
      {/* Unified Header Card */}
      <div
        className={`flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between ${
          tokens.surfaces.card
        } ${compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'}`}
      >
        <div>
          <h1
            className={`${
              isVibrant
                ? tokens.typography.pageTitle
                : 'font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900'
            } [text-wrap:balance]`}
          >
            Escolha seu jogo para platinar
          </h1>
          <p
            className={
              isVibrant
                ? 'mt-1 text-xs sm:text-sm text-slate-600'
                : 'mt-1 text-xs sm:text-sm text-slate-500'
            }
          >
            Selecione uma capa abaixo para configurar seu save e liberar o guia
            completo da jornada.
          </p>
        </div>

        {journeyStarted && (
          <button
            type="button"
            onClick={onContinueSave}
            disabled={isNavigating}
            className={
              isVibrant
                ? `inline-flex items-center gap-2 self-start sm:self-auto ${tokens.controls.buttonPrimary} shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1`
                : 'inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-75 transition-colors whitespace-nowrap shrink-0 shadow-xs select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
            }
          >
            {navigatingAction === 'continue' ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Carregando jornada...</span>
              </>
            ) : (
              <>
                <span>
                  Continuar {activeGameObj.title} (
                  {lockedStarter.charAt(0).toUpperCase() +
                    lockedStarter.slice(1)}
                  )
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </button>
        )}
      </div>

      {/* Clean Platform & Favorites Filter Row */}
      <div
        role="toolbar"
        aria-label="Filtrar jogos por plataforma ou favoritos"
        className="flex flex-wrap items-center justify-between gap-2.5 px-0.5"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'ALL', label: 'Todos' },
            { id: 'FAV', label: 'Favoritos' },
            ...uniquePlatforms.map((platform) => ({
              id: platform,
              label: platform,
            })),
          ].map((item) => {
            const isActive = activeFilter === item.id;
            const isFavItem = item.id === 'FAV';
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSetActiveFilter(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  isVibrant
                    ? isActive
                      ? isFavItem
                        ? 'border-2 border-slate-900 bg-amber-300 text-slate-950 shadow-[0_2px_0_0_#0F172A]'
                        : 'border-2 border-slate-900 bg-slate-900 text-white shadow-[0_2px_0_0_#0F172A]'
                      : 'border-2 border-slate-900/15 bg-white text-slate-700 hover:border-slate-900/60 hover:text-slate-950'
                    : isActive
                    ? isFavItem
                      ? 'border border-amber-300 bg-amber-50 text-amber-900 shadow-xs'
                      : 'border border-slate-900 bg-slate-900 text-white shadow-xs'
                    : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {isFavItem && (
                  <Star
                    className={`h-3.5 w-3.5 ${
                      isActive
                        ? isVibrant
                          ? 'fill-slate-950 text-slate-950'
                          : 'fill-amber-400 text-amber-500'
                        : favoriteCount > 0
                        ? 'fill-amber-300/70 text-amber-500'
                        : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
                {isFavItem && favoriteCount > 0 && (
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isActive
                        ? isVibrant
                          ? 'text-slate-900/80'
                          : 'text-amber-800/80'
                        : 'text-slate-400'
                    }`}
                  >
                    {favoriteCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label="Filtrar por tipo de acompanhamento">
            {([
              { id: 'RA', label: 'Com RA' },
              { id: 'NO_RA', label: 'Sem RA' },
            ] as const).map((chip) => {
              const isActive = activeTypeFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    onSetActiveTypeFilter(isActive ? 'ALL' : chip.id)
                  }
                  className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/70 focus-visible:ring-offset-1 ${
                    isVibrant
                      ? isActive
                        ? 'border-2 border-slate-900 bg-emerald-300 text-slate-950 shadow-[0_2px_0_0_#0F172A]'
                        : 'border-2 border-slate-900/15 bg-white text-slate-700 hover:border-slate-900/60 hover:text-slate-950'
                      : isActive
                      ? 'border border-emerald-700 bg-emerald-700 text-white shadow-xs'
                      : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] tabular-nums text-slate-500">
            {activeFilter === 'ALL' && activeTypeFilter === 'ALL'
              ? `${availableGamesCount} jogos`
              : `${filteredGamesCount} de ${availableGamesCount}`}
          </span>
        </div>
      </div>
    </>
  );
}
