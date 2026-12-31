'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { isObjectivesGame } from '@/data/games';
import {
  buildGameSearchIndex,
  getGameSearchSuggestions,
  queryGameSearchIndex,
  RoutePokedexSearchResult,
  SEARCH_MIN_LENGTH,
  searchRoutePokedexForGame,
} from '@/lib/game-search';
import { LiveRetroAchievementsResponse } from '@/lib/types';
import GameSearchDropdown from '@/components/routes-pokedex/GameSearchDropdown';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeGameId: string;
  activeGameTitle: string;
  raGameId?: number;
  liveData?: LiveRetroAchievementsResponse | null;
  onSelectChapter: (chapterId: string) => void;
}

interface GlobalSearchDialogProps {
  onClose: () => void;
  activeGameId: string;
  activeGameTitle: string;
  raGameId: number;
  liveData: LiveRetroAchievementsResponse | null;
  onSelectChapter: (chapterId: string) => void;
}

function GlobalSearchDialog({
  onClose,
  activeGameId,
  activeGameTitle,
  raGameId,
  liveData,
  onSelectChapter,
}: GlobalSearchDialogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { themeId } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const isObjectives = isObjectivesGame(activeGameId);

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const displayGameTitle =
    activeGameTitle.replace(/^Pokémon\s+/i, '').trim() || activeGameTitle;

  useEffect(() => {
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < SEARCH_MIN_LENGTH) {
      const clearTimer = window.setTimeout(() => {
        setDebouncedQuery('');
      }, 0);
      return () => window.clearTimeout(clearTimer);
    }
    const timer = window.setTimeout(() => {
      setDebouncedQuery(trimmed);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [query]);

  // Lazy index: only constructed while the search overlay is open for the active game.
  const gameSearchIndex = useMemo(
    () => buildGameSearchIndex(activeGameId, { raGameId, liveData }),
    [activeGameId, raGameId, liveData]
  );

  const suggestions = useMemo(
    () => getGameSearchSuggestions(gameSearchIndex),
    [gameSearchIndex]
  );

  const routePokedexCandidates = useMemo(() => {
    if (debouncedQuery.trim().length < SEARCH_MIN_LENGTH) return [];
    return searchRoutePokedexForGame(activeGameId, debouncedQuery, {
      mode: 'all',
    });
  }, [activeGameId, debouncedQuery]);

  const results = useMemo(() => {
    if (debouncedQuery.trim().length < SEARCH_MIN_LENGTH) return null;
    return queryGameSearchIndex(
      gameSearchIndex,
      debouncedQuery,
      routePokedexCandidates
    );
  }, [gameSearchIndex, debouncedQuery, routePokedexCandidates]);

  const handleApplySuggestion = (suggestedQuery: string) => {
    setQuery(suggestedQuery);
    setDebouncedQuery(suggestedQuery);
    inputRef.current?.focus();
  };

  const handleSelectChapter = (chapterId: string) => {
    onClose();
    onSelectChapter(chapterId);
    if (pathname !== '/detonado') {
      router.push('/detonado');
    }
  };

  const handleSelectAchievement = (title: string) => {
    onClose();
    router.push(`/conquistas?busca=${encodeURIComponent(title)}`);
  };

  const handleSelectRoutePokedex = (item: RoutePokedexSearchResult) => {
    onClose();
    router.push(
      `/rotas?aba=${item.targetTab}&busca=${encodeURIComponent(item.query)}`
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Buscar em ${displayGameTitle}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/45 px-3 pt-14 pb-6 backdrop-blur-[2px] sm:px-4 sm:pt-20"
    >
      <div
        className={`w-full max-w-xl overflow-hidden bg-white ${
          isVibrant
            ? 'rounded-2xl border-2 border-slate-900 shadow-[0_8px_0_0_#0F172A]'
            : 'rounded-2xl border border-slate-200/90 shadow-2xl shadow-slate-900/20'
        }`}
      >
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3">
          <Search
            className={`h-4 w-4 shrink-0 ${
              isVibrant ? 'text-slate-700' : 'text-slate-400'
            }`}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Buscar no detonado, ${
              isObjectives ? 'objetivos' : 'conquistas'
            } e rotas (${displayGameTitle})...`}
            aria-label={`Buscar em ${displayGameTitle}`}
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDebouncedQuery('');
                inputRef.current?.focus();
              }}
              className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              Limpar
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar busca"
            title="Fechar busca"
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {results ? (
          <GameSearchDropdown
            variant="inline"
            isVibrant={isVibrant}
            isObjectivesGame={isObjectives}
            query={debouncedQuery}
            results={results}
            onSelectChapter={handleSelectChapter}
            onSelectAchievement={handleSelectAchievement}
            onSelectRoutePokedex={handleSelectRoutePokedex}
          />
        ) : (
          <div className="border-t border-slate-100 px-3.5 py-3.5 sm:px-4 sm:py-4 space-y-3">
            <p className="text-xs leading-relaxed text-slate-600">
              Busca em todo o jogo{' '}
              <span className="font-semibold text-slate-800">
                {displayGameTitle}
              </span>
              : capítulos, TMs/itens,{' '}
              {isObjectives ? 'objetivos & marcos' : 'conquistas'} e rotas ou
              Pokédex.
            </p>
            <div className="space-y-1.5">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Exemplos para testar
              </span>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((item) => (
                  <button
                    key={`${item.hint}-${item.query}`}
                    type="button"
                    onClick={() => handleApplySuggestion(item.query)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                      isVibrant
                        ? 'rounded-xl border-2 border-slate-900 bg-slate-50 font-bold text-slate-900 hover:bg-amber-50'
                        : 'rounded-lg border border-slate-200 bg-slate-50/80 font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] font-normal text-slate-500">
                      · {item.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function GlobalSearchModal(props: GlobalSearchModalProps) {
  if (!props.isOpen) return null;

  return (
    <GlobalSearchDialog
      onClose={props.onClose}
      activeGameId={props.activeGameId}
      activeGameTitle={props.activeGameTitle}
      raGameId={props.raGameId ?? 0}
      liveData={props.liveData ?? null}
      onSelectChapter={props.onSelectChapter}
    />
  );
}
