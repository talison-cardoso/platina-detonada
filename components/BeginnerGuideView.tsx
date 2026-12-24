'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeftRight,
  ArrowRight,
  ChevronDown,
  Disc,
  NotebookPen,
  Trophy,
} from 'lucide-react';
import TeamArchetypesSection from '@/components/TeamArchetypesSection';
import TeamBuilderSection from '@/components/TeamBuilderSection';
import TeamGuideExtras from '@/components/TeamGuideExtras';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import {
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGoldSilverGame,
  isHgssGame,
  isPlatinumGame,
  isRbyGame,
  isRubySapphireGame,
} from '@/data/games';
import { getBeginnerTypeTipsForGame } from '@/data/game-registry';
import { AppThemeTokens } from '@/lib/themes';
import { SpriteStyle, StarterId } from '@/lib/types';

type TeamTab = 'time' | 'arquetipos' | 'guia';

interface BeginnerGuideViewProps {
  activeGameId: string;
  activeChapterId: string;
  tabParam?: string | null;
  gymParam?: string | null;
  starter: StarterId;
  completedStepIds: string[];
  caughtPokemonIds: number[];
  evolvedPokemonIds?: number[];
  teamPokemonIds: number[];
  onSetTeamSlot: (slotIndex: number, pokemonId: number | null) => void;
  onSetTeamIds: (teamIds: number[]) => void;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode?: boolean;
  expertMode?: boolean;
  notes: string;
  onChangeNotes: (notes: string) => void;
}

function parseTeamTabParam(raw?: string | null): TeamTab | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (
    normalized === 'time' ||
    normalized === 'equipe' ||
    normalized === 'construtor' ||
    normalized === 'team'
  ) {
    return 'time';
  }
  if (
    normalized === 'arquetipos' ||
    normalized === 'arquetipo' ||
    normalized === 'times' ||
    normalized === 'presets'
  ) {
    return 'arquetipos';
  }
  if (
    normalized === 'guia' ||
    normalized === 'notas' ||
    normalized === 'dicas' ||
    normalized === 'cobertura' ||
    normalized === 'hms'
  ) {
    return 'guia';
  }
  return null;
}

function getGameShortName(gameId: string): string {
  switch (gameId) {
    case 'red':
      return 'Red';
    case 'blue':
      return 'Blue';
    case 'yellow':
      return 'Yellow';
    case 'gold':
      return 'Gold';
    case 'silver':
      return 'Silver';
    case 'crystal':
      return 'Crystal';
    case 'heartgold':
      return 'HeartGold';
    case 'soulsilver':
      return 'SoulSilver';
    case 'ruby':
      return 'Ruby';
    case 'sapphire':
      return 'Sapphire';
    case 'emerald':
      return 'Emerald';
    case 'diamond':
      return 'Diamond';
    case 'pearl':
      return 'Pearl';
    case 'platinum':
      return 'Platinum';
    case 'black':
      return 'Black';
    case 'white':
      return 'White';
    case 'black2':
      return 'Black 2';
    case 'white2':
      return 'White 2';
    case 'x':
      return 'X';
    case 'y':
      return 'Y';
    case 'omegaruby':
      return 'Omega Ruby';
    case 'alphasapphire':
      return 'Alpha Sapphire';
    case 'sun':
      return 'Sun';
    case 'moon':
      return 'Moon';
    case 'ultrasun':
      return 'Ultra Sun';
    case 'ultramoon':
      return 'Ultra Moon';
    case 'letsgopikachu':
      return "Let's Go, Pikachu!";
    case 'letsgoeevee':
      return "Let's Go, Eevee!";
    case 'sword':
      return 'Sword';
    case 'shield':
      return 'Shield';
    case 'brilliantdiamond':
      return 'Brilliant Diamond';
    case 'shiningpearl':
      return 'Shining Pearl';
    case 'legendsarceus':
      return 'Legends: Arceus';
    case 'scarlet':
      return 'Scarlet';
    case 'violet':
      return 'Violet';
    case 'legendsza':
      return 'Legends: Z-A';
    case 'leafgreen':
      return 'LeafGreen';
    default:
      return 'FireRed';
  }
}

function getInfoCardIcon(
  topic: string,
  isVibrant: boolean,
  tokens: AppThemeTokens
) {
  const lower = topic.toLowerCase();
  if (lower.includes('retroachievements') || lower.includes('hardcore')) {
    if (isVibrant) {
      return (
        <span className={tokens.badges.iconWrapAmber}>
          <Trophy className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    }
    return <Trophy className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />;
  }
  if (lower.includes('exclusivos') || lower.includes('trocas')) {
    if (isVibrant) {
      return (
        <span className={tokens.badges.iconWrapBlue}>
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    }
    return (
      <ArrowLeftRight
        className="h-4 w-4 text-indigo-600 shrink-0"
        aria-hidden="true"
      />
    );
  }
  if (isVibrant) {
    return (
      <span className={tokens.badges.iconWrapPrimary}>
        <Disc className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }
  return <Disc className="h-4 w-4 text-red-600 shrink-0" aria-hidden="true" />;
}

export default function BeginnerGuideView({
  activeGameId,
  activeChapterId,
  tabParam = null,
  gymParam = null,
  starter,
  completedStepIds,
  caughtPokemonIds,
  evolvedPokemonIds = [],
  teamPokemonIds,
  onSetTeamSlot,
  onSetTeamIds,
  showPokemonSprites,
  spriteStyle,
  compactMode = false,
  expertMode = false,
  notes,
  onChangeNotes,
}: BeginnerGuideViewProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const activeTab: TeamTab = parseTeamTabParam(tabParam) ?? 'time';

  const isGs = isGoldSilverGame(activeGameId);
  const isCrystal = isCrystalGame(activeGameId);
  const isHgss = isHgssGame(activeGameId);
  const isEmerald = isEmeraldGame(activeGameId);
  const isRs = isRubySapphireGame(activeGameId);
  const isRby = isRbyGame(activeGameId);
  const isDp = isDiamondPearlGame(activeGameId);
  const isPlatinum = isPlatinumGame(activeGameId);
  const isBw = isBlackWhiteGame(activeGameId);
  const isBw2 = isBlackWhite2Game(activeGameId);

  const gameShortName = getGameShortName(activeGameId);
  const typeTips = getBeginnerTypeTipsForGame(activeGameId);

  const { isOpen, toggle, setAll } = useCollapsibleSections(
    !compactMode,
    `pokeplatina:ui-collapse:guide:${activeGameId}`
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (parseTeamTabParam(tabParam)) return;
    const url = new URL(window.location.href);
    if (!url.searchParams.get('aba')) {
      url.searchParams.set('aba', 'time');
      window.history.replaceState(
        null,
        '',
        `${url.pathname}${url.search}${url.hash}`
      );
    }
  }, [tabParam]);

  const handleSelectTab = (nextTab: TeamTab, gymChapterId?: string | null) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('aba', nextTab);
    if (gymChapterId) {
      url.searchParams.set('ginasio', gymChapterId);
    } else if (nextTab !== 'time') {
      url.searchParams.delete('ginasio');
    }
    const nextHref = `${url.pathname}${url.search}${url.hash}`;
    const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextHref !== currentHref) {
      window.history.pushState(null, '', nextHref);
    }
  };

  const handleSelectGym = (chapterId: string) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (url.searchParams.get('ginasio')) {
      url.searchParams.set('ginasio', chapterId);
      window.history.replaceState(
        null,
        '',
        `${url.pathname}${url.search}${url.hash}`
      );
    }
  };

  const headerTitle =
    activeTab === 'arquetipos'
      ? `Arquétipos · ${gameShortName}`
      : activeTab === 'guia'
      ? `Guia & Notas · ${gameShortName}`
      : `Meu Time · ${gameShortName}`;

  const headerSubtitle =
    activeTab === 'arquetipos'
      ? 'Compare 3 estilos de equipe por inicial — equilibrado, alta pressão ou 100% solo — e carregue no seu save com um clique.'
      : activeTab === 'guia'
      ? 'Acompanhe o panorama contra todos os ginásios, cobertura de HMs, dicas da geração e anotações do save.'
      : 'Monte seu time de 6 slots, receba sugestões para as vagas livres e analise o confronto contra cada líder.';

  const tabs: { id: TeamTab; label: string }[] = [
    { id: 'time', label: 'Meu Time' },
    { id: 'arquetipos', label: 'Arquétipos' },
    { id: 'guia', label: 'Guia & Notas' },
  ];

  const activeTabSectionIds =
    activeTab === 'time'
      ? ['team-slots', 'team-assistant', 'team-gym-matchup', 'team-type-calc']
      : activeTab === 'arquetipos'
      ? ['archetype-equilibrado', 'archetype-ofensivo', 'archetype-solo']
      : [
          'guide-gym-matrix',
          'guide-hm-coverage',
          ...(expertMode ? [] : typeTips.map((t) => `tip-${t.topic}`)),
          'campaign-notes',
        ];

  return (
    <div
      className={`mx-auto max-w-[1360px] px-4 sm:px-6 ${
        compactMode ? 'py-4 space-y-3.5' : 'py-5 lg:py-7 space-y-5'
      }`}
    >
      {/* Unified Header & URL Sub-tab Control */}
      <div
        className={`${tokens.surfaces.card} space-y-3.5 ${
          compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
        }`}
      >
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <h1 className={tokens.typography.pageTitle}>{headerTitle}</h1>
            <p className={tokens.typography.pageSubtitle}>{headerSubtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label="Alternar entre Meu Time, Arquétipos e Guia & Notas"
            className={
              isVibrant
                ? 'grid grid-cols-3 sm:inline-flex items-center gap-1 w-full sm:w-auto rounded-full border-2 border-slate-900 bg-slate-100 p-1 self-start'
                : 'grid grid-cols-3 sm:inline-flex items-center gap-1 w-full sm:w-auto rounded-full border border-slate-200/90 bg-slate-50/90 p-1 self-start'
            }
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectTab(tab.id)}
                  className={
                    isVibrant
                      ? `rounded-full border border-transparent px-2.5 py-1.5 sm:px-4 text-xs font-bold text-center transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? tokens.controls.segmentedActive
                            : tokens.controls.segmentedInactive
                        }`
                      : `rounded-full border px-2.5 py-1.5 sm:px-4 text-xs font-semibold text-center transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                            : 'border-transparent text-slate-600 hover:text-slate-900'
                        }`
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs">
          <p className="text-slate-500 font-mono tabular-nums">
            {teamPokemonIds.length}/6 slots preenchidos
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 text-slate-600">
              <button
                type="button"
                onClick={() => setAll(activeTabSectionIds, true)}
                className="font-medium hover:text-slate-900 transition-colors"
              >
                Expandir tudo
              </button>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <button
                type="button"
                onClick={() => setAll(activeTabSectionIds, false)}
                className="font-medium hover:text-slate-900 transition-colors"
              >
                Minimizar tudo
              </button>
            </div>

            <Link
              href="/rotas?aba=comparativo"
              className={
                isVibrant
                  ? `inline-flex items-center gap-1.5 ${tokens.controls.buttonSecondary}`
                  : 'inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0'
              }
            >
              <span>
                {isCrystal
                  ? 'Comparar Crystal × G/S'
                  : isGs
                  ? 'Comparar Gold × Silver'
                  : isHgss
                  ? 'Comparar HeartGold × SoulSilver'
                  : isRs
                  ? 'Comparar Ruby × Sapphire'
                  : isEmerald
                  ? 'Comparar Emerald × R/S'
                  : isDp
                  ? 'Comparar Diamond × Pearl'
                  : isPlatinum
                  ? 'Comparar Platinum × D/P'
                  : isBw
                  ? 'Comparar Black × White'
                  : isBw2
                  ? 'Comparar Black 2 × White 2'
                  : isRby
                  ? 'Comparar Red × Blue × Yellow'
                  : 'Comparar FireRed × LeafGreen'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Sub-tab 1: Meu Time + Smart Slot Assistant */}
      {activeTab === 'time' && (
        <TeamBuilderSection
          activeGameId={activeGameId}
          activeChapterId={activeChapterId}
          focusedGymChapterId={gymParam}
          onSelectGym={handleSelectGym}
          starter={starter}
          completedStepIds={completedStepIds}
          caughtPokemonIds={caughtPokemonIds}
          evolvedPokemonIds={evolvedPokemonIds}
          teamPokemonIds={teamPokemonIds}
          onSetTeamSlot={onSetTeamSlot}
          onSetTeamIds={onSetTeamIds}
          showPokemonSprites={showPokemonSprites}
          spriteStyle={spriteStyle}
          compactMode={compactMode}
        />
      )}

      {/* Sub-tab 2: 3 Archetypes per Starter */}
      {activeTab === 'arquetipos' && (
        <TeamArchetypesSection
          activeGameId={activeGameId}
          starter={starter}
          completedStepIds={completedStepIds}
          teamPokemonIds={teamPokemonIds}
          onLoadArchetype={onSetTeamIds}
          onGoToMyTeam={() => handleSelectTab('time')}
          showPokemonSprites={showPokemonSprites}
          spriteStyle={spriteStyle}
          compactMode={compactMode}
        />
      )}

      {/* Sub-tab 3: Global Gym Matrix, HM Utility, Version Tips & Campaign Notes */}
      {activeTab === 'guia' && (
        <div className={compactMode ? 'space-y-3.5' : 'space-y-5'}>
          <TeamGuideExtras
            activeGameId={activeGameId}
            teamPokemonIds={teamPokemonIds}
            completedStepIds={completedStepIds}
            onInspectGym={(chapterId) => handleSelectTab('time', chapterId)}
            compactMode={compactMode}
          />

          {!expertMode && (
            <div
              className={`grid grid-cols-1 lg:grid-cols-3 items-stretch ${
                compactMode ? 'gap-3.5' : 'gap-5'
              }`}
            >
              {typeTips.map((card) => {
                const sectionId = `tip-${card.topic}`;
                const open = isOpen(sectionId);
                return (
                  <div
                    key={card.topic}
                    className={`${tokens.surfaces.card} overflow-hidden flex flex-col`}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(sectionId)}
                      aria-expanded={open}
                      className={`w-full text-left flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors ${
                        compactMode ? 'p-4' : 'p-5 pb-3.5'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {isVibrant && getInfoCardIcon(card.topic, true, tokens)}
                        <div className="min-w-0">
                          <h2 className={tokens.typography.sectionTitle}>
                            {card.topic}
                          </h2>
                          {!open && (
                            <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                              {card.summary}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {!isVibrant && getInfoCardIcon(card.topic, false, tokens)}
                        <ChevronDown
                          className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                            open ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    {open && (
                      <div
                        className={`flex-1 ${
                          compactMode ? 'px-4 pb-4' : 'px-5 pb-5'
                        }`}
                      >
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {card.summary}
                        </p>
                        <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-600 list-disc pl-4 marker:text-slate-300">
                          {card.bullets.map((bullet, i) => (
                            <li key={i} className="leading-relaxed">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Personal Playthrough Notes */}
          <div className={`${tokens.surfaces.card} overflow-hidden`}>
            <button
              type="button"
              onClick={() => toggle('campaign-notes')}
              aria-expanded={isOpen('campaign-notes')}
              className={`w-full text-left flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors ${
                compactMode ? 'p-4' : 'px-5 py-4 sm:px-6'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className={tokens.badges.iconWrapPrimary}>
                  <NotebookPen className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className={`block ${tokens.typography.sectionTitle}`}>
                    Anotações da Campanha
                  </span>
                  {!isOpen('campaign-notes') && (
                    <p className="mt-0.5 text-xs text-slate-500 truncate">
                      {notes.trim()
                        ? notes.trim()
                        : 'Clique para escrever ou consultar suas anotações salvas no navegador.'}
                    </p>
                  )}
                </div>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                  isOpen('campaign-notes') ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen('campaign-notes') && (
              <div className={compactMode ? 'px-4 pb-4' : 'px-5 pb-5 sm:px-6'}>
                <label
                  htmlFor="campaign-notes"
                  className="block text-xs text-slate-500"
                >
                  Registre seu próximo alvo, trocas internas, fósseis escolhidos
                  ou observações importantes para {gameShortName}.
                </label>
                <textarea
                  id="campaign-notes"
                  rows={compactMode ? 3 : 4}
                  value={notes}
                  onChange={(e) => onChangeNotes(e.target.value)}
                  placeholder={`Ex: Time principal definido para ${gameShortName}. Falta capturar reforços antes do próximo ginásio...`}
                  className={
                    isVibrant
                      ? 'mt-2.5 w-full rounded-xl border-2 border-slate-900/80 bg-slate-50/70 p-3.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-colors'
                      : 'mt-2.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:bg-white focus:ring-2 focus:ring-red-600/10 focus:outline-none transition-colors'
                  }
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
