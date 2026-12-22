'use client';

import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  Compass,
  ShieldCheck,
} from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import { resolveTeamSpeciesList } from '@/data/team-catalog';
import {
  analyzeHmUtilities,
  buildGlobalGymOverview,
} from '@/lib/team-strategy';

interface TeamGuideExtrasProps {
  activeGameId: string;
  teamPokemonIds: number[];
  completedStepIds: string[];
  onInspectGym: (chapterId: string) => void;
  compactMode?: boolean;
}

export default function TeamGuideExtras({
  activeGameId,
  teamPokemonIds,
  completedStepIds,
  onInspectGym,
  compactMode = false,
}: TeamGuideExtrasProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const { isOpen, toggle } = useCollapsibleSections(
    !compactMode,
    `pokeplatina:ui-collapse:guide:${activeGameId}`
  );

  const teamSpecies = useMemo(
    () => resolveTeamSpeciesList(activeGameId, teamPokemonIds),
    [activeGameId, teamPokemonIds]
  );

  const gymOverview = useMemo(
    () => buildGlobalGymOverview(activeGameId, teamSpecies, completedStepIds),
    [activeGameId, teamSpecies, completedStepIds]
  );

  const hmUtilities = useMemo(
    () => analyzeHmUtilities(teamSpecies, activeGameId),
    [teamSpecies, activeGameId]
  );

  const coveredHmCount = hmUtilities.filter((h) => h.covered).length;
  const strongGymsCount = gymOverview.filter(
    (g) => g.analysis.readinessStatus === 'strong'
  ).length;
  const gymMatrixOpen = isOpen('guide-gym-matrix');
  const hmCoverageOpen = isOpen('guide-hm-coverage');

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] items-start ${
        compactMode ? 'gap-3.5' : 'gap-5'
      }`}
    >
      {/* Global Gym & League Coverage Matrix */}
      <section
        aria-label="Cobertura global da campanha"
        className={`${tokens.surfaces.card} overflow-hidden flex flex-col`}
      >
        <button
          type="button"
          onClick={() => toggle('guide-gym-matrix')}
          aria-expanded={gymMatrixOpen}
          className={`${tokens.surfaces.headerBand} w-full text-left flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-100/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 ${
            !gymMatrixOpen ? 'border-b-0' : ''
          } ${compactMode ? 'px-4 py-3' : 'px-5 py-3.5'}`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck
              className="h-4 w-4 text-emerald-600 shrink-0"
              aria-hidden="true"
            />
            <h2 className={tokens.typography.sectionTitle}>
              Panorama dos Ginásios &amp; Liga
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-600 whitespace-nowrap">
              {teamSpecies.length === 0
                ? 'Adicione Pokémon em Meu Time'
                : `${strongGymsCount}/${gymOverview.length} prontos`}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                gymMatrixOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </div>
        </button>

        {gymMatrixOpen && (
          <div className="divide-y divide-slate-100 flex-1">
            {gymOverview.map((gym) => {
              const status = gym.analysis.readinessStatus;
              const statusLabel =
                status === 'empty'
                  ? 'Sem time'
                  : status === 'strong'
                  ? 'Forte'
                  : status === 'risky'
                  ? 'Atenção'
                  : 'Equilibrado';
              const statusClass =
                status === 'strong'
                  ? 'text-emerald-700'
                  : status === 'risky'
                  ? 'text-red-700'
                  : status === 'empty'
                  ? 'text-slate-400'
                  : 'text-amber-700';

              return (
                <button
                  key={gym.chapterId}
                  type="button"
                  onClick={() => onInspectGym(gym.chapterId)}
                  className={`w-full text-left flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors ${
                    compactMode ? 'px-4 py-2' : 'px-5 py-2.5'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                      <span className="font-mono tabular-nums text-[11px] font-medium text-slate-400 mr-1.5">
                        Cap. {gym.chapterNumber}
                      </span>
                      {gym.leader}
                      <span className="ml-1.5 font-normal text-xs text-slate-500">
                        · {gym.specialty}
                      </span>
                      <span className="ml-1.5 font-mono tabular-nums font-normal text-[11px] text-slate-500">
                        · Cap Nv. {gym.recommendedLevel}
                      </span>
                      {gym.isCompleted && (
                        <span className="ml-1.5 text-[11px] font-semibold text-emerald-700">
                          · concluído
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 text-xs">
                    <span className="font-mono tabular-nums text-[11px] text-slate-500">
                      {gym.analysis.coveredEnemyCount}/
                      {gym.analysis.totalEnemyCount}
                    </span>
                    <span
                      className={`font-semibold text-[11px] whitespace-nowrap ${statusClass}`}
                    >
                      {statusLabel}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-slate-300"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* HM Utility Checklist */}
      <section
        aria-label="Checklist de HMs e utilidades da jornada"
        className={`${tokens.surfaces.card} overflow-hidden flex flex-col`}
      >
        <button
          type="button"
          onClick={() => toggle('guide-hm-coverage')}
          aria-expanded={hmCoverageOpen}
          className={`${tokens.surfaces.headerBand} w-full text-left flex items-center justify-between gap-2 hover:bg-slate-100/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 ${
            !hmCoverageOpen ? 'border-b-0' : ''
          } ${compactMode ? 'px-4 py-3' : 'px-5 py-3.5'}`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Compass
              className="h-4 w-4 text-red-600 shrink-0"
              aria-hidden="true"
            />
            <h2 className={tokens.typography.sectionTitle}>
              Cobertura de HMs
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-600 whitespace-nowrap">
              {coveredHmCount}/{hmUtilities.length}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                hmCoverageOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </div>
        </button>

        {hmCoverageOpen && (
          <div className="divide-y divide-slate-100 flex-1">
            {hmUtilities.map((hm) => (
            <div
              key={hm.id}
              className={`flex items-start justify-between gap-3 ${
                compactMode ? 'px-4 py-2.5' : 'px-5 py-3'
              }`}
            >
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  {hm.name}
                </p>
                <p className="text-[11px] text-slate-500 leading-snug">
                  {hm.requiredNote}
                </p>
                {hm.coveredBy.length > 0 && (
                  <p className="mt-0.5 text-[11px] font-medium text-emerald-700 truncate">
                    {hm.coveredBy.slice(0, 2).join(', ')}
                    {hm.coveredBy.length > 2
                      ? ` +${hm.coveredBy.length - 2}`
                      : ''}
                  </p>
                )}
              </div>

              <span
                className={`mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                  hm.covered
                    ? 'text-emerald-700'
                    : isVibrant
                    ? 'text-amber-800'
                    : 'text-slate-500'
                }`}
              >
                {hm.covered ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Coberto</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Falta</span>
                  </>
                )}
              </span>
            </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
