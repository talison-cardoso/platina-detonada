'use client';

import { Award, Compass, ListChecks } from 'lucide-react';
import CloudSyncIndicator from '@/components/CloudSyncIndicator';
import { useAppTheme } from '@/hooks/useAppTheme';
import { GameProgressType } from '@/lib/types';

interface ProgressStripProps {
  completedSteps: number;
  totalSteps: number;
  caughtCount: number;
  totalTrackedEncounters: number;
  achievementsDone: number;
  achievementsTotal: number;
  gameType?: GameProgressType;
  raConnectedUsername: string;
  compactMode?: boolean;
}

export default function ProgressStrip({
  completedSteps,
  totalSteps,
  caughtCount,
  totalTrackedEncounters,
  achievementsDone,
  achievementsTotal,
  gameType = 'retroachievements',
  raConnectedUsername,
  compactMode = false,
}: ProgressStripProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';

  const stepPct =
    totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
  const achPct =
    achievementsTotal > 0
      ? Math.round((achievementsDone / achievementsTotal) * 100)
      : 0;
  const overallPct = Math.round((stepPct + achPct) / 2);

  return (
    <section
      aria-label="Resumo do progresso"
      className={tokens.progressStrip.wrapper}
    >
      <div
        className={`mx-auto max-w-[1360px] px-4 sm:px-6 ${
          compactMode ? 'py-2' : 'py-2.5'
        }`}
      >
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between text-xs">
          {/* 4 Structured Progress Metrics */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-1.5 sm:gap-2">
            <div
              className={`inline-flex items-center justify-between sm:justify-start gap-1.5 whitespace-nowrap min-w-0 ${tokens.progressStrip.metricPill}`}
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <ListChecks
                  className="h-3.5 w-3.5 shrink-0 text-red-600"
                  aria-hidden="true"
                />
                <span className="text-slate-600 truncate">Etapas</span>
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                {completedSteps}/{totalSteps}
              </span>
            </div>

            <div
              className={`inline-flex items-center justify-between sm:justify-start gap-1.5 whitespace-nowrap min-w-0 ${tokens.progressStrip.metricPill}`}
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <Compass
                  className="h-3.5 w-3.5 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <span className="text-slate-600 truncate">Capturas</span>
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                {caughtCount}/{totalTrackedEncounters}
              </span>
            </div>

            <div
              className={`inline-flex items-center justify-between sm:justify-start gap-1.5 whitespace-nowrap min-w-0 ${tokens.progressStrip.metricPill}`}
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <Award
                  className="h-3.5 w-3.5 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
                <span className="truncate text-slate-600">
                  {gameType === 'objetivos'
                    ? 'Marcos'
                    : raConnectedUsername
                    ? `RA (${raConnectedUsername})`
                    : 'Conquistas'}
                </span>
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                {achievementsDone}/{achievementsTotal}
              </span>
            </div>

            <div
              className={`inline-flex items-center justify-between sm:justify-start gap-2 whitespace-nowrap min-w-0 ${tokens.progressStrip.platinumPill}`}
            >
              <span
                className={
                  isVibrant ? 'font-bold text-slate-950' : 'text-slate-600'
                }
              >
                Platina
              </span>
              <div className="inline-flex items-center gap-1.5 shrink-0">
                <div
                  className={`h-1.5 w-11 sm:w-16 overflow-hidden rounded-full ${tokens.progressStrip.platinumTrack}`}
                >
                  <div
                    className={`h-full rounded-full transition-[width] duration-200 ${tokens.progressStrip.platinumFill}`}
                    style={{ width: `${overallPct}%` }}
                  />
                </div>
                <span
                  className={`font-mono tabular-nums font-bold ${tokens.progressStrip.platinumText}`}
                >
                  {overallPct}%
                </span>
              </div>
            </div>
          </div>

          <CloudSyncIndicator variant="inline" />
        </div>
      </div>
    </section>
  );
}
