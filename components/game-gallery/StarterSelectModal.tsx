'use client';

import type { RefObject } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronDown,
  Info,
  Loader2,
  Sparkles,
  X,
} from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import {
  isBdspGame,
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGoldSilverGame,
  isHgssGame,
  isLegendsArceusGame,
  isLegendsZaGame,
  isLetsGoGame,
  isOrasGame,
  isPlatinumGame,
  isRedBlueGame,
  isRubySapphireGame,
  isScarletVioletGame,
  isSunMoonGame,
  isSwordShieldGame,
  isUltraSunMoonGame,
  isXyGame,
  isYellowGame,
} from '@/data/games';
import type {
  GameSaveState,
  PokemonGameModule,
  SpriteStyle,
  StarterId,
} from '@/lib/types';
import type { useAppTheme } from '@/hooks/useAppTheme';
import type { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import { COVER_MAP, getPendingCoverMeta } from './covers';
import type { StarterOption } from './types';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];
type CollapsibleState = ReturnType<typeof useCollapsibleSections>;

interface StarterSelectModalProps {
  configuringGame: PokemonGameModule | null;
  starterPanelRef: RefObject<HTMLDivElement | null>;
  activeStarterOptions: StarterOption[];
  selectedStarter: StarterId;
  onSelectStarter: (starter: StarterId) => void;
  hoveredBeastStarter: StarterId | null;
  onHoverBeastStarter: (starter: StarterId | null) => void;
  pinnedBeastStarter: StarterId | null;
  onSetPinnedBeastStarter: (
    value: StarterId | null | ((prev: StarterId | null) => StarterId | null)
  ) => void;
  savesByGameId: Record<string, GameSaveState>;
  isNavigating: boolean;
  navigatingAction: 'start' | 'continue' | null;
  onClose: () => void;
  onStartSave: (gameId: string, starter: StarterId) => void;
  isOpen: CollapsibleState['isOpen'];
  toggle: CollapsibleState['toggle'];
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  expertMode: boolean;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function StarterSelectModal({
  configuringGame,
  starterPanelRef,
  activeStarterOptions,
  selectedStarter,
  onSelectStarter,
  hoveredBeastStarter,
  onHoverBeastStarter,
  pinnedBeastStarter,
  onSetPinnedBeastStarter,
  savesByGameId,
  isNavigating,
  navigatingAction,
  onClose,
  onStartSave,
  isOpen,
  toggle,
  showPokemonSprites,
  spriteStyle,
  expertMode,
  isVibrant,
  tokens,
}: StarterSelectModalProps) {
  if (!configuringGame) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="starter-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-[2px] p-3 sm:p-5 overflow-y-auto"
    >
      <div
        ref={starterPanelRef}
        onClick={(e) => e.stopPropagation()}
        className={`relative my-auto w-full max-w-3xl p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto ${
          isVibrant
            ? 'rounded-2xl border-2 border-slate-900 bg-white shadow-[0_6px_0_0_#0F172A]'
            : 'rounded-2xl border border-slate-200/90 bg-white shadow-2xl'
        }`}
      >
        <div
          className={`flex items-start justify-between gap-4 pb-4 ${
            isVibrant
              ? 'border-b-2 border-slate-900/10'
              : 'border-b border-slate-100'
          }`}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-950 ${
                isVibrant
                  ? 'border-2 border-slate-900'
                  : 'border border-slate-200/90'
              }`}
            >
              {COVER_MAP[configuringGame.id] ? (
                <Image
                  src={COVER_MAP[configuringGame.id]}
                  alt={`Capa de ${configuringGame.title}`}
                  fill
                  referrerPolicy="no-referrer"
                  sizes="56px"
                  className="object-contain"
                />
              ) : (
                (() => {
                  const fallback = getPendingCoverMeta(
                    configuringGame.id,
                    configuringGame.platform
                  );
                  return (
                    <div
                      className={`flex h-full w-full items-center justify-center ${fallback.gradient}`}
                    >
                      <PokemonSprite
                        pokemonId={fallback.pokemonId}
                        name={configuringGame.title}
                        enabled={showPokemonSprites}
                        styleMode={spriteStyle}
                        size="sm"
                      />
                    </div>
                  );
                })()
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-red-700 font-mono">
                Novo Save · {configuringGame.title}
                {configuringGame.retroAchievementsId > 0
                  ? ` (RA #${configuringGame.retroAchievementsId})`
                  : ''}
              </p>
              <h2
                id="starter-modal-title"
                className="mt-0.5 font-display text-lg sm:text-xl font-bold text-slate-900"
              >
                Escolha o Pokémon inicial deste save
              </h2>
            </div>
          </div>
          <button
            type="button"
            aria-label="Fechar seleção de inicial"
            onClick={onClose}
            className={
              isVibrant
                ? 'rounded-full border-2 border-slate-900 bg-white p-1.5 text-slate-800 hover:bg-slate-100 transition-colors shrink-0'
                : 'rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors shrink-0'
            }
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {!expertMode && (
          <div
            className={`rounded-xl overflow-hidden ${
              isVibrant
                ? 'border-2 border-blue-700/35 bg-blue-50/65'
                : 'border border-blue-200/70 bg-blue-50/50'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle('starter-info')}
              aria-expanded={isOpen('starter-info')}
              className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs font-semibold text-slate-800 hover:bg-blue-50/80 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Info
                  className="h-4 w-4 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <span>Como o inicial afeta este jogo</span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                  isOpen('starter-info') ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen('starter-info') && (
              <p className="px-3.5 pb-3.5 pl-9 text-xs text-slate-700 leading-relaxed">
                {isCrystalGame(configuringGame.id)
                  ? 'Em Crystal você também pode jogar como Kris! O inicial define o time do Rival. Destaques exclusivos: Odd Egg (14% Shiny), encontro fixo com Suicune na Tin Tower, Dratini com ExtremeSpeed, Move Tutor e Battle Tower!'
                  : isGoldSilverGame(configuringGame.id)
                  ? configuringGame.id === 'silver'
                    ? 'O inicial escolhido define a equipe do Rival em Johto e Kanto. Em Silver você encontra Lugia primeiro (Whirl Islands Nv. 40), além de Ledyba, Vulpix, Meowth, Skarmory e Delibird!'
                    : 'O inicial escolhido define a equipe do Rival em Johto e Kanto. Em Gold você encontra Ho-Oh primeiro (Tin Tower Nv. 40), além de Spinarak, Growlithe, Mankey, Gligar e Mantine!'
                  : isHgssGame(configuringGame.id)
                  ? 'O inicial escolhido define a equipe do Rival em Johto e Kanto e o ritmo nos primeiros ginásios.'
                  : isRubySapphireGame(configuringGame.id)
                  ? configuringGame.id === 'sapphire'
                    ? 'O inicial escolhido define a equipe de May/Brendan e ajuda nos ginásios (Wallace é o 8º Líder, Steven é o Campeão e Kyogre/Latias são exclusivos de Sapphire).'
                    : 'O inicial escolhido define a equipe de May/Brendan e ajuda nos ginásios (Wallace é o 8º Líder, Steven é o Campeão e Groudon/Latios são exclusivos de Ruby).'
                  : isEmeraldGame(configuringGame.id)
                  ? 'O inicial escolhido define a equipe de May/Brendan ao longo de Hoenn e facilita certos ginásios (Groudon, Kyogre e Rayquaza ficam disponíveis no mesmo save!).'
                  : isDiamondPearlGame(configuringGame.id)
                  ? configuringGame.id === 'pearl'
                    ? 'O inicial escolhido define a equipe de Barry em Sinnoh. Em Pearl você enfrenta Maylene (3ª) → Wake (4ª) → Fantina (5ª), tem Armor Fossil (Shieldon), Misdreavus, Glameow e Palkia Nv. 47 no Spear Pillar!'
                    : 'O inicial escolhido define a equipe de Barry em Sinnoh. Em Diamond você enfrenta Maylene (3ª) → Wake (4ª) → Fantina (5ª), tem Skull Fossil (Cranidos), Murkrow, Stunky e Dialga Nv. 47 no Spear Pillar!'
                  : isPlatinumGame(configuringGame.id)
                  ? 'O inicial escolhido define a equipe de Barry em Sinnoh. Pokémon Platinum expande a Pokédex para 210 espécies, traz o Distortion World (Giratina), Battle Frontier e Dialga/Palkia no mesmo save!'
                  : isBlackWhiteGame(configuringGame.id)
                  ? configuringGame.id === 'white'
                    ? 'O inicial define qual dos irmãos de Striaton você enfrenta e os times de Cheren e Bianca. Em White você captura Zekrom (Nv. 50), enfrenta Iris em Opelucid tradicional e explora a White Forest!'
                    : 'O inicial define qual dos irmãos de Striaton você enfrenta e os times de Cheren e Bianca. Em Black você captura Reshiram (Nv. 50), enfrenta Drayden em Opelucid futurista e explora Black City!'
                  : isBlackWhite2Game(configuringGame.id)
                  ? configuringGame.id === 'white2'
                    ? 'Hugh escolhe o inicial com vantagem sobre o seu. Em White 2 você enfrenta Iris como Campeã, libera Easy Mode e Iceberg Key (Regice), captura Reshiram e White Kyurem e ganha um Dratini Shiny na White Treehollow!'
                    : 'Hugh escolhe o inicial com vantagem sobre o seu. Em Black 2 você enfrenta Iris como Campeã, libera Challenge Mode e Iron Key (Registeel), captura Zekrom e Black Kyurem e ganha um Gible Shiny na Black Tower!'
                  : isXyGame(configuringGame.id)
                  ? configuringGame.id === 'y'
                    ? 'Em Kalos o inicial define qual pássaro lendário errante de Kanto aparece no pós-game (Chespin → Articuno, Fennekin → Zapdos, Froakie → Moltres). Em Pokémon Y você captura Yveltal e acompanha seu progresso em Objetivos & Marcos.'
                    : 'Em Kalos o inicial define qual pássaro lendário errante de Kanto aparece no pós-game (Chespin → Articuno, Fennekin → Zapdos, Froakie → Moltres). Em Pokémon X você captura Xerneas e acompanha seu progresso em Objetivos & Marcos.'
                  : isOrasGame(configuringGame.id)
                  ? configuringGame.id === 'alphasapphire'
                    ? 'Todos os três iniciais de Hoenn recebem Mega Evolução! Em Alpha Sapphire você enfrenta a Team Aqua, captura Primal Kyogre e Latias, vive o Delta Episode e acompanha seu progresso em Objetivos & Marcos.'
                    : 'Todos os três iniciais de Hoenn recebem Mega Evolução! Em Omega Ruby você enfrenta a Team Magma, captura Primal Groudon e Latios, vive o Delta Episode e acompanha seu progresso em Objetivos & Marcos.'
                  : isSunMoonGame(configuringGame.id)
                  ? configuringGame.id === 'moon'
                    ? 'Em Pokémon Moon o relógio do jogo é invertido em 12 horas em relação ao console! Capture Lunala, enfrente as provas das 4 ilhas e acompanha seu progresso em Objetivos & Marcos.'
                    : 'Em Pokémon Sun você explora as 4 ilhas de Alola no horário normal, captura Solgaleo, enfrenta as provas e Kahunas e acompanha seu progresso em Objetivos & Marcos.'
                  : isUltraSunMoonGame(configuringGame.id)
                  ? configuringGame.id === 'ultramoon'
                    ? 'Em Pokémon Ultra Moon o relógio é invertido em 12 horas! Enfrente Dawn Wings/Ultra Necrozma, o episódio Team Rainbow Rocket e acompanhe os 23 marcos em Objetivos & Marcos.'
                    : 'Em Pokémon Ultra Sun você vive a Alola expandida com Dusk Mane/Ultra Necrozma, o episódio Team Rainbow Rocket, Ultra Wormholes e 23 marcos em Objetivos & Marcos.'
                  : isLetsGoGame(configuringGame.id)
                  ? configuringGame.id === 'letsgoeevee'
                    ? 'Em Let’s Go, Eevee! você começa sempre com o Eevee parceiro (com golpes exclusivos e sem evoluir), captura exclusivos como Bellsprout, Vulpix e Meowth e acompanha os 17 marcos e 153 espécies da Pokédex (incluindo Meltan e Melmetal).'
                    : 'Em Let’s Go, Pikachu! você começa sempre com o Pikachu parceiro (com golpes exclusivos e sem evoluir), captura exclusivos como Oddish, Sandshrew e Growlithe e acompanha os 17 marcos e 153 espécies da Pokédex (incluindo Meltan e Melmetal).'
                  : isSwordShieldGame(configuringGame.id)
                  ? configuringGame.id === 'shield'
                    ? 'Em Pokémon Shield você enfrenta Allister (4º) e Melony (6º), captura Zamazenta, Ponyta de Galar, Appletun, Eiscue, Regieleki/Spectrier (Crown Tundra) e acompanha a Pokédex de 400 espécies e os 20 marcos em Objetivos & Marcos.'
                    : 'Em Pokémon Sword você enfrenta Bea (4ª) e Gordie (6º), captura Zacian, Sirfetch’d, Flapple, Stonjourner, Regidrago/Glastrier (Crown Tundra) e acompanha a Pokédex de 400 espécies e os 20 marcos em Objetivos & Marcos.'
                  : isBdspGame(configuringGame.id)
                  ? configuringGame.id === 'shiningpearl'
                    ? 'Em Shining Pearl você enfrenta a Team Galactic, captura Palkia, Shieldon, Misdreavus, Glameow e as aves/Lugia no Ramanas Park, além de completar a Sinnoh Dex (151) e a Nacional (493) em Objetivos & Marcos.'
                    : 'Em Brilliant Diamond você enfrenta a Team Galactic, captura Dialga, Cranidos, Murkrow, Stunky e os cães lendários/Ho-Oh no Ramanas Park, além de completar a Sinnoh Dex (151) e a Nacional (493) em Objetivos & Marcos.'
                  : isLegendsArceusGame(configuringGame.id)
                  ? 'Em Pokémon Legends: Arceus você explora as áreas abertas de Hisui, apazigua os Nobres em missões principais e pedidos do Galaxy Team, completa a Pokédex de 242 espécies com Pesquisa Nv. 10/Perfeita e encontra Arceus.'
                  : isScarletVioletGame(configuringGame.id)
                  ? configuringGame.id === 'violet'
                    ? 'Em Pokémon Violet você monta em Miraidon pelas 3 rotas abertas de Paldea, captura Ceruledge, Eiscue e os Paradox do Futuro, explora Área Zero + DLCs (The Teal Mask & The Indigo Disk) e acompanha 19 marcos + Pokédex de 400 espécies.'
                    : 'Em Pokémon Scarlet você monta em Koraidon pelas 3 rotas abertas de Paldea, captura Armarouge, Stonjourner e os Paradox do Passado, explora Área Zero + DLCs (The Teal Mask & The Indigo Disk) e acompanha 19 marcos + Pokédex de 400 espécies.'
                  : isLegendsZaGame(configuringGame.id)
                  ? 'Em Pokémon Legends: Z-A você explora os setores e Wild Zones de Lumiose City com Chikorita, Tepig ou Totodile, sobe do Rank Z ao Rank A no Z-A Royale, enfrenta Rogue Mega Evoluções, coleta 100 Colorful Screws, completa a Pokédex de 232 registros e avança para a DLC Mega Dimension.'
                  : isYellowGame(configuringGame.id)
                  ? 'Em Pokémon Yellow você começa sempre com Pikachu (que segue você fora da Pokébola e recusa Thunderstone), mas pode pegar Bulbasaur, Charmander e Squirtle ao longo de Kanto!'
                  : isRedBlueGame(configuringGame.id)
                  ? 'O inicial escolhido define a equipe do Rival em Kanto (em Red & Blue não existem Ilhas Sevii, Abilities, Held Items nem tipos Dark/Steel).'
                  : 'O inicial escolhido define os confrontos contra o Rival e qual Cão Lendário aparece no pós-game.'}
                {Object.keys(savesByGameId).length > 0
                  ? ' Cada jogo tem save independente: seus saves anteriores continuarão salvos separadamente. Você pode reiniciar este save a qualquer momento em Ajustes.'
                  : ' Cada jogo possui seu próprio save independente, e você pode reiniciá-lo a qualquer momento em Ajustes.'}
              </p>
            )}
          </div>
        )}

        <div
          role="radiogroup"
          aria-label="Pokémon inicial"
          className={`grid grid-cols-1 gap-3 ${
            activeStarterOptions.length === 1
              ? 'sm:grid-cols-1 max-w-md mx-auto'
              : 'sm:grid-cols-3'
          }`}
        >
          {activeStarterOptions.map((opt) => {
            const isSelected = selectedStarter === opt.id;
            const isPreviewOpen =
              hoveredBeastStarter === opt.id ||
              pinnedBeastStarter === opt.id;

            return (
              <div
                key={opt.id}
                role="radio"
                aria-checked={isSelected}
                tabIndex={0}
                onClick={() => {
                  onSelectStarter(opt.id);
                  if (pinnedBeastStarter && pinnedBeastStarter !== opt.id) {
                    onSetPinnedBeastStarter(null);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectStarter(opt.id);
                  }
                }}
                className={`relative cursor-pointer rounded-xl p-4 text-left transition-all select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  isVibrant
                    ? isSelected
                      ? 'border-2 border-red-700 bg-red-50/55 shadow-[0_3px_0_0_#991B1B]'
                      : 'border-2 border-slate-900 bg-white shadow-[0_3px_0_0_#0F172A] hover:bg-slate-50/80'
                    : isSelected
                    ? 'border border-red-400 bg-red-50/40 ring-1 ring-red-200/70'
                    : 'border border-slate-200/90 bg-white hover:bg-slate-50/70'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <PokemonSprite
                    pokemonId={opt.pokemonId}
                    name={opt.name}
                    enabled={showPokemonSprites}
                    styleMode={spriteStyle}
                    size="lg"
                    frameClassName={
                      isVibrant
                        ? `${opt.spriteFrameClass} border-2`
                        : opt.spriteFrameClass
                    }
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-1.5">
                      <span className="font-display text-base sm:text-lg font-bold text-slate-900">
                        {opt.name}
                      </span>
                      <span className="font-mono tabular-nums text-[11px] font-medium text-slate-400">
                        #{String(opt.pokemonId).padStart(3, '0')}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {opt.type}
                    </span>
                  </div>
                </div>

                <div className="mt-3 text-xs leading-relaxed text-slate-600">
                  {!expertMode && <>{opt.hintLead} </>}
                  {opt.previewPrefix}
                  <button
                    type="button"
                    aria-expanded={isPreviewOpen}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSetPinnedBeastStarter((prev) =>
                        prev === opt.id ? null : opt.id
                      );
                    }}
                    onMouseEnter={() => onHoverBeastStarter(opt.id)}
                    onMouseLeave={() => onHoverBeastStarter(null)}
                    onFocus={() => onHoverBeastStarter(opt.id)}
                    onBlur={() => onHoverBeastStarter(null)}
                    className={
                      isVibrant
                        ? 'inline-flex items-center gap-1 rounded-md border-2 border-red-700/75 bg-red-50 px-1.5 py-0.5 text-[11px] font-bold text-red-800 hover:bg-red-100 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
                        : 'inline-flex items-center gap-1 rounded-md border border-red-200/80 bg-red-50/70 px-1.5 py-0.5 text-[11px] font-semibold text-red-700 hover:bg-red-100/80 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
                    }
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{opt.preview.name}</span>
                  </button>
                  {opt.previewSuffix}
                </div>

                {isPreviewOpen && (
                  <div
                    role="dialog"
                    aria-label={`Preview de ${opt.preview.name}`}
                    onClick={(e) => e.stopPropagation()}
                    className={
                      isVibrant
                        ? 'mt-3 rounded-xl border-2 border-slate-900 bg-white p-3 shadow-[0_4px_0_0_#0F172A] sm:absolute sm:left-3 sm:right-auto sm:w-72 sm:bottom-full sm:mb-2 sm:mt-0 sm:z-30'
                        : 'mt-3 rounded-xl border border-slate-200/90 bg-slate-50 p-3 sm:absolute sm:left-3 sm:right-auto sm:w-72 sm:bottom-full sm:mb-2 sm:mt-0 sm:z-30 sm:bg-white sm:shadow-xl'
                    }
                  >
                    <div className="flex items-start gap-3">
                      <PokemonSprite
                        pokemonId={opt.preview.id}
                        name={opt.preview.name}
                        enabled={true}
                        styleMode={spriteStyle}
                        size="lg"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-display text-sm font-bold text-slate-900">
                                {opt.preview.name}
                              </span>
                              <span className="font-mono tabular-nums text-[11px] text-slate-400">
                                #{opt.preview.id}
                              </span>
                            </div>
                            <p className="text-[11px] font-medium text-slate-500">
                              {opt.preview.subtitle}
                            </p>
                          </div>
                          {pinnedBeastStarter === opt.id && (
                            <button
                              type="button"
                              aria-label="Fechar preview"
                              onClick={() => onSetPinnedBeastStarter(null)}
                              className="rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                        {!expertMode && (
                          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                            {opt.preview.tip}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          className={`flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end pt-3 ${
            isVibrant
              ? 'border-t-2 border-slate-900/10'
              : 'border-t border-slate-100'
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            className={
              isVibrant
                ? tokens.controls.buttonOutline
                : 'rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors'
            }
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={isNavigating}
            onClick={() => onStartSave(configuringGame.id, selectedStarter)}
            className={
              isVibrant
                ? `inline-flex items-center justify-center gap-2 ${tokens.controls.buttonPrimary}`
                : 'inline-flex items-center justify-center gap-2 rounded-full bg-red-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-75 transition-colors shadow-xs'
            }
          >
            {navigatingAction === 'start' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Carregando detonado...</span>
              </>
            ) : (
              <>
                <span>
                  Começar jornada com{' '}
                  {selectedStarter.charAt(0).toUpperCase() +
                    selectedStarter.slice(1)}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
