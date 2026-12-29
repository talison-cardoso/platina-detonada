import type { StaticImageData } from 'next/image';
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

export const COVER_MAP: Record<string, StaticImageData> = {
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

export function getPendingCoverMeta(gameId: string, platform: string) {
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
