'use client';

import { BookOpen, Compass, Flag, Trophy } from 'lucide-react';
import {
  GameSearchResults,
  RoutePokedexSearchResult,
} from '@/lib/game-search';

interface GameSearchDropdownProps {
  isVibrant: boolean;
  isObjectivesGame: boolean;
  query: string;
  results: GameSearchResults | null;
  onSelectChapter: (chapterId: string) => void;
  onSelectAchievement: (title: string) => void;
  onSelectRoutePokedex: (item: RoutePokedexSearchResult) => void;
  variant?: 'dropdown' | 'inline';
}

export default function GameSearchDropdown({
  isVibrant,
  isObjectivesGame,
  query,
  results,
  onSelectChapter,
  onSelectAchievement,
  onSelectRoutePokedex,
  variant = 'dropdown',
}: GameSearchDropdownProps) {
  if (!results) return null;

  const groupHeaderClass = isVibrant
    ? 'flex items-center gap-1.5 border-b border-slate-200 bg-slate-100/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-700'
    : 'flex items-center gap-1.5 border-b border-slate-100 bg-slate-50/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500';

  const itemClass = isVibrant
    ? 'flex w-full flex-col gap-0.5 px-3 py-2 text-left transition-colors hover:bg-amber-50 focus-visible:bg-amber-50 focus-visible:outline-none'
    : 'flex w-full flex-col gap-0.5 px-3 py-2 text-left transition-colors hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none';

  const containerClass =
    variant === 'inline'
      ? 'w-full max-h-[58vh] overflow-y-auto border-t border-slate-100'
      : `absolute left-0 top-full z-40 mt-1.5 w-full sm:w-[400px] lg:w-[440px] max-w-[calc(100vw-2rem)] max-h-[60vh] overflow-y-auto ${
          isVibrant
            ? 'rounded-2xl border-2 border-slate-900 bg-white shadow-[0_6px_0_0_#0F172A]'
            : 'rounded-xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/10'
        }`;

  return (
    <div
      role="listbox"
      aria-label={`Resultados da busca para ${query}`}
      className={containerClass}
    >
      {results.total === 0 ? (
        <div className="px-4 py-5 text-center text-xs text-slate-500">
          Nenhum resultado em capítulos,{' '}
          {isObjectivesGame ? 'objetivos' : 'conquistas'} ou rotas/Pokédex para{' '}
          <span className="font-semibold text-slate-700">&ldquo;{query}&rdquo;</span>.
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {results.chapters.length > 0 && (
            <section aria-label="Capítulos">
              <div className={groupHeaderClass}>
                <BookOpen className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Capítulos ({results.chapters.length})</span>
              </div>
              <div className="divide-y divide-slate-100/80">
                {results.chapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    role="option"
                    aria-selected={false}
                    onClick={() => onSelectChapter(ch.id)}
                    className={itemClass}
                  >
                    <span className="text-xs font-semibold text-slate-900 truncate">
                      <span className="font-mono text-red-700 mr-1.5">
                        Cap. {ch.number}
                      </span>
                      {ch.title}
                    </span>
                    {ch.matchHint && (
                      <span className="text-[11px] text-slate-500 truncate">
                        {ch.matchHint}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </section>
          )}

          {results.achievements.length > 0 && (
            <section
              aria-label={isObjectivesGame ? 'Objetivos & Marcos' : 'Conquistas'}
            >
              <div className={groupHeaderClass}>
                {isObjectivesGame ? (
                  <Flag className="h-3 w-3 shrink-0" aria-hidden="true" />
                ) : (
                  <Trophy className="h-3 w-3 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {isObjectivesGame ? 'Objetivos & Marcos' : 'Conquistas'} (
                  {results.achievements.length})
                </span>
              </div>
              <div className="divide-y divide-slate-100/80">
                {results.achievements.map((ach) => (
                  <button
                    key={ach.id}
                    type="button"
                    role="option"
                    aria-selected={false}
                    onClick={() => onSelectAchievement(ach.title)}
                    className={itemClass}
                  >
                    <span className="text-xs font-semibold text-slate-900 truncate">
                      {ach.title}
                    </span>
                    {ach.description && (
                      <span className="text-[11px] text-slate-500 truncate">
                        {ach.description}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </section>
          )}

          {results.routesPokedex.length > 0 && (
            <section aria-label="Rotas e Pokédex">
              <div className={groupHeaderClass}>
                <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Rotas / Pokédex ({results.routesPokedex.length})</span>
              </div>
              <div className="divide-y divide-slate-100/80">
                {results.routesPokedex.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={false}
                    onClick={() => onSelectRoutePokedex(item)}
                    className={itemClass}
                  >
                    <span className="text-xs font-semibold text-slate-900 truncate">
                      {item.label}
                    </span>
                    <span className="text-[11px] text-slate-500 truncate">
                      {item.subtitle}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
