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
  isOrasGame,
  isSunMoonGame,
  isUltraSunMoonGame,
  isLetsGoGame,
  isSwordShieldGame,
  isBdspGame,
  isLegendsArceusGame,
  isScarletVioletGame,
  isLegendsZaGame,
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
import { getOrasChapters } from '@/data/gen6-oras/walkthrough';
import { getOrasRouteAreas } from '@/data/gen6-oras/routes-pokedex';
import { getOrasObjectives } from '@/data/gen6-oras/objectives';
import { getSmChapters } from '@/data/gen7-sm/walkthrough';
import { getSmRouteAreas } from '@/data/gen7-sm/routes-pokedex';
import { getSmObjectives } from '@/data/gen7-sm/objectives';
import { getUsumChapters } from '@/data/gen7-usum/walkthrough';
import { getUsumRouteAreas } from '@/data/gen7-usum/routes-pokedex';
import { getUsumObjectives } from '@/data/gen7-usum/objectives';
import { getLgpeChapters } from '@/data/gen7-lgpe/walkthrough';
import { getLgpeRouteAreas } from '@/data/gen7-lgpe/routes-pokedex';
import { getLgpeObjectives } from '@/data/gen7-lgpe/objectives';
import { getSwshChapters } from '@/data/gen8-swsh/walkthrough';
import { getSwshRouteAreas } from '@/data/gen8-swsh/routes-pokedex';
import { getSwshObjectives } from '@/data/gen8-swsh/objectives';
import { getBdspChapters } from '@/data/gen8-bdsp/walkthrough';
import { getBdspRouteAreas } from '@/data/gen8-bdsp/routes-pokedex';
import { getBdspObjectives } from '@/data/gen8-bdsp/objectives';
import { getPlaChapters } from '@/data/gen8-pla/walkthrough';
import { getPlaRouteAreas } from '@/data/gen8-pla/routes-pokedex';
import { getPlaObjectives } from '@/data/gen8-pla/objectives';
import { getSvChapters } from '@/data/gen9-sv/walkthrough';
import { getSvRouteAreas } from '@/data/gen9-sv/routes-pokedex';
import { getSvObjectives } from '@/data/gen9-sv/objectives';
import { getZaChapters } from '@/data/gen9-za/walkthrough';
import { getZaRouteAreas } from '@/data/gen9-za/routes-pokedex';
import { getZaObjectives } from '@/data/gen9-za/objectives';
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
  if (isOrasGame(gameId)) {
    return getOrasChapters(gameId);
  }
  if (isSunMoonGame(gameId)) {
    return getSmChapters(gameId);
  }
  if (isUltraSunMoonGame(gameId)) {
    return getUsumChapters(gameId);
  }
  if (isLetsGoGame(gameId)) {
    return getLgpeChapters(gameId);
  }
  if (isSwordShieldGame(gameId)) {
    return getSwshChapters(gameId);
  }
  if (isBdspGame(gameId)) {
    return getBdspChapters(gameId);
  }
  if (isLegendsArceusGame(gameId)) {
    return getPlaChapters();
  }
  if (isScarletVioletGame(gameId)) {
    return getSvChapters(gameId);
  }
  if (isLegendsZaGame(gameId)) {
    return getZaChapters();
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
  if (isOrasGame(gameId)) {
    return getOrasRouteAreas(gameId);
  }
  if (isSunMoonGame(gameId)) {
    return getSmRouteAreas(gameId);
  }
  if (isUltraSunMoonGame(gameId)) {
    return getUsumRouteAreas(gameId);
  }
  if (isLetsGoGame(gameId)) {
    return getLgpeRouteAreas(gameId);
  }
  if (isSwordShieldGame(gameId)) {
    return getSwshRouteAreas(gameId);
  }
  if (isBdspGame(gameId)) {
    return getBdspRouteAreas(gameId);
  }
  if (isLegendsArceusGame(gameId)) {
    return getPlaRouteAreas();
  }
  if (isScarletVioletGame(gameId)) {
    return getSvRouteAreas(gameId);
  }
  if (isLegendsZaGame(gameId)) {
    return getZaRouteAreas();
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
  if (
    isXyGame(gameId) ||
    isOrasGame(gameId) ||
    isSunMoonGame(gameId) ||
    isUltraSunMoonGame(gameId) ||
    isLetsGoGame(gameId) ||
    isSwordShieldGame(gameId) ||
    isBdspGame(gameId) ||
    isLegendsArceusGame(gameId) ||
    isScarletVioletGame(gameId) ||
    isLegendsZaGame(gameId)
  ) {
    return [];
  }
  return getFrlgBuiltinAchievements(gameId, raGameId);
}

export function getObjectivesForGame(gameId: string): GameObjective[] {
  if (isXyGame(gameId)) {
    return getXyObjectives(gameId);
  }
  if (isOrasGame(gameId)) {
    return getOrasObjectives(gameId);
  }
  if (isSunMoonGame(gameId)) {
    return getSmObjectives(gameId);
  }
  if (isUltraSunMoonGame(gameId)) {
    return getUsumObjectives(gameId);
  }
  if (isLetsGoGame(gameId)) {
    return getLgpeObjectives(gameId);
  }
  if (isSwordShieldGame(gameId)) {
    return getSwshObjectives(gameId);
  }
  if (isBdspGame(gameId)) {
    return getBdspObjectives(gameId);
  }
  if (isLegendsArceusGame(gameId)) {
    return getPlaObjectives();
  }
  if (isScarletVioletGame(gameId)) {
    return getSvObjectives(gameId);
  }
  if (isLegendsZaGame(gameId)) {
    return getZaObjectives();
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
  if (isOrasGame(gameId)) {
    return [
      {
        topic: 'Primal Reversion, Mega Evoluções e Delta Episode',
        summary:
          'Omega Ruby e Alpha Sapphire trazem de volta Hoenn na 6ª Geração com o tipo Fada, novas Mega Evoluções (Sceptile, Swampert, Metagross, Salamence, Rayquaza) e as formas Primal Groudon e Primal Kyogre.',
        bullets: [
          'Primal Groudon (Terra/Fogo) anula golpes de Água com Desolate Land; Primal Kyogre (Água) anula golpes de Fogo com Primordial Sea.',
          'Após vencer a Liga, o Delta Episode permite capturar Rayquaza (Nv. 70) e Deoxys (Nv. 80) na própria campanha.',
        ],
      },
      {
        topic: 'DexNav, Soaring e Portais Mirage',
        summary:
          'O DexNav está disponível logo no início da aventura para localizar Pokémon com Hidden Abilities, Egg Moves e IVs mais altos.',
        bullets: [
          'Ao receber a Eon Flute após a Cave of Origin, voe pelos céus (Soaring) para descobrir Mirage Spots diários e lendários de outras gerações.',
          'Lembre-se: leve Castform para liberar Tornadus/Thundurus, o trio de lagos para Palkia/Dialga e um Pokémon Nv. 100 para Reshiram/Zekrom.',
        ],
      },
      {
        topic: 'Hoenn Pokédex (211) e Fontes do Guia',
        summary:
          'A Pokédex regional atualizada reúne 211 espécies — incluindo pré-evoluções e evoluções de Sinnoh como Gallade, Magnezone, Froslass e Dusknoir.',
        bullets: [
          'Troque os exclusivos (Seedot/Mawile/Zangoose/Solrock no OR; Lotad/Sableye/Seviper/Lunatone no AS) para concluir o Oval Charm.',
          'Fontes de referência do guia: Pokémon Mythology e Wiki de Pokémon.',
        ],
      },
    ];
  }
  if (isSunMoonGame(gameId)) {
    return [
      {
        topic: 'Provas da Ilha, Z-Moves e Sem HMs!',
        summary:
          'Alola substitui os ginásios tradicionais pelas Provas (Totem Pokémon) e Grand Trials (Kahunas), além de trocar os HMs pelo Poké Ride.',
        bullets: [
          'Cada Pokémon pode usar um Z-Move poderoso uma vez por batalha segurando o Z-Crystal correspondente.',
          'Atenção ao horário em Pokémon Moon: o relógio do jogo é invertido em 12 horas em relação ao console!',
        ],
      },
      {
        topic: 'Formas Regionais e Ultra Beasts',
        summary:
          'Sun e Moon apresentam formas regionais de Alola (Raichu Elétrico/Psíquico, Ninetales Gelo/Fada, Marowak Fogo/Fantasma) e as misteriosas Ultra Beasts.',
        bullets: [
          'Use Beast Balls (fornecidas por Looker no pós-game) para capturar Buzzwole/Kartana (Sun) ou Celesteela/Guzzlord (Moon).',
          'As 95 células e 5 núcleos de Zygarde podem ser reunidos pelas 4 ilhas para liberar Zygarde 100% na Rota 16.',
        ],
      },
      {
        topic: 'Pokédex de Alola (302) e Fontes do Guia',
        summary:
          'Em Sun e Moon não existe Pokédex Nacional dentro do jogo — completar as 302 espécies regionais (exceto míticos) já garante o Shiny Charm!',
        bullets: [
          'Aproveite o Poké Pelago e o Festival Plaza no pós-game, além do Island Scan via QR Code.',
          'Fontes de referência do guia: Pokémon Mythology e Wiki de Pokémon.',
        ],
      },
    ];
  }
  if (isUltraSunMoonGame(gameId)) {
    return [
      {
        topic: 'Ultra Necrozma, Ultra Wormholes & Rainbow Rocket',
        summary:
          'Ultra Sun e Ultra Moon expandem Alola com o Ultra Recon Squad, Ultra Megalopolis, a nova prova Fada de Mina e o épico episódio Team Rainbow Rocket.',
        bullets: [
          'Em Ultra Moon o relógio é invertido em 12 horas em relação ao console!',
          'Use o Ultra Warp Ride no pós-game para capturar lendários de todas as gerações anteriores (e aumentar a chance de shiny nos portais com auroras).',
        ],
      },
      {
        topic: 'Mantine Surf, Battle Agency & Totem Stickers',
        summary:
          'Mantine Surf permite farmar BP viajando entre as 4 ilhas; os 100 Totem Stickers liberam Pokémon gigantes com Samson Oak!',
        bullets: [
          'A Battle Agency no Festival Plaza usa Pokémon emprestados e vai até o Grade 50.',
          'Use Zorua (Trainers’ School) disfarçado para facilitar a difícil batalha contra Ultra Necrozma.',
        ],
      },
      {
        topic: 'Pokédex de Alola (403) e Fontes do Guia',
        summary:
          'Com 403 espécies (incluindo Poipole, Naganadel e Blacephalon/Stakataka), completar a Pokédex de Alola rende o Shiny Charm em Heahea City.',
        bullets: [
          'Os exclusivos de versão incluem Passimian/Turtonator/Buzzwole/Kartana/Blacephalon (US) e Oranguru/Drampa/Celesteela/Guzzlord/Stakataka (UM).',
          'Fontes de referência do guia: Pokémon Mythology e Wiki de Pokémon.',
        ],
      },
    ];
  }
  if (isLetsGoGame(gameId)) {
    return [
      {
        topic: 'Capturas, Catch Combo e Parceiro Inicial',
        summary:
          'Em Let’s Go Pikachu & Eevee, todo XP de encontros selvagens vem da captura (sem batalhas selvagens comuns, exceto estáticos e lendários).',
        bullets: [
          'Seu parceiro inicial (Pikachu ou Eevee) tem IVs máximos garantidos, não evolui e aprende golpes exclusivos com o Move Tutor nos Centros Pokémon.',
          'Faça Catch Combos (31+ capturas seguidas da mesma espécie) para garantir 4+ IVs perfeitos e elevar muito a chance de Shiny!',
        ],
      },
      {
        topic: 'Pokédex de Kanto (153), Formas de Alola & GO Park',
        summary:
          'A Pokédex inclui os 151 originais de Kanto mais Meltan (#808) e Melmetal (#809) integrados ao Pokémon GO pelo GO Park Complex em Fuchsia.',
        bullets: [
          'Os 150 Pokémon não-míticos originais (#001–#150) já liberam o Shiny Charm nos Celadon Condominiums.',
          'Realize as trocas de formas de Alola nos Centros Pokémon de Kanto para registrar todas.',
        ],
      },
      {
        topic: 'Exclusivos e Pós-Game (Master Trainers, Green, Blue e Red)',
        summary:
          'Após vencer a Liga Pokémon, capture Mewtwo na Cerulean Cave, enfrente Green, revanches dos líderes com Blue e desafie os Master Trainers e Red.',
        bullets: [
          'Exclusivos principais: Oddish, Sandshrew e Growlithe em Pikachu; Bellsprout, Vulpix e Meowth em Eevee.',
          'Fontes de referência do guia: Pokémon Mythology e Wiki de Pokémon.',
        ],
      },
    ];
  }
  if (isSwordShieldGame(gameId)) {
    return [
      {
        topic: 'Wild Area, Dynamax & Formas Gigantamax',
        summary:
          'Sword e Shield estreiam a Wild Area com câmera livre, clima dinâmico e as Max Raid Battles usando o fenômeno Dynamax / Gigantamax nos estádios.',
        bullets: [
          'Use a Max Soup na Isle of Armor (3 Max Mushrooms) para dar o fator Gigantamax a espécies compatíveis — inclusive seu inicial de Galar!',
          'Os Ginásios de Stow-on-Side (Bea/Allister) e Circhester (Gordie/Melony) mudam conforme a versão.',
        ],
      },
      {
        topic: 'Pokédex de Galar (400), Isle of Armor & Crown Tundra',
        summary:
          'Completar as 400 espécies de Galar rende o Shiny Charm no Hotel Ionia (Circhester). As expansões trazem Kubfu/Urshifu, Calyrex, os novos Regis e as Dynamax Adventures.',
        bullets: [
          'Exclusivos principais: Sirfetch’d, Flapple, Stonjourner, Zacian (Sword) e Ponyta de Galar, Appletun, Eiscue, Zamazenta (Shield).',
          'Fontes de referência do guia: Pokémon Mythology e Wiki de Pokémon.',
        ],
      },
    ];
  }
  if (isBdspGame(gameId)) {
    return [
      {
        topic: 'Grand Underground, Hideaways & Ramanas Park',
        summary:
          'Brilliant Diamond e Shining Pearl recriam Sinnoh fielmente (ordem Maylene → Wake → Fantina) e adicionam 18 biomas no Grand Underground e o Ramanas Park no pós-game.',
        bullets: [
          'Capture Houndour, Togepi, Ralts, Absol e exclusividades nos Hideaways do Grand Underground logo após Eterna City!',
          'A Elite Four e a Campeã Cynthia possuem EVs e Held Items competitivos — prepare-se bem para o Garchomp (Yache Berry)!',
        ],
      },
      {
        topic: 'Sinnoh Dex (151), National Dex (493) & Exclusivos',
        summary:
          'Veja os 151 de Sinnoh para liberar a National Dex (493) e o Ramanas Park; completar a Nacional entrega o Shiny Charm em Valor Lakefront.',
        bullets: [
          'Exclusivos principais: Cranidos, Murkrow, Stunky e Dialga (BD); Shieldon, Misdreavus, Glameow e Palkia (SP).',
          'Fontes de referência do guia: Pokémon Mythology e Wiki de Pokémon.',
        ],
      },
    ];
  }
  if (isLegendsArceusGame(gameId)) {
    return [
      {
        topic: 'Missões Principais, Nobres & Captura em Tempo Real',
        summary:
          'Legends: Arceus troca os ginásios pela exploração de 5 áreas de Hisui, combates contra Pokémon Nobres com Balms e estilos Agile/Strong nas batalhas.',
        bullets: [
          'Capture furtivamente agachado na grama alta ou use Heavy/Wing Balls pelas costas para bônus de captura!',
          'Acompanhe o Research Level até Nv. 10 em cada uma das 242 espécies para liberar o Shiny Charm com o Prof. Laventon.',
        ],
      },
      {
        topic: 'Formas Origem, Enamorus, 107 Wisps & Arceus',
        summary:
          'Reúna as Plates no pós-game, vença Volo & Giratina no Temple of Sinnoh e capture os 237 não-míticos para tocar a Azure Flute diante de Arceus.',
        bullets: [
          'Space-Time Distortions em Coronet Highlands, Crimson Mirelands e Cobalt Coastlands trazem fósseis, Porygon e iniciais raros.',
          'Fontes de referência do guia: Pokémon Mythology e Wiki de Pokémon.',
        ],
      },
    ];
  }
  if (isScarletVioletGame(gameId)) {
    return [
      {
        topic: 'Mundo Aberto em 3 Rotas & Terastallização',
        summary:
          'Scarlet e Violet dividem a campanha em Victory Road (8 Ginásios), Starfall Street (Team Star) e Path of Legends (5 Titãs), culminando na Área Zero.',
        bullets: [
          'Priorize derrotar os Titãs cedo para liberar Corrida, Surf, Salto Alto, Planagem e Escalada em Koraidon/Miraidon!',
          'Em Área Zero (The Way Home) você captura os Pokémon Paradox exclusivos de sua versão e um 2º Koraidon/Miraidon no pós-game.',
        ],
      },
      {
        topic: 'Paldea (400), Tesouros da Ruína, Kitakami & Blueberry',
        summary:
          'Arranque as 32 estacas pelos santuários de Paldea, conclua as aulas da Academia e explore The Teal Mask (Ogerpon), The Indigo Disk (Terapagos) e o epílogo Mochi Mayhem (Pecharunt).',
        bullets: [
          'Exclusivos: Armarouge, Stonjourner e Paradox do Passado (Scarlet); Ceruledge, Eiscue e Paradox do Futuro (Violet).',
          'Fontes de referência do guia: Pokémon Mythology e Wiki de Pokémon.',
        ],
      },
    ];
  }
  if (isLegendsZaGame(gameId)) {
    return [
      {
        topic: 'Z-A Royale, Rogue Mega Evolutions & Exploração Vertical',
        summary:
          'Legends: Z-A troca os ginásios pelo torneio noturno Z-A Royale (Rank Z até Rank A) e pelas batalhas em tempo real contra Rogue Megas em Lumiose City.',
        bullets: [
          'Atinja o Rank E cedo para desbloquear o Roto-Glide e alcançar telhados, Holo-vators e os 100 Colorful Screws.',
          'Troque Colorful Screws na Racine Construction por Canari Plushes (EXP, Dinheiro, Mega Shards e Captura).',
        ],
      },
      {
        topic: 'Pokédex de Lumiose (232), Lendários & Mega Dimension',
        summary:
          'No pós-jogo libere a Wild Zone 20, o Infinite Z-A Royale (15 vitórias para Eternal Flower Floette), Xerneas, Yveltal, Zygarde, Diancie, Mewtwo e a DLC Mega Dimension.',
        bullets: [
          'Capture as 230 espécies base de Lumiose para receber o Shiny Charm no Laboratório da Mable.',
          'Fontes de referência do guia: Pokémon Mythology e Wiki de Pokémon.',
        ],
      },
    ];
  }
  return FRLG_BEGINNER_TYPE_TIPS;
}
