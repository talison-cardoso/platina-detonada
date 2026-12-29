'use client';

import Image from 'next/image';
import { Clock, Info } from 'lucide-react';
import type { PokemonGameModule } from '@/lib/types';
import type { useAppTheme } from '@/hooks/useAppTheme';
import { COVER_MAP, getPendingCoverMeta } from './covers';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];

interface UpcomingGamesSectionProps {
  upcomingGames: PokemonGameModule[];
  onCardClick: (game: PokemonGameModule) => void;
  onOpenInfoGame: (game: PokemonGameModule) => void;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function UpcomingGamesSection({
  upcomingGames,
  onCardClick,
  onOpenInfoGame,
  isVibrant,
  tokens,
}: UpcomingGamesSectionProps) {
  if (upcomingGames.length === 0) return null;

  return (
    <section className={`${tokens.surfaces.card} p-5 sm:p-6 space-y-4`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          {isVibrant && (
            <span className={tokens.badges.iconWrapAmber}>
              <Clock className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
          <h2 className="font-display text-sm sm:text-base font-bold text-slate-900">
            Em preparação para próximas atualizações
          </h2>
        </div>
        <span
          className={`font-mono tabular-nums text-xs ${
            isVibrant ? 'font-semibold text-slate-600' : 'text-slate-500'
          }`}
        >
          {upcomingGames.length} títulos planejados
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {upcomingGames.map((game) => {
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
              className={
                isVibrant
                  ? 'flex cursor-pointer items-center gap-3 rounded-xl border-2 border-slate-900/80 bg-slate-50/85 p-3 text-left shadow-[0_2px_0_0_#0F172A] hover:bg-white hover:-translate-y-0.5 active:translate-y-[1px] active:shadow-none transition-all select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
                  : 'flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/50 p-3 text-left hover:bg-white hover:border-slate-300 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
              }
            >
              <div
                className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-900 ${
                  isVibrant
                    ? 'border-2 border-slate-900/85'
                    : 'border border-slate-200/80'
                }`}
              >
                {coverImg ? (
                  <Image
                    src={coverImg}
                    alt={`Capa de ${game.title}`}
                    fill
                    referrerPolicy="no-referrer"
                    sizes="56px"
                    className="object-contain brightness-[0.72] grayscale-[45%]"
                  />
                ) : (
                  (() => {
                    const fallback = getPendingCoverMeta(game.id, game.platform);
                    return (
                      <div
                        className={`flex h-full w-full items-center justify-center ${fallback.gradient} text-xs font-bold ${fallback.textColor}`}
                      >
                        {fallback.shortCode}
                      </div>
                    );
                  })()
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className={`flex items-center gap-1.5 text-[11px] font-mono tabular-nums ${
                    isVibrant ? 'text-slate-600' : 'text-slate-500'
                  }`}
                >
                  <span>{game.platform}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {game.totalAchievements > 0
                      ? `${game.totalAchievements} RA`
                      : 'Em mapeamento'}
                  </span>
                </div>
                <p className="font-display text-sm font-bold text-slate-900 truncate">
                  {game.title}
                </p>
                <p
                  className={`mt-0.5 inline-flex items-center gap-1 text-[11px] ${
                    isVibrant
                      ? 'font-semibold text-amber-800'
                      : 'font-medium text-slate-500'
                  }`}
                >
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>Em breve</span>
                </p>
              </div>
              <button
                type="button"
                aria-label={`Mais informações sobre ${game.title}`}
                title={`Sobre ${game.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenInfoGame(game);
                }}
                onKeyDown={(e) => e.stopPropagation()}
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  isVibrant
                    ? 'border-2 border-slate-900 bg-white text-slate-900 hover:bg-amber-300'
                    : 'border border-slate-200/90 bg-white text-slate-600 hover:text-red-700 hover:border-red-200'
                }`}
              >
                <Info className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
