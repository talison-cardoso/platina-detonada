'use client';

import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  Info,
  Map as MapIcon,
  Route,
} from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import { adaptBeginnerTextForGame } from '@/lib/version-adapter';
import type { SpriteStyle } from '@/lib/types';
import type { useAppTheme } from '@/hooks/useAppTheme';
import type { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import type { getChaptersForGame } from '@/data/game-registry';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];
type CollapsibleState = ReturnType<typeof useCollapsibleSections>;
type WalkthroughChapter = ReturnType<typeof getChaptersForGame>[number];

interface ChapterHeaderCardProps {
  activeGameId: string;
  chapter: WalkthroughChapter;
  nextPendingChapter: {
    chapter: WalkthroughChapter;
    step: WalkthroughChapter['steps'][number];
  } | null;
  jumpToNextPending: () => void;
  chapterCollapsibleIds: string[];
  isMapAvailable: boolean;
  isMapOpen: boolean;
  onToggleMap: () => void;
  isOpen: CollapsibleState['isOpen'];
  toggle: CollapsibleState['toggle'];
  setAll: CollapsibleState['setAll'];
  starterPokemonId: number;
  starterDisplayName: string;
  starterSpecificNote: string | undefined;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode: boolean;
  expertMode: boolean;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function ChapterHeaderCard({
  activeGameId,
  chapter,
  nextPendingChapter,
  jumpToNextPending,
  chapterCollapsibleIds,
  isMapAvailable,
  isMapOpen,
  onToggleMap,
  isOpen,
  toggle,
  setAll,
  starterPokemonId,
  starterDisplayName,
  starterSpecificNote,
  showPokemonSprites,
  spriteStyle,
  compactMode,
  expertMode,
  isVibrant,
  tokens,
}: ChapterHeaderCardProps) {
  return (
    <div
      className={`${tokens.surfaces.card} ${
        compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
      }`}
    >
      <div className="space-y-2.5">
        <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={
                isVibrant
                  ? 'rounded-full bg-red-700 px-3 py-0.5 font-mono text-[11px] font-bold text-white'
                  : 'rounded-md border border-red-200/70 bg-red-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-red-700'
              }
            >
              Capítulo {chapter.number}
            </span>
            <span
              className={
                isVibrant
                  ? 'inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800'
                  : 'inline-flex items-center gap-1 text-slate-500'
              }
            >
              <Route
                className={`h-3.5 w-3.5 shrink-0 ${
                  isVibrant ? 'text-blue-600' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <span>{chapter.regionArea}</span>
            </span>
            <span
              className={
                isVibrant
                  ? 'rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono tabular-nums text-[11px] font-semibold text-slate-700'
                  : 'rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono tabular-nums text-[11px] font-medium text-slate-600'
              }
            >
              {chapter.recommendedLevelRange}
            </span>
            {chapter.missableAlerts.length > 0 &&
              !isOpen('header-details') && (
                <span
                  className={
                    isVibrant
                      ? 'inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900'
                      : 'inline-flex items-center gap-1 font-medium text-amber-800'
                  }
                >
                  <AlertTriangle
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{chapter.missableAlerts.length} alerta perdível</span>
                </span>
              )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              className={
                isVibrant
                  ? 'hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs text-slate-600'
                  : 'hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500'
              }
            >
              <button
                type="button"
                onClick={() => setAll(chapterCollapsibleIds, true)}
                className="font-semibold hover:text-slate-950 transition-colors"
              >
                Expandir
              </button>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <button
                type="button"
                onClick={() => setAll(chapterCollapsibleIds, false)}
                className="font-semibold hover:text-slate-950 transition-colors"
              >
                Minimizar
              </button>
            </div>

            {nextPendingChapter &&
              nextPendingChapter.chapter.id !== chapter.id && (
                <button
                  type="button"
                  onClick={jumpToNextPending}
                  className={
                    isVibrant
                      ? 'inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 bg-red-700 px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_2px_0_0_#0F172A] hover:bg-red-800 transition-all whitespace-nowrap shrink-0'
                      : 'inline-flex items-center gap-1.5 rounded-full bg-red-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-800 transition-colors whitespace-nowrap shrink-0'
                  }
                >
                  <span>
                    Próx. pendente (Cap. {nextPendingChapter.chapter.number})
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}

            {isMapAvailable && (
              <button
                type="button"
                onClick={onToggleMap}
                aria-expanded={isMapOpen}
                className={
                  isVibrant
                    ? `inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                        isMapOpen
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-900 hover:bg-slate-50'
                      }`
                    : `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isMapOpen
                          ? 'border-red-200 bg-red-50 text-red-700'
                          : 'border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50'
                      }`
                }
              >
                <MapIcon
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {isMapOpen ? 'Ocultar mapa' : 'Ver rota no mapa'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => toggle('header-details')}
              aria-expanded={isOpen('header-details')}
              className={
                isVibrant
                  ? 'inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0'
                  : 'inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0'
              }
            >
              <span>
                {isOpen('header-details')
                  ? 'Ocultar resumo'
                  : expertMode
                  ? 'Resumo'
                  : 'Resumo e dicas'}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-200 ${
                  isOpen('header-details') ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <h1 className={`[text-wrap:balance] ${tokens.typography.pageTitle}`}>
          {chapter.title}
        </h1>
      </div>

      {isOpen('header-details') && (
        <>
          <p
            className={`mt-2.5 text-sm leading-relaxed ${
              isVibrant ? 'text-slate-700' : 'text-slate-600'
            }`}
          >
            {adaptBeginnerTextForGame(chapter.summary, activeGameId)}
          </p>

          {/* Beginner Guidance */}
          {!expertMode && (
            <div
              className={`mt-4 rounded-xl p-3.5 sm:p-4 ${
                isVibrant
                  ? 'border-2 border-blue-200 bg-blue-50/60'
                  : 'border border-blue-200/70 bg-blue-50/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="shrink-0">
                  {showPokemonSprites ? (
                    <PokemonSprite
                      pokemonId={starterPokemonId}
                      name={starterDisplayName}
                      enabled={showPokemonSprites}
                      styleMode={spriteStyle}
                      size="sm"
                      frameClassName={
                        isVibrant
                          ? 'border-2 border-blue-200 bg-white'
                          : 'border-blue-200/70 bg-white'
                      }
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-200/70 bg-white text-blue-600">
                      <Info className="h-4 w-4" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="space-y-1 text-xs sm:text-sm leading-relaxed text-slate-700">
                  <p>
                    {adaptBeginnerTextForGame(
                      chapter.beginnerNote,
                      activeGameId
                    )}
                  </p>
                  {starterSpecificNote && (
                    <p className="font-semibold text-blue-700">
                      Seu inicial ({starterDisplayName}):{' '}
                      {adaptBeginnerTextForGame(
                        starterSpecificNote,
                        activeGameId
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Missable Alerts */}
          {chapter.missableAlerts.length > 0 && (
            <div
              className={`mt-3 rounded-xl p-3.5 sm:p-4 ${
                isVibrant
                  ? 'border-2 border-amber-300 bg-amber-50/75'
                  : 'border border-amber-200/80 bg-amber-50/60'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
                <div className="space-y-1 text-xs sm:text-sm text-amber-950">
                  <p className="font-bold text-amber-900">
                    Atenção: Pontos perdíveis
                  </p>
                  <ul className="space-y-1 text-amber-800">
                    {chapter.missableAlerts.map((alert, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {alert}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
