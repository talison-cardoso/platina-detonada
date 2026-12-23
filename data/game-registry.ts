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
  isXyGame,
} from '@/data/games';
import { FIRERED_CHAPTERS } from '@/data/gen1-frlg/walkthrough';
import { FIRERED_ROUTE_AREAS } from '@/data/gen1-frlg/routes-pokedex';
import {
  BEGINNER_TYPE_TIPS as FRLG_BEGINNER_TYPE_TIPS,
  getBuiltinAchievementsForGame as getFrlgBuiltinAchievements,
} from '@/data/gen1-frlg/achievements';
import { getRbyChapters } from '@/data/gen1-rby/walkthrough';
import { getRbyRouteAreas } from '@/data/gen1-rby/routes-pokedex';
import {
  getRbyBeginnerTypeTips,
  getRbyBuiltinAchievements,
} from '@/data/gen1-rby/achievements';
import { HGSS_CHAPTERS } from '@/data/gen2-hgss/walkthrough';
import { HGSS_ROUTE_AREAS } from '@/data/gen2-hgss/routes-pokedex';
import {
  HGSS_BEGINNER_TYPE_TIPS,
  getHgssBuiltinAchievements,
} from '@/data/gen2-hgss/achievements';
import { getGsChapters } from '@/data/gen2-gs/walkthrough';
import { getGsRouteAreas } from '@/data/gen2-gs/routes-pokedex';
import {
  GS_BEGINNER_TYPE_TIPS,
  getGsBuiltinAchievements,
} from '@/data/gen2-gs/achievements';
import { CRYSTAL_CHAPTERS } from '@/data/gen2-crystal/walkthrough';
import { getCrystalRouteAreas } from '@/data/gen2-crystal/routes-pokedex';
import {
  CRYSTAL_BEGINNER_TYPE_TIPS,
  CRYSTAL_BUILTIN_ACHIEVEMENTS,
} from '@/data/gen2-crystal/achievements';
import { EMERALD_CHAPTERS } from '@/data/gen3-emerald/walkthrough';
import { EMERALD_ROUTE_AREAS } from '@/data/gen3-emerald/routes-pokedex';
import {
  EMERALD_BEGINNER_TYPE_TIPS,
  getEmeraldBuiltinAchievements,
} from '@/data/gen3-emerald/achievements';
import { RS_CHAPTERS } from '@/data/gen3-rs/walkthrough';
import { RS_ROUTE_AREAS } from '@/data/gen3-rs/routes-pokedex';
import {
  RS_BEGINNER_TYPE_TIPS,
  getRsBuiltinAchievements,
} from '@/data/gen3-rs/achievements';
import { getDpChapters } from '@/data/gen4-dp/walkthrough';
import { getDpRouteAreas } from '@/data/gen4-dp/routes-pokedex';
import {
  DP_BEGINNER_TYPE_TIPS,
  getDpBuiltinAchievements,
} from '@/data/gen4-dp/achievements';
import { PLATINUM_CHAPTERS } from '@/data/gen4-platinum/walkthrough';
import { PLATINUM_ROUTE_AREAS } from '@/data/gen4-platinum/routes-pokedex';
import {
  PLATINUM_BEGINNER_TYPE_TIPS,
  getPlatinumBuiltinAchievements,
} from '@/data/gen4-platinum/achievements';
import { getBwChapters } from '@/data/gen5-bw/walkthrough';
import { getBwRouteAreas } from '@/data/gen5-bw/routes-pokedex';
import {
  BW_BEGINNER_TYPE_TIPS,
  getBwBuiltinAchievements,
} from '@/data/gen5-bw/achievements';
import { getB2w2Chapters } from '@/data/gen5-b2w2/walkthrough';
import { getB2w2RouteAreas } from '@/data/gen5-b2w2/routes-pokedex';
import {
  B2W2_BEGINNER_TYPE_TIPS,
  getB2w2BuiltinAchievements,
} from '@/data/gen5-b2w2/achievements';
import { getXyChapters } from '@/data/gen6-xy/walkthrough';
import { getXyRouteAreas } from '@/data/gen6-xy/routes-pokedex';
import { getXyObjectives } from '@/data/gen6-xy/objectives';
import {
  BuiltinAchievement,
  GameObjective,
  RouteGuideArea,
  WalkthroughChapter,
} from '@/lib/types';

export function getChaptersForGame(gameId: string): WalkthroughChapter[] {
  if (isRbyGame(gameId)) {
    return getRbyChapters(gameId);
  }
  if (isCrystalGame(gameId)) {
    return CRYSTAL_CHAPTERS;
  }
  if (isGoldSilverGame(gameId)) {
    return getGsChapters(gameId);
  }
  if (isHgssGame(gameId)) {
    return HGSS_CHAPTERS;
  }
  if (isEmeraldGame(gameId)) {
    return EMERALD_CHAPTERS;
  }
  if (isRubySapphireGame(gameId)) {
    return RS_CHAPTERS;
  }
  if (isDiamondPearlGame(gameId)) {
    return getDpChapters(gameId);
  }
  if (isPlatinumGame(gameId)) {
    return PLATINUM_CHAPTERS;
  }
  if (isBlackWhiteGame(gameId)) {
    return getBwChapters(gameId);
  }
  if (isBlackWhite2Game(gameId)) {
    return getB2w2Chapters(gameId);
  }
  if (isXyGame(gameId)) {
    return getXyChapters(gameId);
  }
  return FIRERED_CHAPTERS;
}

export function getRouteAreasForGame(gameId: string): RouteGuideArea[] {
  if (isRbyGame(gameId)) {
    return getRbyRouteAreas(gameId);
  }
  if (isCrystalGame(gameId)) {
    return getCrystalRouteAreas();
  }
  if (isGoldSilverGame(gameId)) {
    return getGsRouteAreas(gameId);
  }
  if (isHgssGame(gameId)) {
    return HGSS_ROUTE_AREAS;
  }
  if (isEmeraldGame(gameId)) {
    return EMERALD_ROUTE_AREAS;
  }
  if (isRubySapphireGame(gameId)) {
    return RS_ROUTE_AREAS;
  }
  if (isDiamondPearlGame(gameId)) {
    return getDpRouteAreas(gameId);
  }
  if (isPlatinumGame(gameId)) {
    return PLATINUM_ROUTE_AREAS;
  }
  if (isBlackWhiteGame(gameId)) {
    return getBwRouteAreas(gameId);
  }
  if (isBlackWhite2Game(gameId)) {
    return getB2w2RouteAreas(gameId);
  }
  if (isXyGame(gameId)) {
    return getXyRouteAreas(gameId);
  }
  return FIRERED_ROUTE_AREAS;
}

export function getBuiltinAchievementsByGame(
  gameId: string,
  raGameId?: number
): BuiltinAchievement[] {
  if (
    isRbyGame(gameId) ||
    raGameId === 724 ||
    raGameId === 586 ||
    raGameId === 723
  ) {
    return getRbyBuiltinAchievements(gameId, raGameId);
  }
  if (isCrystalGame(gameId) || raGameId === 810) {
    return CRYSTAL_BUILTIN_ACHIEVEMENTS;
  }
  if (isGoldSilverGame(gameId) || raGameId === 576 || raGameId === 722) {
    return getGsBuiltinAchievements(gameId, raGameId);
  }
  if (isHgssGame(gameId) || raGameId === 7212 || raGameId === 39076) {
    return getHgssBuiltinAchievements(gameId, raGameId);
  }
  if (isEmeraldGame(gameId) || raGameId === 668) {
    return getEmeraldBuiltinAchievements();
  }
  if (
    isRubySapphireGame(gameId) ||
    raGameId === 790 ||
    raGameId === 791
  ) {
    return getRsBuiltinAchievements(gameId, raGameId);
  }
  if (isDiamondPearlGame(gameId) || raGameId === 9852 || raGameId === 25369) {
    return getDpBuiltinAchievements(gameId);
  }
  if (isPlatinumGame(gameId) || raGameId === 11732) {
    return getPlatinumBuiltinAchievements();
  }
  if (isBlackWhiteGame(gameId) || raGameId === 3887 || raGameId === 16211) {
    return getBwBuiltinAchievements(gameId, raGameId);
  }
  if (isBlackWhite2Game(gameId) || raGameId === 5853 || raGameId === 16197) {
    return getB2w2BuiltinAchievements(gameId, raGameId);
  }
  if (isXyGame(gameId)) {
    return [];
  }
  return getFrlgBuiltinAchievements(gameId, raGameId);
}

export function getObjectivesForGame(gameId: string): GameObjective[] {
  if (isXyGame(gameId)) {
    return getXyObjectives(gameId);
  }
  return [];
}

export function getBeginnerTypeTipsForGame(gameId: string) {
  if (isRbyGame(gameId)) {
    return getRbyBeginnerTypeTips(gameId);
  }
  if (isCrystalGame(gameId)) {
    return CRYSTAL_BEGINNER_TYPE_TIPS;
  }
  if (isGoldSilverGame(gameId)) {
    return GS_BEGINNER_TYPE_TIPS;
  }
  if (isHgssGame(gameId)) {
    return HGSS_BEGINNER_TYPE_TIPS;
  }
  if (isEmeraldGame(gameId)) {
    return EMERALD_BEGINNER_TYPE_TIPS;
  }
  if (isRubySapphireGame(gameId)) {
    return RS_BEGINNER_TYPE_TIPS;
  }
  if (isDiamondPearlGame(gameId)) {
    return DP_BEGINNER_TYPE_TIPS;
  }
  if (isPlatinumGame(gameId)) {
    return PLATINUM_BEGINNER_TYPE_TIPS;
  }
  if (isBlackWhiteGame(gameId)) {
    return BW_BEGINNER_TYPE_TIPS;
  }
  if (isBlackWhite2Game(gameId)) {
    return B2W2_BEGINNER_TYPE_TIPS;
  }
  if (isXyGame(gameId)) {
    return [
      {
        topic: 'Novo Tipo Fada (Fairy) na 6ª Geração',
        summary:
          'Pokémon X e Y introduzem o tipo Fada: imune a Dragão, super efetivo contra Dragão, Lutador e Noturno, e fraco contra Veneno e Aço.',
        bullets: [
          'A partir de Kalos, o tipo Aço deixou de resistir a Fantasma e Noturno — atenção ao usar Aegislash!',
          'Ralts/Gardevoir (Rota 4), Flabébé (Rota 4) e Sylveon (Eevee da Rota 10) são ótimas opções Fada.',
        ],
      },
      {
        topic: 'Mega Evoluções e Mega Ring',
        summary:
          'Após vencer Korrina em Shalour City, você pode Mega Evoluir 1 Pokémon por batalha usando sua Mega Stone específica.',
        bullets: [
          'O Prof. Sycamore entrega um inicial de Kanto com Mega Stone em Lumiose City (Charizardite X ou Y conforme a versão).',
          'Depois do Hall of Fame e da revanche do rival em Kiloude City, atualize o Mega Ring em Anistar para encontrar Mega Stones ocultas entre 20h e 21h.',
        ],
      },
      {
        topic: 'Exp. Share e Montagem de Time em Kalos',
        summary:
          'A variedade de Pokémon em Kalos é enorme (457 registros divididos em Central, Costeira e Montanha).',
        bullets: [
          'Fletchling, Honedge, Ralts, Gible, Goomy e Lucario se destacam durante toda a jornada.',
          'Fontes de referência do guia: Pokémon Mythology e Wiki de Pokémon.',
        ],
      },
    ];
  }
  return FRLG_BEGINNER_TYPE_TIPS;
}
