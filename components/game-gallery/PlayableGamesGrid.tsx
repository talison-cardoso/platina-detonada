'use client';

import Image from 'next/image';
import { CheckCircle2, Info, Play, Star } from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import { getChaptersForGame, getObjectivesForGame } from '@/data/game-registry';
import type { GameSaveState, PokemonGameModule, SpriteStyle } from '@/lib/types';
import type { useAppTheme } from '@/hooks/useAppTheme';
import { COVER_MAP, getPendingCoverMeta } from './covers';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];

interface PlayableGamesGridProps {
  filteredGames: PokemonGameModule[];
  activeGameId: string;
  journeyStarted: boolean;
  savesByGameId: Record<string, GameSaveState>;
  favoriteSet: Set<string>;
  completedSteps: number;
  totalSteps: number;
  activeFilter: string;
  activeTypeFilter: 'ALL' | 'RA' | 'NO_RA';
  onResetFilters: () => void;
  onCardClick: (game: PokemonGameModule) => void;
  onToggleFavoriteGame: (gameId: string) => void;
  onOpenInfoGame: (game: PokemonGameModule) => void;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode: boolean;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function PlayableGamesGrid({
  filteredGames,
  activeGameId,
  journeyStarted,
  savesByGameId,
  favoriteSet,
  completedSteps,
  totalSteps,
  activeFilter,
  activeTypeFilter,
  onResetFilters,
  onCardClick,
  onToggleFavoriteGame,
  onOpenInfoGame,
  showPokemonSprites,
  spriteStyle,
  compactMode,
  isVibrant,
  tokens,
}: PlayableGamesGridProps) {
  if (filteredGames.length === 0) {
    return (
      <div
        className={`${tokens.surfaces.card} flex flex-col items-center justify-center gap-2.5 px-6 py-12 text-center`}
      >
        <Star
          className="h-7 w-7 text-slate-300"
          aria-hidden="true"
        />
        <p className="text-sm font-semibold text-slate-800">
          {activeFilter === 'FAV' && activeTypeFilter === 'ALL'
            ? 'Nenhum jogo favoritado ainda'
            : 'Nenhum jogo encontrado para esta combinação de filtros'}
        </p>
        <p className="max-w-xs text-xs text-slate-500">
          {activeFilter === 'FAV' && activeTypeFilter === 'ALL'
            ? 'Toque na estrela de qualquer capa para deixar seus jogos preferidos no topo da lista.'
            : 'Experimente limpar o filtro de plataforma ou tipo para ver os títulos disponíveis.'}
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className={`mt-1 inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            isVibrant
              ? 'border-2 border-slate-900 bg-white text-slate-900 shadow-[0_2px_0_0_#0F172A] hover:bg-amber-200'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          Ver todos os jogos
        </button>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ${
        compactMode ? 'gap-3 sm:gap-3.5' : 'gap-3.5 sm:gap-5'
      }`}
    >
      {filteredGames.map((game) => {
        const gameSave = savesByGameId[game.id];
        const isCurrent = journeyStarted && activeGameId === game.id;
        const isStarted = isCurrent || Boolean(gameSave?.journeyStarted);
        const isFavorite = favoriteSet.has(game.id);
        const isObjectives = game.type === 'objetivos';
        const gameObjectives = isObjectives ? getObjectivesForGame(game.id) : [];
        const gameTotalObjectives = gameObjectives.length;
        const doneObjectives = isObjectives
          ? gameObjectives.filter((o) =>
              (gameSave?.manualAchievementIds ?? []).includes(o.id)
            ).length
          : 0;
        const gameTotalSteps = getChaptersForGame(game.id).reduce(
          (acc, ch) => acc + ch.steps.length,
          0
        );
        const doneSteps = isCurrent
          ? completedSteps
          : isStarted && gameSave
          ? gameSave.completedStepIds.length
          : 0;
        const maxSteps = isCurrent ? totalSteps : gameTotalSteps;
        const pct = isObjectives
          ? gameTotalObjectives > 0
            ? Math.round((doneObjectives / gameTotalObjectives) * 100)
            : 0
          : isStarted && maxSteps > 0
          ? Math.round((doneSteps / maxSteps) * 100)
          : 0;
        const coverImg = COVER_MAP[game.id];

        return (
          <div
            key={game.id}
            role="button"
            tabIndex={0}
            onClick={() => onCardClick(game)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onCardClick(game);
              }
            }}
            className={`group relative flex flex-row sm:flex-col cursor-pointer overflow-hidden rounded-2xl text-left transition-all duration-150 hover:-translate-y-0.5 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 bg-white ${
              isVibrant
                ? isCurrent
                  ? 'border-2 border-red-700 shadow-[0_4px_0_0_#991B1B]'
                  : isStarted
                  ? 'border-2 border-emerald-700 shadow-[0_4px_0_0_#065F46]'
                  : 'border-2 border-slate-900 shadow-[0_4px_0_0_#0F172A]'
                : isCurrent
                ? 'border border-red-300 ring-1 ring-red-200/70'
                : 'border border-slate-200/90 hover:border-slate-300'
            }`}
          >
            <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
              <button
                type="button"
                aria-label={
                  isFavorite
                    ? `Remover ${game.title} dos favoritos`
                    : `Favoritar ${game.title}`
                }
                aria-pressed={isFavorite}
                title={isFavorite ? 'Remover dos favoritos' : 'Favoritar'}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavoriteGame(game.id);
                }}
                onKeyDown={(e) => e.stopPropagation()}
                className={`inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full transition-all select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 focus-visible:ring-offset-1 ${
                  isVibrant
                    ? isFavorite
                      ? 'border-2 border-slate-900 bg-amber-300 text-slate-950 shadow-[0_2px_0_0_#0F172A] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none'
                      : 'border-2 border-slate-900 bg-white/95 text-slate-700 shadow-[0_2px_0_0_#0F172A] hover:bg-amber-100 hover:text-slate-950 hover:-translate-y-0.5 active:translate-y-0 active:shadow-none'
                    : isFavorite
                    ? 'border border-amber-300 bg-amber-50/95 text-amber-500 shadow-sm backdrop-blur-xs hover:bg-amber-100'
                    : 'border border-slate-200/90 bg-white/90 text-slate-500 shadow-sm backdrop-blur-xs hover:bg-white hover:text-amber-500 hover:border-amber-200'
                }`}
              >
                <Star
                  className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                    isFavorite
                      ? isVibrant
                        ? 'fill-slate-950'
                        : 'fill-amber-400'
                      : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                aria-label={`Mais informações sobre ${game.title}`}
                title={`Sobre ${game.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenInfoGame(game);
                }}
                onKeyDown={(e) => e.stopPropagation()}
                className={`inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full transition-all select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  isVibrant
                    ? 'border-2 border-slate-900 bg-white/95 text-slate-900 shadow-[0_2px_0_0_#0F172A] hover:bg-amber-300 hover:-translate-y-0.5 active:translate-y-0 active:shadow-none'
                    : 'border border-slate-200/90 bg-white/90 text-slate-700 shadow-sm backdrop-blur-xs hover:bg-white hover:text-red-700 hover:border-red-200'
                }`}
              >
                <Info className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-28 sm:w-full aspect-square shrink-0 overflow-hidden bg-slate-950">
              {coverImg ? (
                <Image
                  src={coverImg}
                  alt={`Capa de ${game.title}`}
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 640px) 112px, (max-width: 1024px) 50vw, 25vw"
                  className={`object-contain transition-all duration-200 group-hover:scale-[1.03] ${
                    !isStarted
                      ? isVibrant
                        ? 'brightness-[0.86] grayscale-[15%] group-hover:brightness-95 group-hover:grayscale-0'
                        : 'brightness-[0.78] grayscale-[30%] group-hover:brightness-[0.92] group-hover:grayscale-[10%]'
                      : ''
                  }`}
                />
              ) : (
                (() => {
                  const fallback = getPendingCoverMeta(game.id, game.platform);
                  return (
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center ${fallback.gradient} p-3 text-center transition-all duration-200 group-hover:scale-[1.03] ${
                        !isStarted ? 'opacity-90 group-hover:opacity-100' : ''
                      }`}
                    >
                      <PokemonSprite
                        pokemonId={fallback.pokemonId}
                        name={game.title}
                        enabled={showPokemonSprites}
                        styleMode={spriteStyle}
                        size="lg"
                      />
                      <span
                        className={`mt-1 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${fallback.textColor}`}
                      >
                        {'badgeLabel' in fallback && fallback.badgeLabel
                          ? fallback.badgeLabel
                          : 'Capa pendente'}
                      </span>
                    </div>
                  );
                })()
              )}
              {!isStarted && (
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-colors duration-200 ${
                    isVibrant
                      ? 'bg-slate-950/10 group-hover:bg-transparent'
                      : 'bg-slate-950/15 group-hover:bg-slate-950/5'
                  }`}
                />
              )}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent"
              />
              <div className="hidden sm:block absolute inset-x-0 bottom-0 p-3.5 sm:p-4 text-white">
                <div className="flex items-center gap-1.5 text-[11px] font-mono tabular-nums text-white/80">
                  <span>{game.platform}</span>
                  {isObjectives ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Marcos</span>
                    </>
                  ) : game.retroAchievementsId > 0 ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>RA #{game.retroAchievementsId}</span>
                    </>
                  ) : null}
                </div>
                <h2 className="mt-0.5 font-display text-sm sm:text-base font-bold leading-tight">
                  {game.title}
                </h2>
              </div>
            </div>

            <div
              className={`flex flex-1 min-w-0 flex-col justify-between ${
                compactMode ? 'p-3 gap-2' : 'p-3.5 sm:p-4 gap-2.5 sm:gap-3'
              }`}
            >
              <div>
                <div className="sm:hidden pr-[4.5rem]">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono tabular-nums text-slate-500">
                    <span>{game.platform}</span>
                    {isObjectives ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Marcos</span>
                      </>
                    ) : game.retroAchievementsId > 0 ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>RA #{game.retroAchievementsId}</span>
                      </>
                    ) : null}
                  </div>
                  <h2 className="mt-0.5 font-display text-sm font-bold leading-tight text-slate-900">
                    {game.title}
                  </h2>
                </div>

                <p className="mt-1 sm:mt-0 text-xs line-clamp-2 leading-relaxed text-slate-600">
                  {game.subtitle}
                </p>
              </div>

              <div
                className={`space-y-2 pt-2 sm:pt-2.5 ${
                  isVibrant
                    ? 'border-t-2 border-slate-900/10'
                    : 'border-t border-slate-100'
                }`}
              >
                {isStarted && (
                  <div
                    className={`w-full overflow-hidden rounded-full ${
                      isVibrant
                        ? 'h-2 border border-slate-900/80 bg-slate-200/70'
                        : 'h-1 bg-slate-100'
                    }`}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isCurrent ? 'bg-red-600' : 'bg-emerald-600'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      isCurrent
                        ? isVibrant
                          ? 'font-bold text-red-700'
                          : 'font-semibold text-red-700'
                        : isStarted
                        ? isVibrant
                          ? 'font-bold text-emerald-700'
                          : 'font-semibold text-emerald-700'
                        : isVibrant
                        ? 'font-semibold text-slate-700'
                        : 'font-medium text-slate-600'
                    }`}
                  >
                    {isCurrent ? (
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isCurrent
                        ? 'Em andamento'
                        : isStarted
                        ? 'Já iniciado'
                        : 'Disponível'}
                    </span>
                  </span>
                  <span
                    className={`font-mono tabular-nums ${
                      isVibrant
                        ? 'font-semibold text-slate-700'
                        : 'text-slate-500'
                    }`}
                  >
                    {isObjectives
                      ? `${doneObjectives}/${gameTotalObjectives}`
                      : isStarted
                      ? `${doneSteps}/${maxSteps}`
                      : `${game.totalAchievements} RA`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
