'use client';

import type { RefObject } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ListChecks,
  ShieldAlert,
  Trophy,
} from 'lucide-react';
import { adaptBeginnerTextForGame } from '@/lib/version-adapter';
import type { useAppTheme } from '@/hooks/useAppTheme';
import type { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import type {
  getBuiltinAchievementsByGame,
  getChaptersForGame,
} from '@/data/game-registry';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];
type CollapsibleState = ReturnType<typeof useCollapsibleSections>;
type WalkthroughChapter = ReturnType<typeof getChaptersForGame>[number];
type BuiltinAchievementItem = ReturnType<
  typeof getBuiltinAchievementsByGame
>[number];

interface ChapterChecklistProps {
  stepsCardRef: RefObject<HTMLDivElement | null>;
  activeGameId: string;
  chapter: WalkthroughChapter;
  chapterDoneCount: number;
  completedStepIds: string[];
  onToggleStep: (stepId: string) => void;
  visibleSteps: WalkthroughChapter['steps'];
  firstPendingStepInChapter: WalkthroughChapter['steps'][number] | undefined;
  missableStepsInChapter: WalkthroughChapter['steps'];
  effectiveStepFilter: 'todos' | 'pendentes' | 'perdiveis';
  onSetStepFilter: (filter: 'todos' | 'pendentes' | 'perdiveis') => void;
  allStepDescIds: string[];
  anyStepDescOpen: boolean;
  nextPendingChapter: {
    chapter: WalkthroughChapter;
    step: WalkthroughChapter['steps'][number];
  } | null;
  jumpToNextPending: () => void;
  chapterAchievements: BuiltinAchievementItem[];
  builtinAchievements: BuiltinAchievementItem[];
  isOpen: CollapsibleState['isOpen'];
  setOpen: CollapsibleState['setOpen'];
  toggle: CollapsibleState['toggle'];
  setAll: CollapsibleState['setAll'];
  compactMode: boolean;
  expertMode: boolean;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function ChapterChecklist({
  stepsCardRef,
  activeGameId,
  chapter,
  chapterDoneCount,
  completedStepIds,
  onToggleStep,
  visibleSteps,
  firstPendingStepInChapter,
  missableStepsInChapter,
  effectiveStepFilter,
  onSetStepFilter,
  allStepDescIds,
  anyStepDescOpen,
  nextPendingChapter,
  jumpToNextPending,
  chapterAchievements,
  builtinAchievements,
  isOpen,
  setOpen,
  toggle,
  setAll,
  compactMode,
  expertMode,
  isVibrant,
  tokens,
}: ChapterChecklistProps) {
  return (
    <div
      ref={stepsCardRef}
      className={`scroll-mt-24 overflow-hidden ${tokens.surfaces.card}`}
    >
      <div
        className={`flex flex-col items-stretch gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between ${
          tokens.surfaces.headerBand
        } ${compactMode ? 'px-4 py-3' : 'px-5 py-4 sm:px-6'}`}
      >
        <button
          type="button"
          onClick={() => toggle('steps-card', true)}
          aria-expanded={isOpen('steps-card', true)}
          className="inline-flex w-full md:w-auto items-center justify-between md:justify-start gap-3 text-left shrink-0 group rounded-lg select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
        >
          <div className="inline-flex items-center gap-3 min-w-0">
            <div
              className={
                isVibrant
                  ? tokens.badges.iconWrapPrimary
                  : 'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600'
              }
            >
              <ListChecks className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="font-display text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                  Passo a passo
                </h2>
                <ChevronDown
                  className={`hidden sm:inline-block h-4 w-4 text-slate-400 transition-transform duration-200 ${
                    isOpen('steps-card', true) ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </div>
              <p className="font-mono tabular-nums text-xs text-slate-500">
                {chapterDoneCount} / {chapter.steps.length} concluídas
              </p>
            </div>
          </div>
          <ChevronDown
            className={`sm:hidden h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
              isOpen('steps-card', true) ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
          {!expertMode && isOpen('steps-card', true) && (
            <button
              type="button"
              onClick={() => setAll(allStepDescIds, !anyStepDescOpen)}
              className={`text-xs whitespace-nowrap transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                isVibrant
                  ? 'rounded-full border border-slate-300 bg-white px-3 py-1 font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                  : 'rounded-md font-medium text-slate-500 hover:text-slate-900'
              }`}
            >
              {anyStepDescOpen ? 'Minimizar detalhes' : 'Expandir detalhes'}
            </button>
          )}

          {isOpen('steps-card', true) && (
            <div
              role="group"
              aria-label="Filtrar passos do capítulo"
              className={
                isVibrant
                  ? `${tokens.controls.segmentedTrack} text-xs`
                  : 'inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-slate-50/90 p-1 text-xs'
              }
            >
              <button
                type="button"
                onClick={() => onSetStepFilter('todos')}
                className={
                  isVibrant
                    ? `rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        effectiveStepFilter === 'todos'
                          ? tokens.controls.segmentedActive
                          : tokens.controls.segmentedInactive
                      }`
                    : `rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        effectiveStepFilter === 'todos'
                          ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                          : 'border-transparent text-slate-600 hover:text-slate-900'
                      }`
                }
              >
                Todos
              </button>
              <button
                type="button"
                onClick={() => onSetStepFilter('pendentes')}
                className={
                  isVibrant
                    ? `rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        effectiveStepFilter === 'pendentes'
                          ? tokens.controls.segmentedActiveAlt
                          : tokens.controls.segmentedInactive
                      }`
                    : `rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        effectiveStepFilter === 'pendentes'
                          ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                          : 'border-transparent text-slate-600 hover:text-slate-900'
                      }`
                }
              >
                Pendentes
              </button>
              {missableStepsInChapter.length > 0 && (
                <button
                  type="button"
                  onClick={() => onSetStepFilter('perdiveis')}
                  className={
                    isVibrant
                      ? `rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          effectiveStepFilter === 'perdiveis'
                            ? 'bg-amber-400 text-slate-950 shadow-xs'
                            : tokens.controls.segmentedInactive
                        }`
                      : `rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          effectiveStepFilter === 'perdiveis'
                            ? 'bg-white text-amber-800 shadow-xs border-amber-200/70'
                            : 'border-transparent text-slate-600 hover:text-slate-900'
                        }`
                  }
                >
                  Perdíveis ({missableStepsInChapter.length})
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {isOpen('steps-card', true) && (
        <div className="divide-y divide-slate-100">
          {visibleSteps.length === 0 ? (
            <div className="px-6 py-7 text-center space-y-2.5">
              <p className="text-sm font-medium text-slate-700">
                {effectiveStepFilter === 'pendentes'
                  ? 'Todos os passos deste capítulo já foram concluídos.'
                  : 'Nenhum passo encontrado para este filtro.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => onSetStepFilter('todos')}
                  className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                >
                  Ver todos os passos
                </button>
                {nextPendingChapter &&
                  nextPendingChapter.chapter.id !== chapter.id && (
                    <button
                      type="button"
                      onClick={jumpToNextPending}
                      className="inline-flex items-center gap-1.5 rounded-full bg-red-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-800 transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                    >
                      <span>
                        Ir para Cap. {nextPendingChapter.chapter.number}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </button>
                  )}
              </div>
            </div>
          ) : (
            visibleSteps.map((step) => {
              const index = chapter.steps.findIndex(
                (s) => s.id === step.id
              );
              const checked = completedStepIds.includes(step.id);
              const isNextStep = firstPendingStepInChapter?.id === step.id;
              const stepDetailId = `step-${step.id}`;
              const stepDefaultOpen = !checked && !compactMode;
              const stepOpen = isOpen(stepDetailId, stepDefaultOpen);
              const isCompactChecked = checked && !stepOpen;
              const linkedAchievements = (step.achievementIds ?? [])
                .map(
                  (achId) =>
                    chapterAchievements.find(
                      (ach) => ach.id.replace(/^(lg|ss)-/, '') === achId
                    ) ??
                    builtinAchievements.find(
                      (ach) => ach.id.replace(/^(lg|ss)-/, '') === achId
                    )
                )
                .filter(
                  (ach): ach is NonNullable<typeof ach> => Boolean(ach)
                );
              const hasLinkedAchievement = linkedAchievements.length > 0;
              const linkedPoints = linkedAchievements.reduce(
                (sum, ach) => sum + ach.points,
                0
              );
              const linkedTooltip =
                linkedAchievements.length > 0
                  ? `Conquista RetroAchievements: ${linkedAchievements
                      .map((ach) => `${ach.title} (${ach.points} pts)`)
                      .join(' · ')}`
                  : 'Conquista RetroAchievements';

              const rowHighlightClass = step.isMissable && !checked
                ? 'bg-amber-50/45 hover:bg-amber-50/70'
                : isNextStep
                ? 'bg-red-50/30 hover:bg-red-50/50'
                : checked
                ? 'bg-slate-50/40 hover:bg-slate-50/75'
                : 'hover:bg-slate-50/60';

              return (
                <div
                  key={step.id}
                  className={`flex items-start gap-2 transition-colors ${rowHighlightClass}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(stepDetailId, checked ? !compactMode : false);
                      onToggleStep(step.id);
                    }}
                    className={`flex-1 min-w-0 text-left flex items-start gap-3.5 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600/70 ${
                      isCompactChecked
                        ? compactMode
                          ? expertMode
                            ? 'px-4 py-2'
                            : 'pl-4 py-2 pr-1'
                          : expertMode
                          ? 'px-6 py-2.5'
                          : 'pl-6 py-2.5 pr-1'
                        : compactMode
                        ? expertMode
                          ? 'px-4 py-2.5'
                          : 'pl-4 py-2.5 pr-1'
                        : expertMode
                        ? 'px-6 py-4'
                        : 'pl-6 py-4 pr-1'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors ${
                        isVibrant ? 'border-2' : 'border'
                      } ${
                        checked
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : isNextStep
                          ? isVibrant
                            ? 'border-red-600 bg-white text-transparent'
                            : 'border-red-500 bg-white text-transparent'
                          : isVibrant
                          ? 'border-slate-900/40 bg-white text-transparent'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-mono tabular-nums text-xs text-slate-400">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <span
                          className={`text-sm font-semibold ${
                            checked
                              ? 'text-slate-400 line-through'
                              : 'text-slate-900'
                          }`}
                        >
                          {adaptBeginnerTextForGame(
                            step.title,
                            activeGameId
                          )}
                        </span>
                        {hasLinkedAchievement && (
                          <span
                            title={linkedTooltip}
                            aria-label={linkedTooltip}
                            className={`${checked ? 'opacity-65' : ''} ${
                              isVibrant
                                ? 'inline-flex items-center gap-1 rounded-full border border-amber-400/80 bg-white px-2 py-0.5 text-[10px] font-bold text-amber-900'
                                : 'inline-flex items-center gap-1 rounded-md border border-amber-200/70 bg-amber-50/70 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700'
                            }`}
                          >
                            <Trophy
                              className="h-3 w-3 shrink-0 text-amber-600"
                              aria-hidden="true"
                            />
                            <span className="font-mono tabular-nums">
                              {linkedPoints > 0 ? `${linkedPoints}p` : 'RA'}
                            </span>
                          </span>
                        )}
                        {isNextStep && (
                          <span
                            className={
                              isVibrant
                                ? 'rounded-full bg-red-700 px-2.5 py-0.5 text-[11px] font-bold text-white'
                                : 'rounded-md border border-red-200/70 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700'
                            }
                          >
                            Próximo passo
                          </span>
                        )}
                        {step.isMissable && (
                          <span
                            className={`${checked ? 'opacity-70' : ''} ${
                              isVibrant
                                ? 'inline-flex items-center gap-1 rounded-full border border-amber-400 bg-amber-300/90 px-2.5 py-0.5 text-[11px] font-bold text-slate-950'
                                : 'inline-flex items-center gap-1 rounded-md border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800'
                            }`}
                          >
                            <ShieldAlert
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                            <span>Perdível</span>
                          </span>
                        )}
                      </div>

                      {!expertMode && stepOpen && (
                        <>
                          <p
                            className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                              checked ? 'text-slate-400' : 'text-slate-600'
                            }`}
                          >
                            {adaptBeginnerTextForGame(
                              step.description,
                              activeGameId
                            )}
                          </p>
                          {step.isMissable && step.missableNote && (
                            <p className="mt-1 text-xs font-semibold text-amber-800">
                              {step.missableNote}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  </button>

                  {!expertMode && (
                    <button
                      type="button"
                      onClick={() => toggle(stepDetailId, stepDefaultOpen)}
                      aria-expanded={stepOpen}
                      aria-label={`Alternar descrição de ${step.title}`}
                      className={`shrink-0 text-slate-400 hover:text-slate-700 transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600/70 ${
                        isCompactChecked
                          ? compactMode
                            ? 'p-2 pr-4'
                            : 'p-2.5 pr-6'
                          : compactMode
                          ? 'p-2.5 pr-4'
                          : 'p-4 pr-6'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          stepOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
