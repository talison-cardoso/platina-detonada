'use client';

import { AlertTriangle } from 'lucide-react';
import type { useAppTheme } from '@/hooks/useAppTheme';
import type { getChaptersForGame } from '@/data/game-registry';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];
type WalkthroughChapter = ReturnType<typeof getChaptersForGame>[number];

interface ChapterMobilePickerProps {
  chapters: WalkthroughChapter[];
  chapter: WalkthroughChapter;
  chapterIndex: number;
  completedStepIds: string[];
  onSelectChapter: (chapterId: string) => void;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export function ChapterMobilePicker({
  chapters,
  chapter,
  chapterIndex,
  completedStepIds,
  onSelectChapter,
  isVibrant,
  tokens,
}: ChapterMobilePickerProps) {
  return (
    <div
      className={`mb-4 lg:hidden p-3.5 ${
        isVibrant
          ? tokens.surfaces.card
          : 'rounded-2xl border border-slate-200/90 bg-white'
      }`}
    >
      <label
        htmlFor="mobile-chapter-select"
        className={`block text-xs mb-1.5 ${
          isVibrant ? 'font-bold text-slate-700' : 'font-medium text-slate-500'
        }`}
      >
        Capítulo ativo ({chapterIndex + 1} de {chapters.length})
      </label>
      <select
        id="mobile-chapter-select"
        value={chapter.id}
        onChange={(e) => onSelectChapter(e.target.value)}
        className={
          isVibrant
            ? tokens.controls.input
            : 'w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-red-600 focus:bg-white focus:outline-none'
        }
      >
        {chapters.map((ch) => {
          const done = ch.steps.filter((s) =>
            completedStepIds.includes(s.id)
          ).length;
          return (
            <option key={ch.id} value={ch.id}>
              Cap. {ch.number} — {ch.title} ({done}/{ch.steps.length})
            </option>
          );
        })}
      </select>
    </div>
  );
}

interface ChapterSidebarProps {
  chapters: WalkthroughChapter[];
  chapter: WalkthroughChapter;
  completedStepIds: string[];
  onSelectChapter: (chapterId: string) => void;
  compactMode: boolean;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export function ChapterSidebar({
  chapters,
  chapter,
  completedStepIds,
  onSelectChapter,
  compactMode,
  isVibrant,
  tokens,
}: ChapterSidebarProps) {
  return (
    <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
      <div
        className={`sticky top-20 overflow-hidden ${tokens.surfaces.card}`}
      >
        <div
          className={`flex items-center justify-between gap-2 ${
            tokens.surfaces.headerBand
          } ${compactMode ? 'px-4 py-3' : 'px-4 py-3.5'}`}
        >
          <h2 className="font-display text-sm font-bold tracking-tight text-slate-900">
            Capítulos da Jornada
          </h2>
          <span
            className={
              isVibrant
                ? 'rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono tabular-nums text-xs font-bold text-slate-700'
                : 'font-mono tabular-nums text-xs text-slate-400'
            }
          >
            {chapters.length}
          </span>
        </div>

        <div className="max-h-[calc(100vh-8.5rem)] overflow-y-auto p-2 space-y-1">
          {chapters.map((ch) => {
            const isSelected = ch.id === chapter.id;
            const doneCount = ch.steps.filter((s) =>
              completedStepIds.includes(s.id)
            ).length;
            const allDone = doneCount === ch.steps.length;
            const hasPendingMissable =
              !allDone &&
              (ch.missableAlerts.length > 0 ||
                ch.steps.some(
                  (s) => s.isMissable && !completedStepIds.includes(s.id)
                ));

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(ch.id)}
                className={`w-full text-left rounded-xl px-3 transition-all flex items-start justify-between gap-2.5 ${
                  compactMode ? 'py-2' : 'py-2.5'
                } ${
                  isVibrant
                    ? isSelected
                      ? 'border-2 border-slate-900 bg-red-700 text-white shadow-[0_2px_0_0_#0F172A]'
                      : 'border border-transparent bg-white text-slate-700 hover:border-slate-200 hover:bg-slate-50/90'
                    : isSelected
                    ? 'border border-red-200/80 bg-red-50/70 text-slate-900'
                    : 'border border-transparent bg-white text-slate-700 hover:bg-slate-50/90'
                }`}
              >
                <div className="min-w-0">
                  <div
                    className={`flex items-center gap-1.5 text-[11px] font-mono tabular-nums ${
                      isVibrant && isSelected
                        ? 'text-red-100'
                        : 'text-slate-500'
                    }`}
                  >
                    <span
                      className={
                        isSelected
                          ? isVibrant
                            ? 'text-white font-bold'
                            : 'text-red-700 font-semibold'
                          : ''
                      }
                    >
                      Cap. {ch.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{ch.recommendedLevelRange}</span>
                    {hasPendingMissable && (
                      <AlertTriangle
                        className={`h-3 w-3 shrink-0 ${
                          isVibrant && isSelected
                            ? 'text-amber-300'
                            : 'text-amber-600'
                        }`}
                        aria-label="Capítulo com alerta perdível pendente"
                      />
                    )}
                  </div>
                  <p
                    className={`mt-0.5 text-xs sm:text-[13px] font-semibold leading-snug ${
                      isSelected
                        ? isVibrant
                          ? 'text-white font-bold'
                          : 'text-red-800'
                        : 'text-slate-900'
                    }`}
                  >
                    {ch.title}
                  </p>
                </div>
                <span
                  className={`mt-0.5 font-mono tabular-nums text-xs shrink-0 ${
                    isSelected
                      ? isVibrant
                        ? 'text-white font-bold'
                        : 'text-red-700 font-semibold'
                      : allDone
                      ? 'text-emerald-700 font-semibold'
                      : 'text-slate-400'
                  }`}
                >
                  {doneCount}/{ch.steps.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
