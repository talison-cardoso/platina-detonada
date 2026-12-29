'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Swords } from 'lucide-react';
import badgesImg from '@/src/assets/images/kanto_badges_trophy_1796906128420.jpg';
import PokemonInlinePreviewList, {
  PokemonPreviewItem,
} from '@/components/PokemonInlinePreview';
import PokemonTypeBadge from '@/components/PokemonTypeBadge';
import {
  analyzeDefensiveMatchups,
  analyzeTeamAgainstGym,
  normalizeTypeList,
} from '@/lib/pokemon-types';
import { adaptBeginnerTextForGame } from '@/lib/version-adapter';
import type { SpriteStyle } from '@/lib/types';
import type { useAppTheme } from '@/hooks/useAppTheme';
import type { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import type { resolveTeamSpeciesList } from '@/data/team-catalog';
import type { getChaptersForGame } from '@/data/game-registry';
import { getGymBadgeArt } from './gym-badges';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];
type CollapsibleState = ReturnType<typeof useCollapsibleSections>;
type WalkthroughChapter = ReturnType<typeof getChaptersForGame>[number];
type TeamSpecies = ReturnType<typeof resolveTeamSpeciesList>;

interface ChapterGymStrategyProps {
  activeGameId: string;
  chapter: WalkthroughChapter;
  teamSpecies: TeamSpecies;
  isRby: boolean;
  isGen6: boolean;
  isOpen: CollapsibleState['isOpen'];
  toggle: CollapsibleState['toggle'];
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode: boolean;
  expertMode: boolean;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function ChapterGymStrategy({
  activeGameId,
  chapter,
  teamSpecies,
  isRby,
  isGen6,
  isOpen,
  toggle,
  showPokemonSprites,
  spriteStyle,
  compactMode,
  expertMode,
  isVibrant,
  tokens,
}: ChapterGymStrategyProps) {
  if (!chapter.gymStrategy) return null;

  const gymStrategy = chapter.gymStrategy;
  const specificBadges = getGymBadgeArt(chapter.id, activeGameId);
  const hasSpecificBadges = specificBadges.length > 0;
  const gymOpen = isOpen('gym');
  const teamMatchup = analyzeTeamAgainstGym(teamSpecies, gymStrategy, {
    isGen1: isRby,
    isGen6,
  });
  const bossTeam = gymStrategy.teamPokemon ?? [];

  return (
    <div className={`overflow-hidden ${tokens.surfaces.card}`}>
      <button
        type="button"
        onClick={() => toggle('gym')}
        aria-expanded={gymOpen}
        className={`w-full text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors ${
          compactMode ? 'p-4' : 'px-5 py-4 sm:px-6'
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span
              className={
                isVibrant
                  ? 'inline-flex items-center gap-1 rounded-full bg-red-700 px-2.5 py-0.5 text-[11px] font-bold text-white'
                  : 'inline-flex items-center gap-1.5 font-semibold text-red-700'
              }
            >
              <Swords
                className={`h-3.5 w-3.5 shrink-0 ${
                  isVibrant ? 'text-white' : 'text-red-600'
                }`}
                aria-hidden="true"
              />
              <span>Ginásio / Marco</span>
            </span>
            <span className="font-medium">{gymStrategy.city}</span>
          </div>
          <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900">
            {gymStrategy.leader} — {gymStrategy.badgeName}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-600 font-mono tabular-nums">
            <span>Tipo: {gymStrategy.specialty}</span>
            <span aria-hidden="true">·</span>
            <span>Cap Nv. {gymStrategy.recommendedLevel}</span>
            <span aria-hidden="true">·</span>
            <span>Ás: {gymStrategy.acePokemon}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {hasSpecificBadges && (
            <div className="flex items-center gap-1.5">
              {specificBadges.map((badge) => (
                <div
                  key={badge.alt}
                  className={`flex h-11 w-11 items-center justify-center p-1.5 ${tokens.achievements.badgeFrame}`}
                  title={badge.title ?? gymStrategy.badgeName}
                >
                  <Image
                    src={badge.src}
                    alt={badge.alt}
                    width={32}
                    height={32}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-7 w-7 object-contain"
                  />
                </div>
              ))}
            </div>
          )}
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
              gymOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </div>
      </button>

      {gymOpen && (
        <div
          className={`${
            isVibrant
              ? 'border-t-2 border-slate-900/10'
              : 'border-t border-slate-100'
          } ${
            hasSpecificBadges
              ? compactMode
                ? 'p-4'
                : 'p-5 sm:p-6'
              : 'grid grid-cols-1 md:grid-cols-12 items-stretch'
          }`}
        >
          <div
            className={
              hasSpecificBadges
                ? ''
                : compactMode
                ? 'p-4 md:col-span-8'
                : 'p-5 sm:p-6 md:col-span-8'
            }
          >
            <div
              className={`mb-3.5 flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs ${
                isVibrant
                  ? teamSpecies.length === 0
                    ? 'border-2 border-slate-200 bg-slate-50/90'
                    : teamMatchup.readinessStatus === 'strong'
                    ? 'border-2 border-emerald-300 bg-emerald-50/70'
                    : teamMatchup.readinessStatus === 'risky'
                    ? 'border-2 border-red-200 bg-red-50/60'
                    : 'border-2 border-slate-200 bg-slate-50/90'
                  : 'border border-slate-200/80 bg-slate-50/70'
              }`}
            >
              {teamSpecies.length === 0 ? (
                <span className="text-slate-600">
                  Nenhum Pokémon na sua equipe atual para comparar
                  contra este ginásio.
                </span>
              ) : (
                <span className="text-slate-700 font-mono tabular-nums">
                  Sua equipe ({teamSpecies.length}/6):{' '}
                  <span
                    className={
                      teamMatchup.readinessStatus === 'strong'
                        ? 'font-bold text-emerald-700'
                        : teamMatchup.readinessStatus === 'risky'
                        ? 'font-bold text-red-700'
                        : 'font-bold text-slate-900'
                    }
                  >
                    {teamMatchup.coveredEnemyCount}/
                    {teamMatchup.totalEnemyCount} oponentes cobertos
                    por STAB
                  </span>
                  {teamMatchup.criticalWeaknessCount > 0 && (
                    <span className="text-amber-800 font-bold">
                      {' '}
                      · {teamMatchup.criticalWeaknessCount}{' '}
                      fraqueza(s) exposta(s)
                    </span>
                  )}
                </span>
              )}
              <Link
                href={`/guia?aba=time&ginasio=${chapter.id}`}
                className="font-bold text-red-700 hover:text-red-800 whitespace-nowrap shrink-0"
              >
                Analisar no Time &amp; Tipos →
              </Link>
            </div>

            {gymStrategy.teamPokemon && gymStrategy.teamPokemon.length > 0 && (
              <div className="pb-3 border-b border-slate-100">
                <PokemonInlinePreviewList
                  key={`gym-team-${chapter.id}-${activeGameId}`}
                  label="Equipe do Ginásio:"
                  items={bossTeam.map((poke, idx): PokemonPreviewItem => {
                    const pokeTypes = normalizeTypeList(poke.types);
                    const pokeDef =
                      pokeTypes.length > 0
                        ? analyzeDefensiveMatchups(pokeTypes, {
                            isGen1: isRby,
                            isGen6,
                          })
                        : null;

                    return {
                      key: `${chapter.id}-${poke.pokemonId}-${idx}`,
                      pokemonId: poke.pokemonId,
                      name: poke.name,
                      inlineSuffix: `(Nv. ${poke.level})`,
                      subtitle:
                        pokeTypes.length > 0
                          ? `Nv. ${poke.level}`
                          : `Nv. ${poke.level} · ${poke.types.join(' / ')}`,
                      subtitleBadges:
                        pokeTypes.length > 0 ? (
                          <>
                            {pokeTypes.map((t) => (
                              <PokemonTypeBadge
                                key={`self-${t}`}
                                type={t}
                                size="xs"
                              />
                            ))}
                          </>
                        ) : undefined,
                      summary: expertMode ? '' : poke.tip,
                      extraLabel: poke.moves
                        ? 'Golpes de destaque'
                        : undefined,
                      extraValue: poke.moves,
                      detailContent: pokeDef ? (
                        <div className="space-y-1.5 text-[11px]">
                          {pokeDef.quadWeak.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="w-20 shrink-0 font-mono font-bold text-red-700">
                                4× Fraco
                              </span>
                              {pokeDef.quadWeak.map((t) => (
                                <PokemonTypeBadge
                                  key={`qw-${t}`}
                                  type={t}
                                  size="xs"
                                />
                              ))}
                            </div>
                          )}

                          {pokeDef.weak.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="w-20 shrink-0 font-mono font-semibold text-orange-800">
                                2× Fraco
                              </span>
                              {pokeDef.weak.map((t) => (
                                <PokemonTypeBadge
                                  key={`w-${t}`}
                                  type={t}
                                  size="xs"
                                />
                              ))}
                            </div>
                          )}

                          {pokeDef.resist.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="w-20 shrink-0 font-mono font-semibold text-emerald-700">
                                ½× Resiste
                              </span>
                              {pokeDef.resist.map((t) => (
                                <PokemonTypeBadge
                                  key={`r-${t}`}
                                  type={t}
                                  size="xs"
                                />
                              ))}
                            </div>
                          )}

                          {pokeDef.quadResist.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="w-20 shrink-0 font-mono font-semibold text-emerald-800">
                                ¼× Resiste
                              </span>
                              {pokeDef.quadResist.map((t) => (
                                <PokemonTypeBadge
                                  key={`qr-${t}`}
                                  type={t}
                                  size="xs"
                                />
                              ))}
                            </div>
                          )}

                          {pokeDef.immune.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="w-20 shrink-0 font-mono font-semibold text-slate-600">
                                0× Imune
                              </span>
                              {pokeDef.immune.map((t) => (
                                <PokemonTypeBadge
                                  key={`im-${t}`}
                                  type={t}
                                  size="xs"
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      ) : undefined,
                    };
                  })}
                  showPokemonSprites={showPokemonSprites}
                  spriteStyle={spriteStyle}
                  variant="chips"
                  chipTone="red"
                  hintText={
                    expertMode
                      ? 'Toque em um Pokémon para ver sprite, golpes e fraquezas'
                      : 'Toque em um Pokémon para ver sprite, golpes, dica e fraquezas'
                  }
                />
              </div>
            )}

            <p
              className={`${
                gymStrategy.teamPokemon?.length ? 'mt-3' : ''
              } text-sm leading-relaxed text-slate-600`}
            >
              {adaptBeginnerTextForGame(gymStrategy.tactic, activeGameId)}
            </p>
            {!expertMode && (
              <p className="mt-3 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                <span className="font-semibold text-slate-900">
                  Recomendados contra este líder:{' '}
                </span>
                {gymStrategy.beginnerCounters
                  .map((c) => adaptBeginnerTextForGame(c, activeGameId))
                  .join(' · ')}
              </p>
            )}
          </div>

          {!hasSpecificBadges && (
            <div className="relative min-h-[150px] md:col-span-4 border-t md:border-t-0 md:border-l border-slate-200 bg-slate-900">
              <Image
                src={badgesImg}
                alt="Estojo com as oito insígnias da Liga de Kanto"
                fill
                loading="lazy"
                referrerPolicy="no-referrer"
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
