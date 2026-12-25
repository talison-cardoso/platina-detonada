'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import Image, { StaticImageData } from 'next/image';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Gamepad2,
  Info,
  Layers,
  Loader2,
  Play,
  Shield,
  Sparkles,
  Star,
  UserCheck,
  X,
} from 'lucide-react';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import coverFireRed from '@/src/assets/images/covers/fire-red.png';
import coverLeafGreen from '@/src/assets/images/covers/leaf-green.png';
import coverHeartGold from '@/src/assets/images/covers/heart-gold.jpg';
import coverSoulSilver from '@/src/assets/images/covers/soul-silver.jpg';
import coverEmerald from '@/src/assets/images/covers/emerald.jpg';
import coverRuby from '@/src/assets/images/covers/ruby.jpg';
import coverSapphire from '@/src/assets/images/covers/shapphire.png';
import coverRed from '@/src/assets/images/covers/red.png';
import coverBlue from '@/src/assets/images/covers/blue.png';
import coverYellow from '@/src/assets/images/covers/yellow.png';
import coverGold from '@/src/assets/images/covers/gold.png';
import coverSilver from '@/src/assets/images/covers/silver.png';
import coverCrystal from '@/src/assets/images/covers/crysal.png';
import coverDiamond from '@/src/assets/images/covers/diamond.jpg';
import coverPearl from '@/src/assets/images/covers/pearl.jpg';
import coverPlatinum from '@/src/assets/images/covers/platinum.png';
import coverBlack from '@/src/assets/images/covers/black.png';
import coverWhite from '@/src/assets/images/covers/white.png';
import coverBlack2 from '@/src/assets/images/covers/black-2.png';
import coverWhite2 from '@/src/assets/images/covers/white-2.png';
import coverX from '@/src/assets/images/covers/x.png';
import coverY from '@/src/assets/images/covers/y.png';
import coverOmegaRuby from '@/src/assets/images/covers/omega-ruby.png';
import coverAlphaSapphire from '@/src/assets/images/covers/alpha-sapphire.png';
import coverSun from '@/src/assets/images/covers/sun.png';
import coverMoon from '@/src/assets/images/covers/moon.png';
import coverUltraSun from '@/src/assets/images/covers/ultra-sun.png';
import coverUltraMoon from '@/src/assets/images/covers/ultra-moon.png';
import coverLetsGoPikachu from '@/src/assets/images/covers/lets-go-pikachu.png';
import coverLetsGoEevee from '@/src/assets/images/covers/lets-go-eevee.png';
import coverSword from '@/src/assets/images/covers/sword.png';
import coverShield from '@/src/assets/images/covers/shield.png';
import coverBrilliantDiamond from '@/src/assets/images/covers/brilliant-diamond.png';
import coverShiningPearl from '@/src/assets/images/covers/shining-pearl.png';
import coverLegendsArceus from '@/src/assets/images/covers/legends-arceus.png';
import coverScarlet from '@/src/assets/images/covers/scarlet.png';
import coverViolet from '@/src/assets/images/covers/violet.png';
import coverLegendsZa from '@/src/assets/images/covers/legends-za.png';
import PokemonSprite from '@/components/PokemonSprite';
import { GAME_INFO_BY_ID } from '@/data/game-info';
import { getChaptersForGame, getObjectivesForGame } from '@/data/game-registry';
import {
  POKEMON_GAMES,
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGoldSilverGame,
  isHgssGame,
  isPlatinumGame,
  isRedBlueGame,
  isRubySapphireGame,
  isXyGame,
  isOrasGame,
  isSunMoonGame,
  isUltraSunMoonGame,
  isLetsGoGame,
  isSwordShieldGame,
  isBdspGame,
  isLegendsArceusGame,
  isScarletVioletGame,
  isLegendsZaGame,
  isYellowGame,
} from '@/data/games';
import { useAppTheme } from '@/hooks/useAppTheme';
import {
  GameSaveState,
  PokemonGameModule,
  SpriteStyle,
  StarterId,
} from '@/lib/types';

interface GameGalleryViewProps {
  activeGameId: string;
  journeyStarted: boolean;
  savesByGameId: Record<string, GameSaveState>;
  favoriteGameIds: string[];
  lockedStarter: StarterId;
  completedSteps: number;
  totalSteps: number;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode?: boolean;
  expertMode?: boolean;
  onToggleFavoriteGame: (gameId: string) => void;
  onStartNewSave: (gameId: string, starter: StarterId) => void;
  onSwitchToGame: (gameId: string) => void;
  onContinueActiveSave: () => void;
}

const COVER_MAP: Record<string, StaticImageData> = {
  red: coverRed,
  blue: coverBlue,
  yellow: coverYellow,
  firered: coverFireRed,
  leafgreen: coverLeafGreen,
  gold: coverGold,
  silver: coverSilver,
  crystal: coverCrystal,
  heartgold: coverHeartGold,
  soulsilver: coverSoulSilver,
  emerald: coverEmerald,
  ruby: coverRuby,
  sapphire: coverSapphire,
  diamond: coverDiamond,
  pearl: coverPearl,
  platinum: coverPlatinum,
  black: coverBlack,
  white: coverWhite,
  black2: coverBlack2,
  white2: coverWhite2,
  x: coverX,
  y: coverY,
  omegaruby: coverOmegaRuby,
  alphasapphire: coverAlphaSapphire,
  sun: coverSun,
  moon: coverMoon,
  ultrasun: coverUltraSun,
  ultramoon: coverUltraMoon,
  letsgopikachu: coverLetsGoPikachu,
  letsgoeevee: coverLetsGoEevee,
  sword: coverSword,
  shield: coverShield,
  brilliantdiamond: coverBrilliantDiamond,
  shiningpearl: coverShiningPearl,
  legendsarceus: coverLegendsArceus,
  scarlet: coverScarlet,
  violet: coverViolet,
  legendsza: coverLegendsZa,
};

function getPendingCoverMeta(gameId: string, platform: string) {
  if (gameId === 'gold') {
    return {
      pokemonId: 250,
      shortCode: 'GLD',
      gradient: 'bg-gradient-to-br from-amber-300 via-yellow-100 to-orange-200',
      textColor: 'text-amber-950',
    };
  }
  if (gameId === 'silver') {
    return {
      pokemonId: 249,
      shortCode: 'SLV',
      gradient: 'bg-gradient-to-br from-slate-200 via-sky-100 to-indigo-200',
      textColor: 'text-slate-900',
    };
  }
  if (gameId === 'crystal') {
    return {
      pokemonId: 245,
      shortCode: 'CRY',
      gradient: 'bg-gradient-to-br from-cyan-200 via-sky-100 to-indigo-200',
      textColor: 'text-cyan-950',
    };
  }
  if (gameId === 'pearl') {
    return {
      pokemonId: 484,
      shortCode: 'PRL',
      gradient: 'bg-gradient-to-br from-pink-200 via-fuchsia-100 to-indigo-200',
      textColor: 'text-indigo-900',
    };
  }
  if (gameId === 'black') {
    return {
      pokemonId: 643,
      shortCode: 'BLK',
      gradient: 'bg-gradient-to-br from-slate-900 via-slate-700 to-slate-500',
      textColor: 'text-white',
    };
  }
  if (gameId === 'white') {
    return {
      pokemonId: 644,
      shortCode: 'WHT',
      gradient: 'bg-gradient-to-br from-slate-100 via-white to-sky-100',
      textColor: 'text-slate-900',
    };
  }
  if (gameId === 'black2') {
    return {
      pokemonId: 646,
      shortCode: 'BLK2',
      gradient: 'bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-800',
      textColor: 'text-cyan-100',
    };
  }
  if (gameId === 'white2') {
    return {
      pokemonId: 646,
      shortCode: 'WHT2',
      gradient: 'bg-gradient-to-br from-orange-50 via-white to-sky-100',
      textColor: 'text-slate-900',
    };
  }
  if (gameId === 'x') {
    return {
      pokemonId: 716,
      shortCode: 'X',
      gradient: 'bg-gradient-to-br from-sky-950 via-blue-800 to-indigo-500',
      textColor: 'text-sky-950',
      badgeLabel: 'Kalos · Xerneas',
    };
  }
  if (gameId === 'y') {
    return {
      pokemonId: 717,
      shortCode: 'Y',
      gradient: 'bg-gradient-to-br from-slate-950 via-red-900 to-rose-600',
      textColor: 'text-rose-950',
      badgeLabel: 'Kalos · Yveltal',
    };
  }
  if (gameId === 'omegaruby') {
    return {
      pokemonId: 383,
      shortCode: 'OR',
      gradient: 'bg-gradient-to-br from-red-950 via-rose-800 to-amber-600',
      textColor: 'text-red-950',
      badgeLabel: 'Hoenn · Primal Groudon',
    };
  }
  if (gameId === 'alphasapphire') {
    return {
      pokemonId: 382,
      shortCode: 'AS',
      gradient: 'bg-gradient-to-br from-slate-950 via-blue-900 to-cyan-500',
      textColor: 'text-blue-950',
      badgeLabel: 'Hoenn · Primal Kyogre',
    };
  }
  if (gameId === 'sun') {
    return {
      pokemonId: 791,
      shortCode: 'SUN',
      gradient: 'bg-gradient-to-br from-amber-950 via-orange-600 to-yellow-400',
      textColor: 'text-amber-950',
      badgeLabel: 'Alola · Solgaleo',
    };
  }
  if (gameId === 'moon') {
    return {
      pokemonId: 792,
      shortCode: 'MOON',
      gradient: 'bg-gradient-to-br from-slate-950 via-indigo-900 to-violet-500',
      textColor: 'text-indigo-950',
      badgeLabel: 'Alola · Lunala (12h inv.)',
    };
  }
  if (gameId === 'ultrasun') {
    return {
      pokemonId: 800,
      shortCode: 'US',
      gradient: 'bg-gradient-to-br from-orange-950 via-amber-600 to-rose-500',
      textColor: 'text-orange-950',
      badgeLabel: 'Alola · Dusk Mane Necrozma',
    };
  }
  if (gameId === 'ultramoon') {
    return {
      pokemonId: 800,
      shortCode: 'UM',
      gradient: 'bg-gradient-to-br from-indigo-950 via-purple-900 to-cyan-600',
      textColor: 'text-indigo-950',
      badgeLabel: 'Alola · Dawn Wings Necrozma',
    };
  }
  if (gameId === 'letsgopikachu') {
    return {
      pokemonId: 25,
      shortCode: 'LGP',
      gradient: 'bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-400',
      textColor: 'text-amber-950',
      badgeLabel: 'Kanto (Switch) · Parceiro Pikachu',
    };
  }
  if (gameId === 'letsgoeevee') {
    return {
      pokemonId: 133,
      shortCode: 'LGE',
      gradient: 'bg-gradient-to-br from-orange-200 via-amber-400 to-amber-700',
      textColor: 'text-amber-950',
      badgeLabel: 'Kanto (Switch) · Parceiro Eevee',
    };
  }
  if (gameId === 'sword') {
    return {
      pokemonId: 888,
      shortCode: 'SW',
      gradient: 'bg-gradient-to-br from-sky-950 via-cyan-700 to-blue-500',
      textColor: 'text-sky-950',
      badgeLabel: 'Galar · Zacian',
    };
  }
  if (gameId === 'shield') {
    return {
      pokemonId: 889,
      shortCode: 'SH',
      gradient: 'bg-gradient-to-br from-rose-950 via-pink-700 to-red-500',
      textColor: 'text-rose-950',
      badgeLabel: 'Galar · Zamazenta',
    };
  }
  if (gameId === 'brilliantdiamond') {
    return {
      pokemonId: 483,
      shortCode: 'BD',
      gradient: 'bg-gradient-to-br from-sky-950 via-cyan-600 to-sky-400',
      textColor: 'text-sky-950',
      badgeLabel: 'Sinnoh (Switch) · Dialga',
    };
  }
  if (gameId === 'shiningpearl') {
    return {
      pokemonId: 484,
      shortCode: 'SP',
      gradient: 'bg-gradient-to-br from-fuchsia-950 via-pink-600 to-rose-400',
      textColor: 'text-rose-950',
      badgeLabel: 'Sinnoh (Switch) · Palkia',
    };
  }
  if (gameId === 'legendsarceus') {
    return {
      pokemonId: 493,
      shortCode: 'PLA',
      gradient: 'bg-gradient-to-br from-slate-900 via-amber-700 to-emerald-600',
      textColor: 'text-amber-950',
      badgeLabel: 'Hisui · Arceus',
    };
  }
  if (gameId === 'scarlet') {
    return {
      pokemonId: 1007,
      shortCode: 'SC',
      gradient: 'bg-gradient-to-br from-red-950 via-rose-700 to-orange-500',
      textColor: 'text-rose-950',
      badgeLabel: 'Paldea · Koraidon',
    };
  }
  if (gameId === 'violet') {
    return {
      pokemonId: 1008,
      shortCode: 'VL',
      gradient: 'bg-gradient-to-br from-indigo-950 via-violet-800 to-purple-500',
      textColor: 'text-indigo-950',
      badgeLabel: 'Paldea · Miraidon',
    };
  }
  if (gameId === 'legendsza') {
    return {
      pokemonId: 718,
      shortCode: 'ZA',
      gradient: 'bg-gradient-to-br from-slate-950 via-emerald-800 to-lime-500',
      textColor: 'text-emerald-950',
      badgeLabel: 'Lumiose · Zygarde',
    };
  }
  return {
    pokemonId: 483,
    shortCode: platform,
    gradient: 'bg-gradient-to-br from-sky-200 via-slate-100 to-indigo-200',
    textColor: 'text-indigo-900',
  };
}

interface PreviewInfo {
  id: number;
  name: string;
  subtitle: string;
  tip: string;
}

interface StarterOption {
  id: StarterId;
  pokemonId: number;
  name: string;
  type: string;
  hintLead: string;
  previewPrefix: string;
  previewSuffix: string;
  spriteFrameClass: string;
  preview: PreviewInfo;
}

const FRLG_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'bulbasaur',
    pokemonId: 1,
    name: 'Bulbasaur',
    type: 'Planta / Veneno',
    hintLead: 'Mais fácil no início (vence Brock e Misty).',
    previewPrefix: 'Libera ',
    previewSuffix: ' no pós-game.',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 244,
      name: 'Entei',
      subtitle: 'Tipo: Fogo · Lendário Errante',
      tip: 'Aparece nos gramados de Kanto após vencer a Liga e concluir as Ilhas Sevii. Reserve a Master Ball para o Turno 1!',
    },
  },
  {
    id: 'squirtle',
    pokemonId: 7,
    name: 'Squirtle',
    type: 'Água',
    hintLead: 'Equilibrado e aprende Ice Beam para a Liga.',
    previewPrefix: 'Libera ',
    previewSuffix: ' no pós-game.',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 243,
      name: 'Raikou',
      subtitle: 'Tipo: Elétrico · Lendário Errante',
      tip: 'Aparece nos gramados de Kanto após vencer a Liga e concluir as Ilhas Sevii. Reserve a Master Ball para o Turno 1!',
    },
  },
  {
    id: 'charmander',
    pokemonId: 4,
    name: 'Charmander',
    type: 'Fogo',
    hintLead: 'Exige Mankey na Rota 22 contra Brock.',
    previewPrefix: 'Libera ',
    previewSuffix: ' no pós-game.',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 245,
      name: 'Suicune',
      subtitle: 'Tipo: Água · Lendário Errante',
      tip: 'Aparece nos gramados de Kanto após vencer a Liga e concluir as Ilhas Sevii. Não usa Roar, mas foge rápido!',
    },
  },
];

const HGSS_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'cyndaquil',
    pokemonId: 155,
    name: 'Cyndaquil',
    type: 'Fogo',
    hintLead: 'Mais recomendado para iniciantes em Johto.',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' na jornada.',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 158,
      name: 'Totodile',
      subtitle: 'Tipo: Água · Inicial do Rival',
      tip: 'Cyndaquil vence Bugsy, Jasmine e Pryce com facilidade. Capture um Mareep na Rota 32 para conter o Feraligatr do Rival.',
    },
  },
  {
    id: 'totodile',
    pokemonId: 158,
    name: 'Totodile',
    type: 'Água',
    hintLead: 'Muito forte e aprende Bite/Ice Fang cedo.',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' na jornada.',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 152,
      name: 'Chikorita',
      subtitle: 'Tipo: Planta · Inicial do Rival',
      tip: 'Feraligatr aprende golpes Noturnos e de Gelo para resolver Morty, Clair e os dragões do Lance sem depender de TMs raros.',
    },
  },
  {
    id: 'chikorita',
    pokemonId: 152,
    name: 'Chikorita',
    type: 'Planta',
    hintLead: 'Início desafiador; pede Geodude/Onix cedo.',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' na jornada.',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 155,
      name: 'Cyndaquil',
      subtitle: 'Tipo: Fogo · Inicial do Rival',
      tip: 'Chikorita brilha como suporte com Reflect/Light Screen. Troque Bellsprout por Onix em Violet para vencer Falkner e Bugsy.',
    },
  },
];

const EMERALD_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'mudkip',
    pokemonId: 258,
    name: 'Mudkip',
    type: 'Água',
    hintLead: 'Melhor escolha geral de Hoenn (vence Roxanne, Wattson e Flannery).',
    previewPrefix: 'O Rival usa ',
    previewSuffix: ' (Treecko → Grovyle).',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 252,
      name: 'Treecko',
      subtitle: 'Tipo: Planta · Inicial do Rival',
      tip: 'Swampert (Água/Terra) tem apenas fraqueza a Planta e aprende Mud Shot + Surf + Ice Beam para dominar praticamente toda Hoenn.',
    },
  },
  {
    id: 'torchic',
    pokemonId: 255,
    name: 'Torchic',
    type: 'Fogo',
    hintLead: 'Forte com Double Kick cedo e Blaziken na Liga.',
    previewPrefix: 'O Rival usa ',
    previewSuffix: ' (Mudkip → Marshtomp).',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 258,
      name: 'Mudkip',
      subtitle: 'Tipo: Água · Inicial do Rival',
      tip: 'Torchic ganha tipo Lutador ao evoluir para Combusken (Nv. 16), vencendo Roxanne, Norman, Sidney e Glacia. Leve Lotad ou Shroomish contra o Rival.',
    },
  },
  {
    id: 'treecko',
    pokemonId: 252,
    name: 'Treecko',
    type: 'Planta',
    hintLead: 'Rápido e decisivo contra Juan, Campeão Wallace e Roxanne.',
    previewPrefix: 'O Rival usa ',
    previewSuffix: ' (Torchic → Combusken).',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 255,
      name: 'Torchic',
      subtitle: 'Tipo: Fogo · Inicial do Rival',
      tip: 'Sceptile destrói Wallace e Juan com Leaf Blade, além de ter boa cobertura com Brick Break e Crunch.',
    },
  },
];

const BW_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'oshawott',
    pokemonId: 501,
    name: 'Oshawott',
    type: 'Água',
    hintLead: 'Mais versátil para a campanha (aprende Surf, Waterfall e golpes de Gelo).',
    previewPrefix: 'No Dreamyard você ganha ',
    previewSuffix: ' (Pansear para vencer Cilan).',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 513,
      name: 'Pansear',
      subtitle: 'Tipo: Fogo · Presente do Dreamyard',
      tip: 'Samurott segura muito bem Clay e os Dragões com Ice Beam. Cheren escolhe Snivy e Bianca escolhe Tepig.',
    },
  },
  {
    id: 'tepig',
    pokemonId: 498,
    name: 'Tepig',
    type: 'Fogo',
    hintLead: 'Vira Fogo/Lutador no Nv. 17 — destrói Lenora, Burgh e Brycen.',
    previewPrefix: 'No Dreamyard você ganha ',
    previewSuffix: ' (Pansage para vencer Cress).',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 511,
      name: 'Pansage',
      subtitle: 'Tipo: Planta · Presente do Dreamyard',
      tip: 'Emboar tem excelente cobertura ofensiva em Unova. Cheren escolhe Oshawott e Bianca escolhe Snivy.',
    },
  },
  {
    id: 'snivy',
    pokemonId: 495,
    name: 'Snivy',
    type: 'Planta',
    hintLead: 'Muito rápido e resistente — brilha contra Clay (Palpitoad/Krokorok).',
    previewPrefix: 'No Dreamyard você ganha ',
    previewSuffix: ' (Panpour para vencer Chili).',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 515,
      name: 'Panpour',
      subtitle: 'Tipo: Água · Presente do Dreamyard',
      tip: 'Serperior se beneficia muito de Leech Seed e Coil. Cheren escolhe Tepig e Bianca escolhe Oshawott.',
    },
  },
];

const XY_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'froakie',
    pokemonId: 656,
    name: 'Froakie',
    type: 'Água',
    hintLead: 'Mais rápido e versátil; vira Água/Noturno (Greninja) no Nv. 36.',
    previewPrefix: 'Libera ',
    previewSuffix: ' como ave errante no pós-game.',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 146,
      name: 'Moltres',
      subtitle: 'Tipo: Fogo / Voador · Lendário Errante',
      tip: 'Aparece após o Hall of Fame nos gramados de Kalos e depois no Sea Spirit’s Den (Azure Bay).',
    },
  },
  {
    id: 'fennekin',
    pokemonId: 653,
    name: 'Fennekin',
    type: 'Fogo',
    hintLead: 'Ótimo contra Viola e Wulfric; vira Fogo/Psíquico (Delphox).',
    previewPrefix: 'Libera ',
    previewSuffix: ' como ave errante no pós-game.',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 145,
      name: 'Zapdos',
      subtitle: 'Tipo: Elétrico / Voador · Lendário Errante',
      tip: 'Aparece após o Hall of Fame nos gramados de Kalos e depois no Sea Spirit’s Den (Azure Bay).',
    },
  },
  {
    id: 'chespin',
    pokemonId: 650,
    name: 'Chespin',
    type: 'Planta',
    hintLead: 'Resistente e físico; vira Planta/Lutador (Chesnaught) e vence Grant.',
    previewPrefix: 'Libera ',
    previewSuffix: ' como ave errante no pós-game.',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 144,
      name: 'Articuno',
      subtitle: 'Tipo: Gelo / Voador · Lendário Errante',
      tip: 'Aparece após o Hall of Fame nos gramados de Kalos e depois no Sea Spirit’s Den (Azure Bay).',
    },
  },
];

function getOrasStarterOptions(gameId: string): StarterOption[] {
  const isAs = gameId === 'alphasapphire';
  const mascot = isAs
    ? { id: 382, name: 'Primal Kyogre', subtitle: 'Tipo: Água · Forma Primal com Blue Orb' }
    : { id: 383, name: 'Primal Groudon', subtitle: 'Tipo: Terra / Fogo · Forma Primal com Red Orb' };
  const tip = isAs
    ? 'Em Alpha Sapphire você enfrenta Team Aqua, captura Latias na história e acompanha seu progresso em Objetivos & Marcos.'
    : 'Em Omega Ruby você enfrenta Team Magma, captura Latios na história e acompanha seu progresso em Objetivos & Marcos.';
  return [
    {
      id: 'mudkip',
      pokemonId: 258,
      name: 'Mudkip',
      type: 'Água',
      hintLead: 'Excelente contra Roxanne, Wattson e Flannery; ganha Mega Swampert (Água/Terra)!',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' na Cave of Origin.',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
    {
      id: 'torchic',
      pokemonId: 255,
      name: 'Torchic',
      type: 'Fogo',
      hintLead: 'Muito rápido e forte; Mega Blaziken (Fogo/Lutador) varre Norman, Sidney e Glacia.',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' na Cave of Origin.',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
    {
      id: 'treecko',
      pokemonId: 252,
      name: 'Treecko',
      type: 'Planta',
      hintLead: 'Brilha contra Roxanne e Wallace; Mega Sceptile ganha o tipo Planta/Dragão!',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' na Cave of Origin.',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
  ];
}

function getAlolaStarterOptions(gameId: string): StarterOption[] {
  const isMoon = gameId === 'moon' || gameId === 'ultramoon';
  const isUltra = gameId === 'ultrasun' || gameId === 'ultramoon';
  const mascot = isUltra
    ? isMoon
      ? { id: 800, name: 'Dawn Wings Necrozma', subtitle: 'Tipo: Psíquico / Fantasma · Ultra Moon' }
      : { id: 800, name: 'Dusk Mane Necrozma', subtitle: 'Tipo: Psíquico / Aço · Ultra Sun' }
    : isMoon
    ? { id: 792, name: 'Lunala', subtitle: 'Tipo: Psíquico / Fantasma · Horário invertido' }
    : { id: 791, name: 'Solgaleo', subtitle: 'Tipo: Psíquico / Aço · Alola' };
  const tip = isMoon
    ? 'Lembre-se: nesta versão o relógio do jogo é invertido em 12 horas em relação ao console!'
    : 'Horário normal alinhado ao relógio do console.';
  return [
    {
      id: 'rowlet',
      pokemonId: 722,
      name: 'Rowlet',
      type: 'Planta',
      hintLead: 'Ótimo contra Lana e Olivia; evolui para Decidueye (Planta/Fantasma).',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' em Alola.',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
    {
      id: 'litten',
      pokemonId: 725,
      name: 'Litten',
      type: 'Fogo',
      hintLead: 'Atropela Mallow e vira Incineroar (Fogo/Noturno), excelente suporte.',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' em Alola.',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
    {
      id: 'popplio',
      pokemonId: 728,
      name: 'Popplio',
      type: 'Água',
      hintLead: 'Primarina (Água/Fada) domina Hala, Kiawe e os Dragões de Poni!',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' em Alola.',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
  ];
}

const PLATINUM_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'chimchar',
    pokemonId: 390,
    name: 'Chimchar',
    type: 'Fogo',
    hintLead: 'Melhor inicial de Sinnoh (vence Roark, Gardenia, Byron e Candice).',
    previewPrefix: 'Barry escolhe ',
    previewSuffix: ' (Piplup → Empoleon).',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 393,
      name: 'Piplup',
      subtitle: 'Tipo: Água · Inicial do Rival',
      tip: 'Infernape (Fogo/Lutador) é rápido e versátil durante toda Sinnoh. Tenha um Elétrico (Luxray/Rotom) ou Planta contra o Empoleon de Barry.',
    },
  },
  {
    id: 'piplup',
    pokemonId: 393,
    name: 'Piplup',
    type: 'Água',
    hintLead: 'Equilibrado e vira Água/Aço com 11 resistências.',
    previewPrefix: 'Barry escolhe ',
    previewSuffix: ' (Turtwig → Torterra).',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 387,
      name: 'Turtwig',
      subtitle: 'Tipo: Planta · Inicial do Rival',
      tip: 'Empoleon aprende Ice Beam, Flash Cannon e Surf — ótimo para a Liga. Capture Starly cedo para conter o Torterra de Barry.',
    },
  },
  {
    id: 'turtwig',
    pokemonId: 387,
    name: 'Turtwig',
    type: 'Planta',
    hintLead: 'Tanque físico que aprende Earthquake ao evoluir (Nv. 32).',
    previewPrefix: 'Barry escolhe ',
    previewSuffix: ' (Chimchar → Infernape).',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 390,
      name: 'Chimchar',
      subtitle: 'Tipo: Fogo · Inicial do Rival',
      tip: 'Torterra (Planta/Terra) esmaga Roark, Crasher Wake e Volkner! Combine com Floatzel ou Gyarados contra Candice e o Infernape de Barry.',
    },
  },
];

function getRsStarterOptions(gameId: string): StarterOption[] {
  const isSapphire = gameId === 'sapphire';
  return [
    {
      id: 'mudkip',
      pokemonId: 258,
      name: 'Mudkip',
      type: 'Água',
      hintLead: isSapphire
        ? 'Melhor escolha geral de Hoenn (vence Roxanne, Wattson e Flannery).'
        : 'Melhor escolha geral em Ruby (vence Roxanne, Wattson, Flannery e Team Magma!).',
      previewPrefix: 'O Rival usa ',
      previewSuffix: ' (Treecko → Grovyle).',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: {
        id: 252,
        name: 'Treecko',
        subtitle: 'Tipo: Planta · Inicial do Rival',
        tip: isSapphire
          ? 'Swampert (Água/Terra) tem apenas fraqueza a Planta e atropela os primeiros ginásios e grande parte da Liga.'
          : 'Swampert (Água/Terra) atropela Maxie/Team Magma, Roxanne, Wattson, Flannery e ajuda contra o Metagross de Steven!',
      },
    },
    {
      id: 'torchic',
      pokemonId: 255,
      name: 'Torchic',
      type: 'Fogo',
      hintLead: 'Forte com Double Kick cedo e Blaziken decisivo contra Steven.',
      previewPrefix: 'O Rival usa ',
      previewSuffix: ' (Mudkip → Marshtomp).',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: {
        id: 258,
        name: 'Mudkip',
        subtitle: 'Tipo: Água · Inicial do Rival',
        tip: 'Blaziken (Fogo/Lutador) brilha contra Norman, Sidney, Glacia e o time de Aço do Campeão Steven Stone.',
      },
    },
    {
      id: 'treecko',
      pokemonId: 252,
      name: 'Treecko',
      type: 'Planta',
      hintLead: 'Rápido e decisivo contra Roxanne, Tate & Liza e o 8º Líder Wallace.',
      previewPrefix: 'O Rival usa ',
      previewSuffix: ' (Torchic → Combusken).',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: {
        id: 255,
        name: 'Torchic',
        subtitle: 'Tipo: Fogo · Inicial do Rival',
        tip: isSapphire
          ? 'Sceptile aprende Leaf Blade (Nv. 29) e derruba Wallace, Kyogre e os Pokémon de Pedra/Água do Campeão Steven.'
          : 'Sceptile aprende Leaf Blade (Nv. 29) e derruba Wallace (8º Líder) além de ajudar contra Groudon e Claydol de Steven.',
      },
    },
  ];
}

const RBY_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'bulbasaur',
    pokemonId: 1,
    name: 'Bulbasaur',
    type: 'Planta / Veneno',
    hintLead: 'Melhor escolha inicial da Gen 1 (vence Brock e Misty fácil).',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' e você acha Pikachu selvagem em Viridian Forest.',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 4,
      name: 'Charmander',
      subtitle: 'Tipo: Fogo · Inicial do Rival',
      tip: 'Em Red e Blue não há Ilhas Sevii. Bulbasaur resolve Brock e Misty e aprende Sleep Powder para capturar as Aves Lendárias e Mewtwo!',
    },
  },
  {
    id: 'squirtle',
    pokemonId: 7,
    name: 'Squirtle',
    type: 'Água',
    hintLead: 'Sólido do início ao fim; Ice Beam resolve Dragões da Liga.',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' na jornada.',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 1,
      name: 'Bulbasaur',
      subtitle: 'Tipo: Planta / Veneno · Inicial do Rival',
      tip: 'Squirtle derrota Brock rapidamente e aprende Surf + Ice Beam. Combine com Abra/Kadabra (Rotas 24–25) ou Jolteon para dominar Kanto.',
    },
  },
  {
    id: 'charmander',
    pokemonId: 4,
    name: 'Charmander',
    type: 'Fogo',
    hintLead: 'Mais difícil em Brock (não há Metal Claw na Gen 1!).',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' na jornada.',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 7,
      name: 'Squirtle',
      subtitle: 'Tipo: Água · Inicial do Rival',
      tip: 'Em Red/Blue não existe Metal Claw nem Mankey na Rota 22: use Ember contra o Special baixo de Brock ou evolua Caterpie → Butterfree (Confusion Nv. 12).',
    },
  },
];

const YELLOW_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'pikachu',
    pokemonId: 25,
    name: 'Pikachu',
    type: 'Elétrico',
    hintLead: 'Inicial obrigatório em Pokémon Yellow (recusa Thunderstone!).',
    previewPrefix: 'Você recebe ',
    previewSuffix: ', Charmander e Squirtle ao longo da jornada!',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 1,
      name: 'Bulbasaur, Charmander & Squirtle',
      subtitle: 'Presentes canônicos de Pokémon Yellow',
      tip: 'Bulbasaur em Cerulean (com amizade do Pikachu), Charmander na Rota 24 e Squirtle com Officer Jenny em Vermilion após vencer Lt. Surge! O Eevee do Rival evolui conforme suas 2 primeiras lutas.',
    },
  },
];

function getLetsGoStarterOptions(gameId: string): StarterOption[] {
  const isEevee = gameId === 'letsgoeevee';
  if (isEevee) {
    return [
      {
        id: 'eevee',
        pokemonId: 133,
        name: 'Eevee (Parceiro)',
        type: 'Normal',
        hintLead:
          'Parceiro fixo em Let’s Go, Eevee! com status elevados e 9 golpes exclusivos de vários tipos.',
        previewPrefix: 'Exclusivos principais: ',
        previewSuffix: ' + Ekans, Koffing e Pinsir.',
        spriteFrameClass: 'border-orange-200/80 bg-orange-50/75',
        preview: {
          id: 37,
          name: 'Bellsprout, Vulpix & Meowth',
          subtitle: 'Exclusivos de Let’s Go, Eevee! · 153 na Dex',
          tip: 'Seu Eevee não evolui, aprende golpes exclusivos (Bouncy Bubble, Buzzy Buzz, Sizzly Slide, Glitzy Glow, Baddy Bad, Sappy Seed, Freezy Frost, Sparkly Swirl e Veevee Volley) e você pode capturar Bulbasaur, Charmander e Squirtle/presentes em Kanto!',
        },
      },
    ];
  }
  return [
    {
      id: 'pikachu',
      pokemonId: 25,
      name: 'Pikachu (Parceiro)',
      type: 'Elétrico',
      hintLead:
        'Parceiro fixo em Let’s Go, Pikachu! com status elevados e golpes exclusivos como Zippy Zap e Splishy Splash.',
      previewPrefix: 'Exclusivos principais: ',
      previewSuffix: ' + Mankey, Grimer e Scyther.',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: {
        id: 58,
        name: 'Oddish, Sandshrew & Growlithe',
        subtitle: 'Exclusivos de Let’s Go, Pikachu! · 153 na Dex',
        tip: 'Seu Pikachu não evolui, aprende golpes exclusivos (Zippy Zap, Splishy Splash, Floaty Fall e Pika Papow) e você ganha Arcanine montável em Vermilion além de Bulbasaur, Charmander e Squirtle em Kanto!',
      },
    },
  ];
}

function getGalarStarterOptions(gameId: string): StarterOption[] {
  const isShield = gameId === 'shield';
  return [
    {
      id: 'scorbunny',
      pokemonId: 813,
      name: 'Scorbunny',
      type: 'Fogo',
      hintLead: 'Excelente começo em Galar: vence Milo (1º) e Melony (6º em Shield) com folga.',
      previewPrefix: 'Hop escolhe ',
      previewSuffix: ' (Grookey) e Leon fica com Sobble.',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: {
        id: 810,
        name: 'Grookey',
        subtitle: 'Tipo: Planta · Time de Hop',
        tip: isShield
          ? 'Cinderace com Pyro Ball domina Milo e Melony (Gelo) em Shield!'
          : 'Cinderace aprende Pyro Ball e High Jump Kick, excelente na Copa dos Campeões!',
      },
    },
    {
      id: 'sobble',
      pokemonId: 816,
      name: 'Sobble',
      type: 'Água',
      hintLead: 'Especialista veloz que resolve Kabu (Fogo) e Gordie (Pedra em Sword).',
      previewPrefix: 'Hop escolhe ',
      previewSuffix: ' (Scorbunny) e Leon fica com Grookey.',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: {
        id: 813,
        name: 'Scorbunny',
        subtitle: 'Tipo: Fogo · Time de Hop',
        tip: isShield
          ? 'Inteleon derruba Kabu e pode usar Shadow Ball/Ice Beam na reta final em Shield.'
          : 'Inteleon derruba Kabu e Gordie (6º Ginásio exclusivo de Sword) rapidamente!',
      },
    },
    {
      id: 'grookey',
      pokemonId: 810,
      name: 'Grookey',
      type: 'Planta',
      hintLead: 'Físico poderoso que varre Nessa (Água) em Hulbury e Gordie em Sword.',
      previewPrefix: 'Hop escolhe ',
      previewSuffix: ' (Sobble) e Leon fica com Scorbunny.',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: {
        id: 816,
        name: 'Sobble',
        subtitle: 'Tipo: Água · Time de Hop',
        tip: 'Rillaboom aprende Drum Beating e é peça fortíssima contra Nessa, Raihan e nas Dynamax Adventures!',
      },
    },
  ];
}

function getBdspStarterOptions(gameId: string): StarterOption[] {
  const isSp = gameId === 'shiningpearl';
  return [
    {
      id: 'chimchar',
      pokemonId: 390,
      name: 'Chimchar',
      type: 'Fogo',
      hintLead: 'Melhor escolha em Sinnoh pela escassez de tipos Fogo na Sinnoh Dex (151).',
      previewPrefix: 'Barry escolhe ',
      previewSuffix: ' (Piplup → Empoleon).',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: {
        id: 393,
        name: 'Piplup',
        subtitle: 'Tipo: Água · Inicial de Barry',
        tip: isSp
          ? 'Infernape (Fogo/Lutador) derrota Roark, Gardenia, Maylene (em parte), Byron e Candice. Em Shining Pearl há Shieldon, Misdreavus, Glameow e Palkia!'
          : 'Infernape (Fogo/Lutador) derrota Roark, Gardenia, Byron e Candice. Em Brilliant Diamond há Cranidos, Murkrow, Stunky e Dialga!',
      },
    },
    {
      id: 'turtwig',
      pokemonId: 387,
      name: 'Turtwig',
      type: 'Planta',
      hintLead: 'Muito resistente; Torterra ganha tipo Terra e Earthquake no Nv. 32.',
      previewPrefix: 'Barry escolhe ',
      previewSuffix: ' (Chimchar → Infernape).',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: {
        id: 390,
        name: 'Chimchar',
        subtitle: 'Tipo: Fogo · Inicial de Barry',
        tip: 'Torterra resolve Roark, Crasher Wake e Volkner, além de ajudar no Grand Underground!',
      },
    },
    {
      id: 'piplup',
      pokemonId: 393,
      name: 'Piplup',
      type: 'Água',
      hintLead: 'Evolui para Empoleon (Água/Aço) com ótimas resistências na Elite Four.',
      previewPrefix: 'Barry escolhe ',
      previewSuffix: ' (Turtwig → Torterra).',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: {
        id: 387,
        name: 'Turtwig',
        subtitle: 'Tipo: Planta · Inicial de Barry',
        tip: 'Empoleon aprende Ice Beam e Flash Cannon, ótimo contra Bertha e o Garchomp de Cynthia!',
      },
    },
  ];
}

const PLA_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'rowlet',
    pokemonId: 722,
    name: 'Rowlet',
    type: 'Planta / Voador',
    hintLead: 'Vira Decidueye de Hisui (Planta/Lutador) com Triple Arrows para Noble e Alpha Pokémon.',
    previewPrefix: 'Outros 2 iniciais ',
    previewSuffix: ' podem ser pegos com Laventon no pós-jogo!',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 493,
      name: 'Iniciais completos em Hisui',
      subtitle: 'Rowlet · Cyndaquil · Oshawott (242 na Pokédex)',
      tip: 'No pós-jogo o Prof. Laventon entrega os 2 iniciais restantes e todos também aparecem em Space-Time Distortions — nenhum registro é perdível!',
    },
  },
  {
    id: 'cyndaquil',
    pokemonId: 155,
    name: 'Cyndaquil',
    type: 'Fogo',
    hintLead: 'Vira Typhlosion de Hisui (Fogo/Fantasma) com Infernal Parade e ótimo Special Attack.',
    previewPrefix: 'Outros 2 iniciais ',
    previewSuffix: ' podem ser pegos com Laventon no pós-jogo!',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 493,
      name: 'Iniciais completos em Hisui',
      subtitle: 'Rowlet · Cyndaquil · Oshawott (242 na Pokédex)',
      tip: 'Typhlosion de Hisui é ótimo contra Kleavor, Lilligant e Avalugg. No pós-jogo você ganha Rowlet e Oshawott gratuitamente com Laventon.',
    },
  },
  {
    id: 'oshawott',
    pokemonId: 501,
    name: 'Oshawott',
    type: 'Água',
    hintLead: 'Vira Samurott de Hisui (Água/Noturno) com Ceaseless Edge para lutas difíceis.',
    previewPrefix: 'Outros 2 iniciais ',
    previewSuffix: ' podem ser pegos com Laventon no pós-jogo!',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 493,
      name: 'Iniciais completos em Hisui',
      subtitle: 'Rowlet · Cyndaquil · Oshawott (242 na Pokédex)',
      tip: 'Samurott de Hisui ajuda muito contra Arcanine de Hisui e batalhas do pós-jogo em Temple of Sinnoh!',
    },
  },
];

function getSvStarterOptions(gameId: string): StarterOption[] {
  const isViolet = gameId === 'violet';
  return [
    {
      id: 'fuecoco',
      pokemonId: 909,
      name: 'Fuecoco',
      type: 'Fogo',
      hintLead: 'Melhor inicial de Paldea: domina Katy, Brassius, Grusha e brilha com Torch Song.',
      previewPrefix: 'Nemona escolhe ',
      previewSuffix: ' (Sprigatito) e Clavell fica com Quaxly.',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: {
        id: 906,
        name: 'Sprigatito',
        subtitle: 'Tipo: Planta · Time de Nemona',
        tip: isViolet
          ? 'Skeledirge (Fogo/Fantasma) facilita quase todos os ginásios e raids. Em Violet você monta em Miraidon e captura Ceruledge, Eiscue e os Paradox do Futuro!'
          : 'Skeledirge (Fogo/Fantasma) facilita quase todos os ginásios e raids. Em Scarlet você monta em Koraidon e captura Armarouge, Stonjourner e os Paradox do Passado!',
      },
    },
    {
      id: 'sprigatito',
      pokemonId: 906,
      name: 'Sprigatito',
      type: 'Planta',
      hintLead: 'Muito veloz; Meowscarada (Planta/Noturno) tem Flower Trick com crítico garantido.',
      previewPrefix: 'Nemona escolhe ',
      previewSuffix: ' (Quaxly) e Clavell fica com Fuecoco.',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: {
        id: 912,
        name: 'Quaxly',
        subtitle: 'Tipo: Água · Time de Nemona',
        tip: 'Meowscarada derruba Klawf, Kofu, Great Tusk/Iron Treads e Tulip com grande velocidade!',
      },
    },
    {
      id: 'quaxly',
      pokemonId: 912,
      name: 'Quaxly',
      type: 'Água',
      hintLead: 'Quaquaval (Água/Lutador) acumula velocidade com Aqua Step e vence bases da Team Star.',
      previewPrefix: 'Nemona escolhe ',
      previewSuffix: ' (Fuecoco) e Clavell fica com Sprigatito.',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: {
        id: 909,
        name: 'Fuecoco',
        subtitle: 'Tipo: Fogo · Time de Nemona',
        tip: 'Quaquaval cobre Giacomo (Noturno), Mela (Fogo), Titã Klawf e a maioria das lutas da Liga!',
      },
    },
  ];
}

const ZA_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'totodile',
    pokemonId: 158,
    name: 'Totodile',
    type: 'Água',
    hintLead: 'Forte e direto: Feraligatr tem acesso a Mega Evolução e ótimo dano físico em Lumiose.',
    previewPrefix: 'Urbain/Taunie escolhem ',
    previewSuffix: ' (Chikorita e Tepig) no confronto da Prism Tower.',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 718,
      name: 'Team MZ & Z-A Royale',
      subtitle: 'Chikorita · Tepig · Totodile (232 na Dex)',
      tip: 'Totodile garante ótimo desempenho contra Camerupt Rogue Mega, inimigos de Fogo/Terra e no clímax do Z-A Royale!',
    },
  },
  {
    id: 'tepig',
    pokemonId: 498,
    name: 'Tepig',
    type: 'Fogo',
    hintLead: 'Emboar (Fogo/Lutador) facilita várias Rogue Megas iniciais como Beedrill, Victreebel e Froslass.',
    previewPrefix: 'Urbain/Taunie escolhem ',
    previewSuffix: ' (Chikorita e Totodile) no confronto da Prism Tower.',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 718,
      name: 'Team MZ & Z-A Royale',
      subtitle: 'Chikorita · Tepig · Totodile (232 na Dex)',
      tip: 'Tepig traz cobertura dupla de Fogo e Lutador muito útil contra Tyranitar, Mawile e oponentes do Z-A Royale.',
    },
  },
  {
    id: 'chikorita',
    pokemonId: 152,
    name: 'Chikorita',
    type: 'Planta',
    hintLead: 'Meganium ganha fôlego extra contra Rogue Slowbro, Starmie e Barbaracle nas Wild Zones.',
    previewPrefix: 'Urbain/Taunie escolhem ',
    previewSuffix: ' (Tepig e Totodile) no confronto da Prism Tower.',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 718,
      name: 'Team MZ & Z-A Royale',
      subtitle: 'Chikorita · Tepig · Totodile (232 na Dex)',
      tip: 'Combine Chikorita com Fletchling ou Mareep cedo nas Wild Zones 1–2 para equilibrar toda a campanha!',
    },
  },
];

export default function GameGalleryView({
  activeGameId,
  journeyStarted,
  savesByGameId,
  favoriteGameIds,
  lockedStarter,
  completedSteps,
  totalSteps,
  showPokemonSprites,
  spriteStyle,
  compactMode = false,
  expertMode = false,
  onToggleFavoriteGame,
  onStartNewSave,
  onSwitchToGame,
  onContinueActiveSave,
}: GameGalleryViewProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const { isOpen, toggle } = useCollapsibleSections(
    !compactMode,
    'pokeplatina:ui-collapse:gallery'
  );
  const [configuringGame, setConfiguringGame] =
    useState<PokemonGameModule | null>(null);
  const [selectedStarter, setSelectedStarter] =
    useState<StarterId>(lockedStarter);
  const [pendingNoticeGame, setPendingNoticeGame] =
    useState<PokemonGameModule | null>(null);
  const [infoGame, setInfoGame] = useState<PokemonGameModule | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [activeTypeFilter, setActiveTypeFilter] = useState<'ALL' | 'RA' | 'NO_RA'>('ALL');
  const [hoveredBeastStarter, setHoveredBeastStarter] =
    useState<StarterId | null>(null);
  const [pinnedBeastStarter, setPinnedBeastStarter] =
    useState<StarterId | null>(null);
  const [navigatingAction, setNavigatingAction] = useState<
    'start' | 'continue' | null
  >(null);
  const [, startTransition] = useTransition();
  const starterPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!pinnedBeastStarter) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        starterPanelRef.current &&
        !starterPanelRef.current.contains(event.target as Node)
      ) {
        setPinnedBeastStarter(null);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () =>
      document.removeEventListener('pointerdown', handlePointerDown);
  }, [pinnedBeastStarter]);

  useEffect(() => {
    if (!configuringGame && !pendingNoticeGame && !infoGame) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPinnedBeastStarter(null);
        setConfiguringGame(null);
        setPendingNoticeGame(null);
        setInfoGame(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [configuringGame, pendingNoticeGame, infoGame]);

  const availableGames = POKEMON_GAMES.filter((g) => g.status === 'available');
  const upcomingGames = POKEMON_GAMES.filter((g) => g.status !== 'available');

  const favoriteSet = new Set(favoriteGameIds);
  const favoriteCount = availableGames.filter((g) => favoriteSet.has(g.id)).length;
  const platformOrder = ['GB', 'GBC', 'GBA', 'NDS', '3DS', 'Switch'];
  const uniquePlatforms = Array.from(
    new Set([...availableGames.map((g) => g.platform), '3DS', 'Switch'])
  ).sort((a, b) => {
    const ia = platformOrder.indexOf(a);
    const ib = platformOrder.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  const filteredGames = availableGames
    .filter((game) => {
      if (activeTypeFilter === 'RA' && game.type !== 'retroachievements') {
        return false;
      }
      if (activeTypeFilter === 'NO_RA' && game.type !== 'objetivos') {
        return false;
      }
      if (activeFilter === 'FAV') return favoriteSet.has(game.id);
      if (activeFilter === 'ALL') return true;
      return game.platform === activeFilter;
    })
    .sort((a, b) => {
      const aFav = favoriteSet.has(a.id) ? 0 : 1;
      const bFav = favoriteSet.has(b.id) ? 0 : 1;
      return aFav - bFav;
    });

  const activeGameObj =
    POKEMON_GAMES.find((g) => g.id === activeGameId) ?? POKEMON_GAMES[0];
  const isNavigating = navigatingAction !== null;

  const activeStarterOptions =
    configuringGame &&
    (isHgssGame(configuringGame.id) ||
      isGoldSilverGame(configuringGame.id) ||
      isCrystalGame(configuringGame.id))
      ? HGSS_STARTER_OPTIONS
      : configuringGame && isRubySapphireGame(configuringGame.id)
      ? getRsStarterOptions(configuringGame.id)
      : configuringGame && isEmeraldGame(configuringGame.id)
      ? EMERALD_STARTER_OPTIONS
      : configuringGame && (isDiamondPearlGame(configuringGame.id) || isPlatinumGame(configuringGame.id))
      ? PLATINUM_STARTER_OPTIONS
      : configuringGame && (isBlackWhiteGame(configuringGame.id) || isBlackWhite2Game(configuringGame.id))
      ? BW_STARTER_OPTIONS
      : configuringGame && isXyGame(configuringGame.id)
      ? XY_STARTER_OPTIONS
      : configuringGame && isOrasGame(configuringGame.id)
      ? getOrasStarterOptions(configuringGame.id)
      : configuringGame && (isSunMoonGame(configuringGame.id) || isUltraSunMoonGame(configuringGame.id))
      ? getAlolaStarterOptions(configuringGame.id)
      : configuringGame && isLetsGoGame(configuringGame.id)
      ? getLetsGoStarterOptions(configuringGame.id)
      : configuringGame && isSwordShieldGame(configuringGame.id)
      ? getGalarStarterOptions(configuringGame.id)
      : configuringGame && isBdspGame(configuringGame.id)
      ? getBdspStarterOptions(configuringGame.id)
      : configuringGame && isLegendsArceusGame(configuringGame.id)
      ? PLA_STARTER_OPTIONS
      : configuringGame && isScarletVioletGame(configuringGame.id)
      ? getSvStarterOptions(configuringGame.id)
      : configuringGame && isLegendsZaGame(configuringGame.id)
      ? ZA_STARTER_OPTIONS
      : configuringGame && isYellowGame(configuringGame.id)
      ? YELLOW_STARTER_OPTIONS
      : configuringGame && isRedBlueGame(configuringGame.id)
      ? RBY_STARTER_OPTIONS
      : FRLG_STARTER_OPTIONS;

  const triggerContinueSave = () => {
    if (isNavigating) return;
    setNavigatingAction('continue');
    startTransition(() => {
      onContinueActiveSave();
    });
  };

  const triggerSwitchToGame = (gameId: string) => {
    if (isNavigating) return;
    setNavigatingAction('continue');
    startTransition(() => {
      onSwitchToGame(gameId);
    });
  };

  const triggerStartSave = (gameId: string, starter: StarterId) => {
    if (isNavigating) return;
    setNavigatingAction('start');
    startTransition(() => {
      onStartNewSave(gameId, starter);
    });
  };

  const handleCardClick = (game: PokemonGameModule) => {
    if (game.status !== 'available') {
      setConfiguringGame(null);
      setPendingNoticeGame(game);
      return;
    }

    setPendingNoticeGame(null);
    setPinnedBeastStarter(null);

    const existingSave = savesByGameId[game.id];
    if (journeyStarted && activeGameId === game.id) {
      triggerContinueSave();
    } else if (existingSave?.journeyStarted) {
      triggerSwitchToGame(game.id);
    } else {
      const optionsForGame =
        isHgssGame(game.id) ||
        isGoldSilverGame(game.id) ||
        isCrystalGame(game.id)
          ? HGSS_STARTER_OPTIONS
        : isRubySapphireGame(game.id)
        ? getRsStarterOptions(game.id)
        : isEmeraldGame(game.id)
        ? EMERALD_STARTER_OPTIONS
        : isDiamondPearlGame(game.id) || isPlatinumGame(game.id)
        ? PLATINUM_STARTER_OPTIONS
        : isBlackWhiteGame(game.id) || isBlackWhite2Game(game.id)
        ? BW_STARTER_OPTIONS
        : isXyGame(game.id)
        ? XY_STARTER_OPTIONS
        : isOrasGame(game.id)
        ? getOrasStarterOptions(game.id)
        : isSunMoonGame(game.id) || isUltraSunMoonGame(game.id)
        ? getAlolaStarterOptions(game.id)
        : isLetsGoGame(game.id)
        ? getLetsGoStarterOptions(game.id)
        : isSwordShieldGame(game.id)
        ? getGalarStarterOptions(game.id)
        : isBdspGame(game.id)
        ? getBdspStarterOptions(game.id)
        : isLegendsArceusGame(game.id)
        ? PLA_STARTER_OPTIONS
        : isScarletVioletGame(game.id)
        ? getSvStarterOptions(game.id)
        : isLegendsZaGame(game.id)
        ? ZA_STARTER_OPTIONS
        : isYellowGame(game.id)
        ? YELLOW_STARTER_OPTIONS
        : isRedBlueGame(game.id)
        ? RBY_STARTER_OPTIONS
        : FRLG_STARTER_OPTIONS;
      const defaultStarter = optionsForGame[0].id;
      setSelectedStarter(defaultStarter);
      setConfiguringGame(game);
    }
  };

  return (
    <div
      className={`mx-auto max-w-[1360px] px-4 sm:px-6 ${
        compactMode ? 'py-4 space-y-4' : 'py-5 lg:py-7 space-y-5'
      }`}
    >
      {/* Unified Header Card */}
      <div
        className={`flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between ${
          tokens.surfaces.card
        } ${compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'}`}
      >
        <div>
          <h1
            className={`${
              isVibrant
                ? tokens.typography.pageTitle
                : 'font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900'
            } [text-wrap:balance]`}
          >
            Escolha seu jogo para platinar
          </h1>
          <p
            className={
              isVibrant
                ? 'mt-1 text-xs sm:text-sm text-slate-600'
                : 'mt-1 text-xs sm:text-sm text-slate-500'
            }
          >
            Selecione uma capa abaixo para configurar seu save e liberar o guia
            completo da jornada.
          </p>
        </div>

        {journeyStarted && (
          <button
            type="button"
            onClick={triggerContinueSave}
            disabled={isNavigating}
            className={
              isVibrant
                ? `inline-flex items-center gap-2 self-start sm:self-auto ${tokens.controls.buttonPrimary} shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1`
                : 'inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-75 transition-colors whitespace-nowrap shrink-0 shadow-xs select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
            }
          >
            {navigatingAction === 'continue' ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Carregando jornada...</span>
              </>
            ) : (
              <>
                <span>
                  Continuar {activeGameObj.title} (
                  {lockedStarter.charAt(0).toUpperCase() +
                    lockedStarter.slice(1)}
                  )
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </button>
        )}
      </div>

      {/* Clean Platform & Favorites Filter Row */}
      <div
        role="toolbar"
        aria-label="Filtrar jogos por plataforma ou favoritos"
        className="flex flex-wrap items-center justify-between gap-2.5 px-0.5"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'ALL', label: 'Todos' },
            { id: 'FAV', label: 'Favoritos' },
            ...uniquePlatforms.map((platform) => ({
              id: platform,
              label: platform,
            })),
          ].map((item) => {
            const isActive = activeFilter === item.id;
            const isFavItem = item.id === 'FAV';
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  isVibrant
                    ? isActive
                      ? isFavItem
                        ? 'border-2 border-slate-900 bg-amber-300 text-slate-950 shadow-[0_2px_0_0_#0F172A]'
                        : 'border-2 border-slate-900 bg-slate-900 text-white shadow-[0_2px_0_0_#0F172A]'
                      : 'border-2 border-slate-900/15 bg-white text-slate-700 hover:border-slate-900/60 hover:text-slate-950'
                    : isActive
                    ? isFavItem
                      ? 'border border-amber-300 bg-amber-50 text-amber-900 shadow-xs'
                      : 'border border-slate-900 bg-slate-900 text-white shadow-xs'
                    : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {isFavItem && (
                  <Star
                    className={`h-3.5 w-3.5 ${
                      isActive
                        ? isVibrant
                          ? 'fill-slate-950 text-slate-950'
                          : 'fill-amber-400 text-amber-500'
                        : favoriteCount > 0
                        ? 'fill-amber-300/70 text-amber-500'
                        : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
                {isFavItem && favoriteCount > 0 && (
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isActive
                        ? isVibrant
                          ? 'text-slate-900/80'
                          : 'text-amber-800/80'
                        : 'text-slate-400'
                    }`}
                  >
                    {favoriteCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label="Filtrar por tipo de acompanhamento">
            {([
              { id: 'RA', label: 'Com RA' },
              { id: 'NO_RA', label: 'Sem RA' },
            ] as const).map((chip) => {
              const isActive = activeTypeFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    setActiveTypeFilter(isActive ? 'ALL' : chip.id)
                  }
                  className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/70 focus-visible:ring-offset-1 ${
                    isVibrant
                      ? isActive
                        ? 'border-2 border-slate-900 bg-emerald-300 text-slate-950 shadow-[0_2px_0_0_#0F172A]'
                        : 'border-2 border-slate-900/15 bg-white text-slate-700 hover:border-slate-900/60 hover:text-slate-950'
                      : isActive
                      ? 'border border-emerald-700 bg-emerald-700 text-white shadow-xs'
                      : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] tabular-nums text-slate-500">
            {activeFilter === 'ALL' && activeTypeFilter === 'ALL'
              ? `${availableGames.length} jogos`
              : `${filteredGames.length} de ${availableGames.length}`}
          </span>
        </div>
      </div>

      {/* Playable Games Grid */}
      {filteredGames.length === 0 ? (
        <div
          className={`${tokens.surfaces.card} flex flex-col items-center justify-center gap-2.5 px-6 py-12 text-center`}
        >
          <Star
            className="h-7 w-7 text-slate-300"
            aria-hidden="true"
          />
          <p className="text-sm font-semibold text-slate-800">
            {activeFilter === 'FAV' && activeTypeFilter === 'ALL'
              ? 'Nenhum jogo favoritado ainda'
              : 'Nenhum jogo encontrado para esta combinação de filtros'}
          </p>
          <p className="max-w-xs text-xs text-slate-500">
            {activeFilter === 'FAV' && activeTypeFilter === 'ALL'
              ? 'Toque na estrela de qualquer capa para deixar seus jogos preferidos no topo da lista.'
              : 'Experimente limpar o filtro de plataforma ou tipo para ver os títulos disponíveis.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('ALL');
              setActiveTypeFilter('ALL');
            }}
            className={`mt-1 inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              isVibrant
                ? 'border-2 border-slate-900 bg-white text-slate-900 shadow-[0_2px_0_0_#0F172A] hover:bg-amber-200'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            Ver todos os jogos
          </button>
        </div>
      ) : (
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ${
          compactMode ? 'gap-3 sm:gap-3.5' : 'gap-3.5 sm:gap-5'
        }`}
      >
        {filteredGames.map((game) => {
          const gameSave = savesByGameId[game.id];
          const isCurrent = journeyStarted && activeGameId === game.id;
          const isStarted = isCurrent || Boolean(gameSave?.journeyStarted);
          const isFavorite = favoriteSet.has(game.id);
          const isObjectives = game.type === 'objetivos';
          const gameObjectives = isObjectives ? getObjectivesForGame(game.id) : [];
          const gameTotalObjectives = gameObjectives.length;
          const doneObjectives = isObjectives
            ? gameObjectives.filter((o) =>
                (gameSave?.manualAchievementIds ?? []).includes(o.id)
              ).length
            : 0;
          const gameTotalSteps = getChaptersForGame(game.id).reduce(
            (acc, ch) => acc + ch.steps.length,
            0
          );
          const doneSteps = isCurrent
            ? completedSteps
            : isStarted && gameSave
            ? gameSave.completedStepIds.length
            : 0;
          const maxSteps = isCurrent ? totalSteps : gameTotalSteps;
          const pct = isObjectives
            ? gameTotalObjectives > 0
              ? Math.round((doneObjectives / gameTotalObjectives) * 100)
              : 0
            : isStarted && maxSteps > 0
            ? Math.round((doneSteps / maxSteps) * 100)
            : 0;
          const coverImg = COVER_MAP[game.id];

          return (
            <div
              key={game.id}
              role="button"
              tabIndex={0}
              onClick={() => handleCardClick(game)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(game);
                }
              }}
              className={`group relative flex flex-row sm:flex-col cursor-pointer overflow-hidden rounded-2xl text-left transition-all duration-150 hover:-translate-y-0.5 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 bg-white ${
                isVibrant
                  ? isCurrent
                    ? 'border-2 border-red-700 shadow-[0_4px_0_0_#991B1B]'
                    : isStarted
                    ? 'border-2 border-emerald-700 shadow-[0_4px_0_0_#065F46]'
                    : 'border-2 border-slate-900 shadow-[0_4px_0_0_#0F172A]'
                  : isCurrent
                  ? 'border border-red-300 ring-1 ring-red-200/70'
                  : 'border border-slate-200/90 hover:border-slate-300'
              }`}
            >
              <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={
                    isFavorite
                      ? `Remover ${game.title} dos favoritos`
                      : `Favoritar ${game.title}`
                  }
                  aria-pressed={isFavorite}
                  title={isFavorite ? 'Remover dos favoritos' : 'Favoritar'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavoriteGame(game.id);
                  }}
                  onKeyDown={(e) => e.stopPropagation()}
                  className={`inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full transition-all select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 focus-visible:ring-offset-1 ${
                    isVibrant
                      ? isFavorite
                        ? 'border-2 border-slate-900 bg-amber-300 text-slate-950 shadow-[0_2px_0_0_#0F172A] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none'
                        : 'border-2 border-slate-900 bg-white/95 text-slate-700 shadow-[0_2px_0_0_#0F172A] hover:bg-amber-100 hover:text-slate-950 hover:-translate-y-0.5 active:translate-y-0 active:shadow-none'
                      : isFavorite
                      ? 'border border-amber-300 bg-amber-50/95 text-amber-500 shadow-sm backdrop-blur-xs hover:bg-amber-100'
                      : 'border border-slate-200/90 bg-white/90 text-slate-500 shadow-sm backdrop-blur-xs hover:bg-white hover:text-amber-500 hover:border-amber-200'
                  }`}
                >
                  <Star
                    className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                      isFavorite
                        ? isVibrant
                          ? 'fill-slate-950'
                          : 'fill-amber-400'
                        : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  aria-label={`Mais informações sobre ${game.title}`}
                  title={`Sobre ${game.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfoGame(game);
                  }}
                  onKeyDown={(e) => e.stopPropagation()}
                  className={`inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full transition-all select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                    isVibrant
                      ? 'border-2 border-slate-900 bg-white/95 text-slate-900 shadow-[0_2px_0_0_#0F172A] hover:bg-amber-300 hover:-translate-y-0.5 active:translate-y-0 active:shadow-none'
                      : 'border border-slate-200/90 bg-white/90 text-slate-700 shadow-sm backdrop-blur-xs hover:bg-white hover:text-red-700 hover:border-red-200'
                  }`}
                >
                  <Info className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative w-28 sm:w-full aspect-square shrink-0 overflow-hidden bg-slate-950">
                {coverImg ? (
                  <Image
                    src={coverImg}
                    alt={`Capa de ${game.title}`}
                    fill
                    priority
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 640px) 112px, (max-width: 1024px) 50vw, 25vw"
                    className={`object-contain transition-all duration-200 group-hover:scale-[1.03] ${
                      !isStarted
                        ? isVibrant
                          ? 'brightness-[0.86] grayscale-[15%] group-hover:brightness-95 group-hover:grayscale-0'
                          : 'brightness-[0.78] grayscale-[30%] group-hover:brightness-[0.92] group-hover:grayscale-[10%]'
                        : ''
                    }`}
                  />
                ) : (
                  (() => {
                    const fallback = getPendingCoverMeta(game.id, game.platform);
                    return (
                      <div
                        className={`flex h-full w-full flex-col items-center justify-center ${fallback.gradient} p-3 text-center transition-all duration-200 group-hover:scale-[1.03] ${
                          !isStarted ? 'opacity-90 group-hover:opacity-100' : ''
                        }`}
                      >
                        <PokemonSprite
                          pokemonId={fallback.pokemonId}
                          name={game.title}
                          enabled={showPokemonSprites}
                          styleMode={spriteStyle}
                          size="lg"
                        />
                        <span
                          className={`mt-1 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${fallback.textColor}`}
                        >
                          {'badgeLabel' in fallback && fallback.badgeLabel
                            ? fallback.badgeLabel
                            : 'Capa pendente'}
                        </span>
                      </div>
                    );
                  })()
                )}
                {!isStarted && (
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-colors duration-200 ${
                      isVibrant
                        ? 'bg-slate-950/10 group-hover:bg-transparent'
                        : 'bg-slate-950/15 group-hover:bg-slate-950/5'
                    }`}
                  />
                )}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent"
                />
                <div className="hidden sm:block absolute inset-x-0 bottom-0 p-3.5 sm:p-4 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono tabular-nums text-white/80">
                    <span>{game.platform}</span>
                    {isObjectives ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Marcos</span>
                      </>
                    ) : game.retroAchievementsId > 0 ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>RA #{game.retroAchievementsId}</span>
                      </>
                    ) : null}
                  </div>
                  <h2 className="mt-0.5 font-display text-sm sm:text-base font-bold leading-tight">
                    {game.title}
                  </h2>
                </div>
              </div>

              <div
                className={`flex flex-1 min-w-0 flex-col justify-between ${
                  compactMode ? 'p-3 gap-2' : 'p-3.5 sm:p-4 gap-2.5 sm:gap-3'
                }`}
              >
                <div>
                  <div className="sm:hidden pr-[4.5rem]">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono tabular-nums text-slate-500">
                      <span>{game.platform}</span>
                      {isObjectives ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Marcos</span>
                        </>
                      ) : game.retroAchievementsId > 0 ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>RA #{game.retroAchievementsId}</span>
                        </>
                      ) : null}
                    </div>
                    <h2 className="mt-0.5 font-display text-sm font-bold leading-tight text-slate-900">
                      {game.title}
                    </h2>
                  </div>

                  <p className="mt-1 sm:mt-0 text-xs line-clamp-2 leading-relaxed text-slate-600">
                    {game.subtitle}
                  </p>
                </div>

                <div
                  className={`space-y-2 pt-2 sm:pt-2.5 ${
                    isVibrant
                      ? 'border-t-2 border-slate-900/10'
                      : 'border-t border-slate-100'
                  }`}
                >
                  {isStarted && (
                    <div
                      className={`w-full overflow-hidden rounded-full ${
                        isVibrant
                          ? 'h-2 border border-slate-900/80 bg-slate-200/70'
                          : 'h-1 bg-slate-100'
                      }`}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isCurrent ? 'bg-red-600' : 'bg-emerald-600'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 ${
                        isCurrent
                          ? isVibrant
                            ? 'font-bold text-red-700'
                            : 'font-semibold text-red-700'
                          : isStarted
                          ? isVibrant
                            ? 'font-bold text-emerald-700'
                            : 'font-semibold text-emerald-700'
                          : isVibrant
                          ? 'font-semibold text-slate-700'
                          : 'font-medium text-slate-600'
                      }`}
                    >
                      {isCurrent ? (
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isCurrent
                          ? 'Em andamento'
                          : isStarted
                          ? 'Já iniciado'
                          : 'Disponível'}
                      </span>
                    </span>
                    <span
                      className={`font-mono tabular-nums ${
                        isVibrant
                          ? 'font-semibold text-slate-700'
                          : 'text-slate-500'
                      }`}
                    >
                      {isObjectives
                        ? `${doneObjectives}/${gameTotalObjectives}`
                        : isStarted
                        ? `${doneSteps}/${maxSteps}`
                        : `${game.totalAchievements} RA`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {/* Upcoming Games (Secondary Section) */}
      {upcomingGames.length > 0 && (
        <section className={`${tokens.surfaces.card} p-5 sm:p-6 space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              {isVibrant && (
                <span className={tokens.badges.iconWrapAmber}>
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
              <h2 className="font-display text-sm sm:text-base font-bold text-slate-900">
                Em preparação para próximas atualizações
              </h2>
            </div>
            <span
              className={`font-mono tabular-nums text-xs ${
                isVibrant ? 'font-semibold text-slate-600' : 'text-slate-500'
              }`}
            >
              {upcomingGames.length} títulos planejados
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {upcomingGames.map((game) => {
              const coverImg = COVER_MAP[game.id];
              return (
                <div
                  key={game.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCardClick(game)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(game);
                    }
                  }}
                  className={
                    isVibrant
                      ? 'flex cursor-pointer items-center gap-3 rounded-xl border-2 border-slate-900/80 bg-slate-50/85 p-3 text-left shadow-[0_2px_0_0_#0F172A] hover:bg-white hover:-translate-y-0.5 active:translate-y-[1px] active:shadow-none transition-all select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
                      : 'flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/50 p-3 text-left hover:bg-white hover:border-slate-300 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1'
                  }
                >
                  <div
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-900 ${
                      isVibrant
                        ? 'border-2 border-slate-900/85'
                        : 'border border-slate-200/80'
                    }`}
                  >
                    {coverImg ? (
                      <Image
                        src={coverImg}
                        alt={`Capa de ${game.title}`}
                        fill
                        referrerPolicy="no-referrer"
                        sizes="56px"
                        className="object-contain brightness-[0.72] grayscale-[45%]"
                      />
                    ) : (
                      (() => {
                        const fallback = getPendingCoverMeta(game.id, game.platform);
                        return (
                          <div
                            className={`flex h-full w-full items-center justify-center ${fallback.gradient} text-xs font-bold ${fallback.textColor}`}
                          >
                            {fallback.shortCode}
                          </div>
                        );
                      })()
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`flex items-center gap-1.5 text-[11px] font-mono tabular-nums ${
                        isVibrant ? 'text-slate-600' : 'text-slate-500'
                      }`}
                    >
                      <span>{game.platform}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {game.totalAchievements > 0
                          ? `${game.totalAchievements} RA`
                          : 'Em mapeamento'}
                      </span>
                    </div>
                    <p className="font-display text-sm font-bold text-slate-900 truncate">
                      {game.title}
                    </p>
                    <p
                      className={`mt-0.5 inline-flex items-center gap-1 text-[11px] ${
                        isVibrant
                          ? 'font-semibold text-amber-800'
                          : 'font-medium text-slate-500'
                      }`}
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      <span>Em breve</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Mais informações sobre ${game.title}`}
                    title={`Sobre ${game.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setInfoGame(game);
                    }}
                    onKeyDown={(e) => e.stopPropagation()}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                      isVibrant
                        ? 'border-2 border-slate-900 bg-white text-slate-900 hover:bg-amber-300'
                        : 'border border-slate-200/90 bg-white text-slate-600 hover:text-red-700 hover:border-red-200'
                    }`}
                  >
                    <Info className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Centered Modal: Starter Selection */}
      {configuringGame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="starter-modal-title"
          onClick={() => {
            setPinnedBeastStarter(null);
            setConfiguringGame(null);
          }}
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
                onClick={() => {
                  setPinnedBeastStarter(null);
                  setConfiguringGame(null);
                }}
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
                        ? 'Em Pokémon Moon o relógio do jogo é invertido em 12 horas em relação ao console! Capture Lunala, enfrente as provas das 4 ilhas e acompanhe seu progresso em Objetivos & Marcos.'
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
                      setSelectedStarter(opt.id);
                      if (pinnedBeastStarter && pinnedBeastStarter !== opt.id) {
                        setPinnedBeastStarter(null);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedStarter(opt.id);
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
                          setPinnedBeastStarter((prev) =>
                            prev === opt.id ? null : opt.id
                          );
                        }}
                        onMouseEnter={() => setHoveredBeastStarter(opt.id)}
                        onMouseLeave={() => setHoveredBeastStarter(null)}
                        onFocus={() => setHoveredBeastStarter(opt.id)}
                        onBlur={() => setHoveredBeastStarter(null)}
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
                                  onClick={() => setPinnedBeastStarter(null)}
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
                onClick={() => {
                  setPinnedBeastStarter(null);
                  setConfiguringGame(null);
                }}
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
                onClick={() =>
                  triggerStartSave(configuringGame.id, selectedStarter)
                }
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
      )}

      {/* Centered Modal: Coming Soon Notice */}
      {pendingNoticeGame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="upcoming-modal-title"
          onClick={() => setPendingNoticeGame(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md p-5 sm:p-6 space-y-4 ${
              isVibrant
                ? 'rounded-2xl border-2 border-slate-900 bg-white shadow-[0_6px_0_0_#0F172A]'
                : 'rounded-2xl border border-slate-200/90 bg-white shadow-2xl'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-slate-500">
                  {pendingNoticeGame.platform} · Em breve
                </p>
                <h2
                  id="upcoming-modal-title"
                  className="mt-0.5 font-display text-lg font-bold text-slate-900"
                >
                  {pendingNoticeGame.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Fechar aviso"
                onClick={() => setPendingNoticeGame(null)}
                className={
                  isVibrant
                    ? 'rounded-full border-2 border-slate-900 bg-white p-1.5 text-slate-800 hover:bg-slate-100 transition-colors'
                    : 'rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors'
                }
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Este título está em preparação para futuras atualizações. Enquanto
              isso, os guias completos de{' '}
              <span className="font-semibold text-slate-900">
                Red / Blue / Yellow
              </span>
              ,{' '}
              <span className="font-semibold text-slate-900">
                FireRed / LeafGreen
              </span>
              ,{' '}
              <span className="font-semibold text-slate-900">
                HeartGold / SoulSilver
              </span>{' '}
              e{' '}
              <span className="font-semibold text-slate-900">
                Ruby / Sapphire / Emerald
              </span>{' '}
              já estão disponíveis.
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setPendingNoticeGame(null)}
                className={
                  isVibrant
                    ? tokens.controls.buttonOutline
                    : 'rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors'
                }
              >
                Fechar
              </button>
              <button
                type="button"
                onClick={() => {
                  setPendingNoticeGame(null);
                  const heartGold = POKEMON_GAMES.find(
                    (g) => g.id === 'heartgold'
                  );
                  if (heartGold) handleCardClick(heartGold);
                }}
                className={
                  isVibrant
                    ? tokens.controls.buttonPrimary
                    : 'rounded-full bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 transition-colors'
                }
              >
                Iniciar HeartGold
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Centered Modal: Game Details & Trivia */}
      {infoGame && (() => {
        const info = GAME_INFO_BY_ID[infoGame.id];
        const coverImg = COVER_MAP[infoGame.id];
        const infoSave = savesByGameId[infoGame.id];
        const infoStarted =
          (journeyStarted && activeGameId === infoGame.id) ||
          Boolean(infoSave?.journeyStarted);

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="game-info-modal-title"
            onClick={() => setInfoGame(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-[2px] p-3 sm:p-5 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`relative my-auto w-full max-w-2xl p-5 sm:p-6 space-y-5 max-h-[92vh] overflow-y-auto ${
                isVibrant
                  ? 'rounded-2xl border-2 border-slate-900 bg-white shadow-[0_6px_0_0_#0F172A]'
                  : 'rounded-2xl border border-slate-200/90 bg-white shadow-2xl'
              }`}
            >
              {/* Modal Header */}
              <div
                className={`flex items-start justify-between gap-4 pb-4 ${
                  isVibrant
                    ? 'border-b-2 border-slate-900/10'
                    : 'border-b border-slate-100'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl bg-slate-950 ${
                      isVibrant
                        ? 'border-2 border-slate-900'
                        : 'border border-slate-200/90'
                    }`}
                  >
                    {coverImg ? (
                      <Image
                        src={coverImg}
                        alt={`Capa de ${infoGame.title}`}
                        fill
                        referrerPolicy="no-referrer"
                        sizes="80px"
                        className="object-contain"
                      />
                    ) : (
                      (() => {
                        const fallback = getPendingCoverMeta(
                          infoGame.id,
                          infoGame.platform
                        );
                        return (
                          <div
                            className={`flex h-full w-full items-center justify-center ${fallback.gradient}`}
                          >
                            <PokemonSprite
                              pokemonId={fallback.pokemonId}
                              name={infoGame.title}
                              enabled={showPokemonSprites}
                              styleMode={spriteStyle}
                              size="md"
                            />
                          </div>
                        );
                      })()
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-red-700 font-mono">
                      {infoGame.platform}
                      {info ? ` · ${info.generation}` : ''}
                      {infoGame.type === 'objetivos'
                        ? ' · Marcos'
                        : infoGame.retroAchievementsId > 0
                        ? ` · RA #${infoGame.retroAchievementsId}`
                        : ''}
                    </p>
                    <h2
                      id="game-info-modal-title"
                      className="mt-0.5 font-display text-lg sm:text-2xl font-bold text-slate-900 leading-tight"
                    >
                      {infoGame.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {infoGame.subtitle}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Fechar informações do jogo"
                  onClick={() => setInfoGame(null)}
                  className={
                    isVibrant
                      ? 'rounded-full border-2 border-slate-900 bg-white p-1.5 text-slate-800 hover:bg-slate-100 transition-colors shrink-0'
                      : 'rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors shrink-0'
                  }
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {info && (
                <div className="space-y-4">
                  {/* Overview */}
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {info.overview}
                  </p>

                  {/* Quick Facts Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      {
                        Icon: Calendar,
                        label: 'Lançamento (Japão)',
                        value: info.releaseJapan,
                      },
                      {
                        Icon: Calendar,
                        label: 'Lançamento (Ocidente)',
                        value: info.releaseWest,
                      },
                      {
                        Icon: Layers,
                        label: 'Geração',
                        value: info.generation,
                      },
                      {
                        Icon: Compass,
                        label: 'Região',
                        value: info.region,
                      },
                      {
                        Icon: Shield,
                        label: 'Insígnias / Desafios',
                        value: info.badges,
                      },
                      {
                        Icon: Gamepad2,
                        label: 'Pokédex',
                        value: info.pokedex,
                      },
                      {
                        Icon: UserCheck,
                        label: 'Direção & Estúdio',
                        value: `${info.director} · ${info.developer}`,
                      },
                      {
                        Icon: Clock,
                        label: 'Tempo estimado',
                        value: info.playtime,
                      },
                    ].map(({ Icon, label, value }) => (
                      <div
                        key={label}
                        className={
                          isVibrant
                            ? 'flex items-start gap-2.5 rounded-xl border-2 border-slate-900/15 bg-slate-50/85 px-3 py-2.5'
                            : 'flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2.5'
                        }
                      >
                        <Icon
                          className="h-4 w-4 shrink-0 text-red-600 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-slate-500">
                            {label}
                          </p>
                          <p className="text-xs sm:text-[13px] font-semibold text-slate-900 leading-snug">
                            {value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      Destaques desta edição
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-5 marker:text-red-500">
                      {info.highlights.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Exclusives / Differences */}
                  <div
                    className={`rounded-xl px-3.5 py-3 text-xs sm:text-[13px] leading-relaxed ${
                      isVibrant
                        ? 'border-2 border-blue-700/30 bg-blue-50/60 text-slate-800'
                        : 'border border-blue-200/70 bg-blue-50/45 text-slate-700'
                    }`}
                  >
                    <span className="font-bold text-blue-900">
                      Exclusivos e diferenças:{' '}
                    </span>
                    {info.versionNotes}
                  </div>

                  {/* Fun Facts */}
                  <div className="space-y-2">
                    <h3 className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-slate-900">
                      <Sparkles
                        className="h-4 w-4 text-amber-500"
                        aria-hidden="true"
                      />
                      <span>Curiosidades</span>
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-5 marker:text-amber-500">
                      {info.funFacts.map((fact) => (
                        <li key={fact} className="leading-relaxed">
                          {fact}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Footer Actions */}
              <div
                className={`flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end pt-3 ${
                  isVibrant
                    ? 'border-t-2 border-slate-900/10'
                    : 'border-t border-slate-100'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setInfoGame(null)}
                  className={
                    isVibrant
                      ? tokens.controls.buttonOutline
                      : 'rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors'
                  }
                >
                  Fechar
                </button>
                {infoGame.status === 'available' && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = infoGame;
                      setInfoGame(null);
                      handleCardClick(target);
                    }}
                    className={
                      isVibrant
                        ? `inline-flex items-center justify-center gap-2 ${tokens.controls.buttonPrimary}`
                        : 'inline-flex items-center justify-center gap-2 rounded-full bg-red-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-red-800 transition-colors shadow-xs'
                    }
                  >
                    <span>
                      {infoStarted ? 'Continuar save' : 'Iniciar este jogo'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
