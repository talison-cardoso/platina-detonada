'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import {
  getTeamArchetypeGroupsForGame,
  StarterArchetypeGroup,
  TeamArchetype,
} from '@/data/team-archetypes';
import { resolveTeamSpeciesList } from '@/data/team-catalog';
import { buildGlobalGymOverview } from '@/lib/team-strategy';
import { SpriteStyle, StarterId } from '@/lib/types';

interface TeamArchetypesSectionProps {
  activeGameId: string;
  starter: StarterId;
  completedStepIds: string[];
  teamPokemonIds: number[];
  onLoadArchetype: (teamIds: number[]) => void;
  onGoToMyTeam: () => void;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode?: boolean;
}

export default function TeamArchetypesSection({
  activeGameId,
  starter,
  completedStepIds,
  teamPokemonIds,
  onLoadArchetype,
  onGoToMyTeam,
  showPokemonSprites,
  spriteStyle,
  compactMode = false,
}: TeamArchetypesSectionProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const { isOpen, toggle } = useCollapsibleSections(
    !compactMode,
    `pokeplatina:ui-collapse:guide:${activeGameId}`
  );

  const groups = useMemo<StarterArchetypeGroup[]>(
    () => getTeamArchetypeGroupsForGame(activeGameId),
    [activeGameId]
  );

  const [selectedStarterId, setSelectedStarterId] = useState<StarterId>(starter);
  const [recentlyAppliedKey, setRecentlyAppliedKey] = useState<string | null>(
    null
  );

  const activeGroup =
    groups.find((g) => g.starterId === selectedStarterId) ??
    groups.find((g) => g.starterId === starter) ??
    groups[0];

  const getSpriteFrame = (tone: StarterArchetypeGroup['chipTone']) => {
    if (isVibrant) {
      if (tone === 'emerald') return 'border-2 border-slate-900 bg-emerald-50/90';
      if (tone === 'blue') return 'border-2 border-slate-900 bg-sky-50/90';
      if (tone === 'amber') return 'border-2 border-slate-900 bg-amber-50/90';
      return 'border-2 border-slate-900 bg-red-50/90';
    }
    if (tone === 'emerald') return 'border-emerald-200/80 bg-emerald-50/75';
    if (tone === 'blue') return 'border-sky-200/80 bg-sky-50/75';
    if (tone === 'amber') return 'border-amber-200/80 bg-amber-50/75';
    return 'border-red-200/80 bg-red-50/75';
  };

  const handleApplyArchetype = (archetype: TeamArchetype, key: string) => {
    const ids = archetype.members.map((m) => m.pokemonId).slice(0, 6);
    onLoadArchetype(ids);
    setRecentlyAppliedKey(key);
  };

  if (!activeGroup) return null;

  return (
    <div className={compactMode ? 'space-y-3.5' : 'space-y-5'}>
      {/* Starter Picker & Summary Strip */}
      <div
        className={`${tokens.surfaces.card} ${
          compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
        } space-y-4`}
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <PokemonSprite
              pokemonId={activeGroup.pokemonId}
              name={activeGroup.name}
              enabled={showPokemonSprites}
              styleMode={spriteStyle}
              size={compactMode ? 'sm' : 'md'}
              frameClassName={getSpriteFrame(activeGroup.chipTone)}
            />
            <div className="min-w-0">
              <p className="text-xs text-slate-500">
                {activeGroup.typesLabel} · {activeGroup.difficulty}
                {activeGroup.starterId === starter ? ' · Seu inicial' : ''}
              </p>
              <h2 className="font-display text-lg font-bold tracking-tight text-slate-900">
                3 arquétipos para {activeGroup.name}
              </h2>
            </div>
          </div>

          {groups.length > 1 && (
            <div
              role="group"
              aria-label="Escolher inicial para explorar arquétipos"
              className={
                isVibrant
                  ? 'grid grid-cols-3 sm:inline-flex items-center gap-1 w-full sm:w-auto rounded-full border-2 border-slate-900 bg-slate-100 p-1 self-start'
                  : 'grid grid-cols-3 sm:inline-flex items-center gap-1 w-full sm:w-auto rounded-full border border-slate-200/90 bg-slate-50/90 p-1 self-start'
              }
            >
              {groups.map((g) => {
                const active = g.starterId === activeGroup.starterId;
                return (
                  <button
                    key={g.starterId}
                    type="button"
                    onClick={() => setSelectedStarterId(g.starterId)}
                    className={`rounded-full border px-3 py-1.5 text-xs text-center transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                      isVibrant
                        ? active
                          ? 'border-transparent bg-red-700 font-bold text-white shadow-xs'
                          : 'border-transparent font-bold text-slate-700 hover:text-slate-950'
                        : active
                        ? 'bg-white font-semibold text-slate-900 shadow-xs border-slate-200/70'
                        : 'border-transparent font-semibold text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {g.name}
                    {g.starterId === starter ? ' ★' : ''}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-3.5">
          <p className="leading-relaxed">
            <span className="font-semibold text-emerald-700">Pontos fortes: </span>
            {activeGroup.strengths}
          </p>
          <p className="leading-relaxed">
            <span className="font-semibold text-slate-900">Atenção: </span>
            {activeGroup.caution}
          </p>
        </div>
      </div>

      {/* 3 Archetype Cards Grid */}
      <div
        className={`grid grid-cols-1 lg:grid-cols-3 items-start ${
          compactMode ? 'gap-3.5' : 'gap-5'
        }`}
      >
        {activeGroup.archetypes.map((archetype) => {
          const archetypeKey = `${activeGroup.starterId}-${archetype.id}`;
          const sectionId = `archetype-${archetype.id}`;
          const open = isOpen(sectionId);
          const ids = archetype.members.map((m) => m.pokemonId).slice(0, 6);
          const isLoaded =
            teamPokemonIds.length === ids.length &&
            ids.every((id, idx) => teamPokemonIds[idx] === id);

          const resolvedSpecies = resolveTeamSpeciesList(activeGameId, ids);
          const overview = buildGlobalGymOverview(
            activeGameId,
            resolvedSpecies,
            completedStepIds
          );
          const strongCount = overview.filter(
            (g) => g.analysis.readinessStatus === 'strong'
          ).length;

          return (
            <article
              key={archetypeKey}
              className={`${tokens.surfaces.card} flex flex-col overflow-hidden`}
            >
              <button
                type="button"
                onClick={() => toggle(sectionId)}
                aria-expanded={open}
                className={`${tokens.surfaces.headerBand} w-full text-left hover:bg-slate-100/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 ${
                  !open ? 'border-b-0' : ''
                } ${compactMode ? 'px-4 py-3.5' : 'px-5 py-4'} space-y-1`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold tracking-tight text-slate-900">
                    {archetype.label}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-500 whitespace-nowrap">
                      {strongCount}/{overview.length} ginásios fortes
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {archetype.summary}
                </p>
                <p className="text-[11px] text-slate-500">
                  {archetype.tradeFree
                    ? 'Evoluções 100% solo (sem trocas)'
                    : 'Inclui opção com troca opcional'}
                </p>
              </button>

              {open && (
                <>
                  <div
                    className={`divide-y divide-slate-100 flex-1 ${
                      compactMode ? 'px-3.5 py-1.5' : 'px-4 py-2'
                    }`}
                  >
                    {archetype.members.map((member) => (
                      <div
                        key={`${archetypeKey}-${member.pokemonId}`}
                        className="flex items-center gap-2.5 py-2"
                      >
                        <PokemonSprite
                          pokemonId={member.pokemonId}
                          name={member.name}
                          enabled={showPokemonSprites}
                          styleMode={spriteStyle}
                          size="sm"
                          frameClassName={
                            isVibrant
                              ? 'border border-slate-900/20 bg-white shrink-0'
                              : 'border border-slate-200/80 bg-white shrink-0'
                          }
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-xs sm:text-sm font-bold text-slate-900 leading-tight truncate">
                            {member.name}
                            <span className="ml-1.5 font-sans text-[11px] font-normal text-slate-500">
                              · {member.role}
                            </span>
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {member.whereToGet}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    className={`border-t ${tokens.surfaces.divider} ${
                      compactMode ? 'p-3.5' : 'p-4'
                    } space-y-2`}
                  >
                    <button
                      type="button"
                      onClick={() => handleApplyArchetype(archetype, archetypeKey)}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        isLoaded
                          ? isVibrant
                            ? 'border-2 border-slate-900 bg-emerald-100 font-bold text-emerald-950'
                            : 'border border-emerald-200 bg-emerald-50 font-semibold text-emerald-800'
                          : isVibrant
                          ? 'border-2 border-slate-900 bg-red-700 font-bold text-white shadow-[0_2px_0_0_#0F172A] hover:bg-red-800'
                          : 'border border-transparent bg-slate-900 font-semibold text-white hover:bg-slate-800'
                      }`}
                    >
                      {isLoaded && (
                        <Check
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {isLoaded
                          ? 'Aplicado no Meu Time'
                          : 'Carregar no Meu Time'}
                      </span>
                    </button>

                    {isLoaded && recentlyAppliedKey === archetypeKey && (
                      <button
                        type="button"
                        onClick={onGoToMyTeam}
                        className="inline-flex w-full items-center justify-center gap-1 text-[11px] font-semibold text-red-700 hover:text-red-800 transition-colors"
                      >
                        <span>Ver cobertura detalhada em Meu Time</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
