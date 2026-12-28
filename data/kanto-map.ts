import { isFrlgGame, isRbyGame, isYellowGame } from '@/data/games';

export type MapNodeKind = 'city' | 'gym' | 'route' | 'landmark' | 'league' | 'island';

export type MapEdgeKind = 'land' | 'water' | 'cave' | 'ferry';

export interface RegionMapNode {
  id: string;
  name: string;
  shortLabel: string;
  kind: MapNodeKind;
  x: number;
  y: number;
  labelPos: 'top' | 'bottom' | 'left' | 'right';
  description: string;
  /** Keywords used by Routes search and quick map lookup (normalized lowercase without accents) */
  aliases: string[];
  /** Chapter numbers ('01'..'12') that link directly to this node */
  chapterNumbers: {
    frlg: string[];
    rby: string[];
  };
  /** Optional location match tokens to pull real catch data from ROUTES_DATA */
  locationKeywords?: string[];
  /** Optional hint shown in inspector for key story beats */
  highlights?: {
    frlg?: string;
    rby?: string;
  };
  /** Sevii Islands only appear on FireRed / LeafGreen */
  seviiOnly?: boolean;
}

export interface RegionMapEdge {
  id: string;
  from: string;
  to: string;
  kind: MapEdgeKind;
  /** Optional intermediate SVG points for crisp orthogonal/45° transit-style bends */
  via?: [number, number][];
  /** Optional midpoint edge label (e.g. Rota 21) */
  label?: string;
  seviiOnly?: boolean;
}

export interface ChapterRouteSequence {
  /** Ordered node IDs tracing the recommended journey for this chapter */
  trail: string[];
  /** Node ID selected by default when opening the map from this chapter */
  focusNodeId: string;
  /** Short readable heading, e.g. "Rota 3 → Mt. Moon → Cerulean City" */
  trailLabel: string;
}

export function isKantoMapGame(gameId: string): boolean {
  return isFrlgGame(gameId) || isRbyGame(gameId);
}

export function getKantoChapterIdFromNumber(
  gameId: string,
  chapterNumber: string
): string | null {
  const padded = chapterNumber.padStart(2, '0');
  if (isYellowGame(gameId)) {
    if (padded === '12') return null;
    return `yel-cap-${padded}`;
  }
  if (isRbyGame(gameId)) {
    if (padded === '12') return null;
    return `rb-cap-${padded}`;
  }
  if (isFrlgGame(gameId)) {
    return `cap-${padded}`;
  }
  return null;
}

export function getKantoChapterNumberFromId(chapterId: string): string | null {
  const match = chapterId.match(/cap-(\d{2})$/);
  return match ? match[1] : null;
}

export function normalizeMapText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const KANTO_MAP_VIEWBOX = {
  frlg: '0 0 960 595',
  rby: '0 0 745 595',
} as const;

export const KANTO_MAP_NODES: RegionMapNode[] = [
  // West Corridor (League)
  {
    id: 'indigo-plateau',
    name: 'Indigo Plateau',
    shortLabel: 'Indigo Plateau',
    kind: 'league',
    x: 84,
    y: 66,
    labelPos: 'right',
    description: 'Sede da Liga Pokémon (Elite 4 e Campeão) de Kanto.',
    aliases: ['indigo plateau', 'liga pokemon', 'elite 4', 'campeao', 'league'],
    chapterNumbers: { frlg: ['11'], rby: ['11'] },
    locationKeywords: ['indigo', 'liga'],
    highlights: {
      frlg: 'Centro Pokémon + Loja antes da sequência Lorelei, Bruno, Agatha, Lance e Rival.',
      rby: 'Desafio final contra Elite 4 e Campeão no topo do planalto.',
    },
  },
  {
    id: 'victory-road',
    name: 'Victory Road',
    shortLabel: 'Victory Road',
    kind: 'landmark',
    x: 84,
    y: 148,
    labelPos: 'right',
    description: 'Caverna final exigindo Strength e quebra-cabeças com pedras.',
    aliases: ['victory road', 'estrada da vitoria'],
    chapterNumbers: { frlg: ['11'], rby: ['11'] },
    locationKeywords: ['victory road', 'moltres'],
    highlights: {
      frlg: 'Acesso à Liga. Em FRLG, Moltres fica no Mt. Ember (Ilhas Sevii).',
      rby: 'Abriga Moltres e os últimos treinadores fortes antes da Liga.',
    },
  },
  {
    id: 'route-23',
    name: 'Rota 23',
    shortLabel: 'Rota 23',
    kind: 'route',
    x: 84,
    y: 232,
    labelPos: 'right',
    description: 'Estrada das 8 insígnias ligando a Rota 22 à Victory Road.',
    aliases: ['rota 23', 'route 23', 'badge check'],
    chapterNumbers: { frlg: ['11'], rby: ['11'] },
    locationKeywords: ['rota 23', 'route 23'],
  },
  {
    id: 'route-22',
    name: 'Rota 22',
    shortLabel: 'Rota 22',
    kind: 'route',
    x: 138,
    y: 342,
    labelPos: 'bottom',
    description: 'Rota oeste de Viridian onde acontecem as batalhas contra o Rival.',
    aliases: ['rota 22', 'route 22'],
    chapterNumbers: { frlg: ['02', '11'], rby: ['01', '10'] },
    locationKeywords: ['rota 22', 'route 22'],
    highlights: {
      frlg: 'Excelente local inicial para capturar Mankey e Spearow antes de Brock.',
      rby: 'Primeira batalha opcional do Rival e reencontro após o 8º Ginásio.',
    },
  },

  // Main West Vertical Spine (Pewter -> Pallet -> Cinnabar)
  {
    id: 'pewter',
    name: 'Pewter City',
    shortLabel: 'Pewter City',
    kind: 'gym',
    x: 222,
    y: 132,
    labelPos: 'top',
    description: 'Cidade rochosa com o Museu de Ciências e o 1º Ginásio (Brock).',
    aliases: ['pewter', 'pewter city', 'brock', 'museu'],
    chapterNumbers: { frlg: ['02'], rby: ['02'] },
    locationKeywords: ['pewter'],
    highlights: {
      frlg: '1º Ginásio (Pedra). Na saída leste você recebe os Running Shoes. Depois de pegar HM01 Cut, volte aos fundos do Museu para pegar o Old Amber e revivê-lo como Aerodactyl em Cinnabar Island.',
      rby: '1º Ginásio (Pedra). Depois de pegar HM01 Cut, volte aos fundos do Museu para pegar o Old Amber e revivê-lo como Aerodactyl em Cinnabar Island.',
    },
  },
  {
    id: 'viridian-forest',
    name: 'Viridian Forest',
    shortLabel: 'Viridian Forest',
    kind: 'landmark',
    x: 222,
    y: 206,
    labelPos: 'left',
    description: 'Floresta fechada com insetos, antídotos e Pikachu selvagem.',
    aliases: ['viridian forest', 'floresta viridian', 'floresta'],
    chapterNumbers: { frlg: ['02'], rby: ['02'] },
    locationKeywords: ['viridian forest', 'pikachu', 'caterpie', 'weedle'],
  },
  {
    id: 'route-2',
    name: 'Rota 2',
    shortLabel: 'Rota 2',
    kind: 'route',
    x: 222,
    y: 274,
    labelPos: 'left',
    description: 'Corredor que une Viridian a Pewter e à saída oeste da Diglett’s Cave.',
    aliases: ['rota 2', 'route 2'],
    chapterNumbers: { frlg: ['02', '04'], rby: ['02', '04'] },
    locationKeywords: ['rota 2', 'route 2'],
    highlights: {
      frlg: 'Com Cut, libera a passagem leste para pegar HM05 Flash (ajudante de Oak).',
      rby: 'Acesso leste à casa do ajudante do Prof. Oak (HM05 Flash) e Mr. Mime.',
    },
  },
  {
    id: 'viridian',
    name: 'Viridian City',
    shortLabel: 'Viridian City',
    kind: 'gym',
    x: 222,
    y: 342,
    labelPos: 'left',
    description: 'Primeira cidade visitada (Oak’s Parcel) e sede do 8º Ginásio.',
    aliases: ['viridian', 'viridian city', 'giovanni', 'oak parcel'],
    chapterNumbers: { frlg: ['01', '10'], rby: ['01', '10'] },
    locationKeywords: ['viridian'],
    highlights: {
      frlg: 'Pegue o Oak’s Parcel no início e volte após a 7ª insígnia para enfrentar Giovanni.',
      rby: 'Retorne com 7 insígnias para desafiar Giovanni no 8º Ginásio (Terra).',
    },
  },
  {
    id: 'route-1',
    name: 'Rota 1',
    shortLabel: 'Rota 1',
    kind: 'route',
    x: 222,
    y: 412,
    labelPos: 'left',
    description: 'Primeira trilha selvagem da aventura entre Pallet e Viridian.',
    aliases: ['rota 1', 'route 1'],
    chapterNumbers: { frlg: ['01'], rby: ['01'] },
    locationKeywords: ['rota 1', 'route 1', 'pidgey', 'rattata'],
  },
  {
    id: 'pallet',
    name: 'Pallet Town',
    shortLabel: 'Pallet Town',
    kind: 'city',
    x: 222,
    y: 474,
    labelPos: 'left',
    description: 'Cidade natal com o laboratório do Prof. Oak e ponto de partida.',
    aliases: ['pallet', 'pallet town', 'oak', 'inicial'],
    chapterNumbers: { frlg: ['01'], rby: ['01'] },
    locationKeywords: ['pallet'],
  },
  {
    id: 'cinnabar',
    name: 'Cinnabar Island',
    shortLabel: 'Cinnabar Island',
    kind: 'gym',
    x: 222,
    y: 546,
    labelPos: 'bottom',
    description: 'Ilha vulcânica com Pokémon Mansion, laboratório de fósseis e 7º Ginásio.',
    aliases: ['cinnabar', 'cinnabar island', 'blaine', 'mansion', 'fosseis'],
    chapterNumbers: { frlg: ['09'], rby: ['09'] },
    locationKeywords: ['cinnabar', 'mansion', 'omanyte', 'kabuto', 'aerodactyl'],
    highlights: {
      frlg: 'Recupere a Secret Key na Pokémon Mansion para abrir o Ginásio de Blaine (Fogo).',
      rby: 'Reviva Helix/Dome Fossil e Old Amber no laboratório e desafie Blaine.',
    },
  },

  // North Route Corridor (Pewter -> Mt. Moon -> Cerulean -> Power Plant)
  {
    id: 'route-3',
    name: 'Rota 3',
    shortLabel: 'Rota 3',
    kind: 'route',
    x: 306,
    y: 132,
    labelPos: 'bottom',
    description: 'Encosta rochosa cheia de treinadores no caminho de Pewter até o Mt. Moon.',
    aliases: ['rota 3', 'route 3'],
    chapterNumbers: { frlg: ['03'], rby: ['03'] },
    locationKeywords: ['rota 3', 'route 3', 'jigglypuff', 'nidoran'],
  },
  {
    id: 'mt-moon',
    name: 'Mt. Moon',
    shortLabel: 'Mt. Moon',
    kind: 'landmark',
    x: 382,
    y: 132,
    labelPos: 'top',
    description: 'Caverna entre Pewter e Cerulean com Team Rocket, Moon Stones e fósseis.',
    aliases: ['mt moon', 'monte lua', 'moon', 'fossil'],
    chapterNumbers: { frlg: ['03'], rby: ['03'] },
    locationKeywords: ['mt. moon', 'mt moon', 'clefairy', 'paras', 'zubat'],
    highlights: {
      frlg: 'Encontre 2 Moon Stones e escolha entre Helix Fossil ou Dome Fossil na saída.',
      rby: 'Colete as Moon Stones e enfrente o Super Nerd pelos fósseis.',
    },
  },
  {
    id: 'route-4',
    name: 'Rota 4',
    shortLabel: 'Rota 4',
    kind: 'route',
    x: 454,
    y: 132,
    labelPos: 'bottom',
    description: 'Saída leste do Mt. Moon até Cerulean City (vendedor do Magikarp).',
    aliases: ['rota 4', 'route 4', 'magikarp'],
    chapterNumbers: { frlg: ['03'], rby: ['03'] },
    locationKeywords: ['rota 4', 'route 4', 'magikarp', 'ekans'],
  },
  {
    id: 'cerulean-cave',
    name: 'Cerulean Cave',
    shortLabel: 'Cerulean Cave',
    kind: 'landmark',
    x: 446,
    y: 66,
    labelPos: 'top',
    description: 'Caverna final ao noroeste de Cerulean onde aguarda Mewtwo.',
    aliases: ['cerulean cave', 'mewtwo', 'unknown dungeon'],
    chapterNumbers: { frlg: ['12'], rby: ['11'] },
    locationKeywords: ['cerulean cave', 'mewtwo'],
    highlights: {
      frlg: 'Libera apenas após o Hall da Fama e a missão da Ruby/Sapphire nas Ilhas Sevii.',
      rby: 'Libera logo após derrotar o Campeão na Liga Pokémon.',
    },
  },
  {
    id: 'cerulean',
    name: 'Cerulean City',
    shortLabel: 'Cerulean City',
    kind: 'gym',
    x: 525,
    y: 132,
    labelPos: 'top',
    description: 'Cidade aquática com o 2º Ginásio (Misty) e loja de bicicletas.',
    aliases: ['cerulean', 'cerulean city', 'misty', 'bicicleta'],
    chapterNumbers: { frlg: ['03'], rby: ['03'] },
    locationKeywords: ['cerulean'],
    highlights: {
      frlg: 'Cruze a Nugget Bridge (Rotas 24–25) antes ou depois de desafiar Misty.',
      rby: 'Suba ao norte para enfrentar o Rival, a Nugget Bridge e visitar Bill.',
    },
  },
  {
    id: 'route-24-25',
    name: 'Rotas 24 e 25',
    shortLabel: 'Rotas 24–25',
    kind: 'route',
    x: 590,
    y: 66,
    labelPos: 'right',
    description: 'Nugget Bridge ao norte de Cerulean e casa do Bill (S.S. Ticket).',
    aliases: ['rota 24', 'rota 25', 'rotas 24 25', 'nugget bridge', 'bill'],
    chapterNumbers: { frlg: ['03'], rby: ['03'] },
    locationKeywords: ['rota 24', 'rota 25', 'rotas 4–25', 'abra', 'oddish'],
    highlights: {
      frlg: 'Vença os 5 treinadores da ponte e ajude Bill para pegar o S.S. Ticket.',
      rby: 'Nugget Bridge + laboratório de Bill para liberar o S.S. Anne em Vermilion.',
    },
  },
  {
    id: 'route-9',
    name: 'Rotas 9 e 10',
    shortLabel: 'Rotas 9–10',
    kind: 'route',
    x: 610,
    y: 132,
    labelPos: 'top',
    description: 'Estrada leste (com Cut) levando ao Rock Tunnel e à Power Plant.',
    aliases: ['rota 9', 'rota 10', 'route 9', 'route 10'],
    chapterNumbers: { frlg: ['05', '10'], rby: ['05', '10'] },
    locationKeywords: ['rota 9', 'rota 10', 'rotas 5–18', 'voltorb'],
  },
  {
    id: 'power-plant',
    name: 'Power Plant',
    shortLabel: 'Power Plant',
    kind: 'landmark',
    x: 690,
    y: 158,
    labelPos: 'top',
    description: 'Usina elétrica acessada com Surf ao sul da Rota 10 (lar de Zapdos).',
    aliases: ['power plant', 'usina', 'zapdos'],
    chapterNumbers: { frlg: ['10'], rby: ['10'] },
    locationKeywords: ['power plant', 'zapdos', 'magnemite', 'electabuzz'],
  },

  // Center Axis (Celadon <-> Saffron <-> Lavender)
  {
    id: 'route-5',
    name: 'Rota 5',
    shortLabel: 'Rota 5',
    kind: 'route',
    x: 525,
    y: 206,
    labelPos: 'right',
    description: 'Ligação sul de Cerulean com passagem subterrânea sob Saffron City.',
    aliases: ['rota 5', 'route 5', 'underground path'],
    chapterNumbers: { frlg: ['04'], rby: ['04'] },
    locationKeywords: ['rota 5', 'rotas 5–18', 'meowth'],
  },
  {
    id: 'rock-tunnel',
    name: 'Rock Tunnel',
    shortLabel: 'Rock Tunnel',
    kind: 'landmark',
    x: 648,
    y: 206,
    labelPos: 'right',
    description: 'Túnel escuro ligando a Rota 10 a Lavender Town (Flash recomendado).',
    aliases: ['rock tunnel', 'tunel da rocha'],
    chapterNumbers: { frlg: ['05'], rby: ['05'] },
    locationKeywords: ['rock tunnel', 'onix', 'machop'],
  },
  {
    id: 'celadon',
    name: 'Celadon City',
    shortLabel: 'Celadon City',
    kind: 'gym',
    x: 398,
    y: 278,
    labelPos: 'top',
    description: 'Grande metrópole com Department Store, Game Corner, Eevee e Erika.',
    aliases: ['celadon', 'celadon city', 'erika', 'game corner', 'rocket hideout', 'eevee'],
    chapterNumbers: { frlg: ['05', '06'], rby: ['05', '06'] },
    locationKeywords: ['celadon', 'eevee', 'porygon'],
    highlights: {
      frlg: '4º Ginásio (Planta) + Esconderijo Rocket sob o Game Corner (Silph Scope).',
      rby: 'Pegue Eevee nos fundos da mansão, vença Erika e limpe o Hideout Rocket.',
    },
  },
  {
    id: 'route-7',
    name: 'Rota 7',
    shortLabel: 'Rota 7',
    kind: 'route',
    x: 462,
    y: 278,
    labelPos: 'top',
    description: 'Trecho curto entre Celadon e Saffron com passagem subterrânea a Lavender.',
    aliases: ['rota 7', 'route 7'],
    chapterNumbers: { frlg: ['05', '08'], rby: ['05', '08'] },
    locationKeywords: ['rota 7', 'growlithe', 'rotas 5–18'],
  },
  {
    id: 'saffron',
    name: 'Saffron City',
    shortLabel: 'Saffron City',
    kind: 'gym',
    x: 525,
    y: 278,
    labelPos: 'top',
    description: 'Coração de Kanto com Silph Co., Fighting Dojo e 6º Ginásio (Sabrina).',
    aliases: ['saffron', 'saffron city', 'sabrina', 'silph', 'dojo', 'fighting dojo'],
    chapterNumbers: { frlg: ['08'], rby: ['08'] },
    locationKeywords: ['saffron', 'lapras', 'hitmonlee', 'hitmonchan'],
    highlights: {
      frlg: 'Exige chá/bebida para liberar os guardas. Garante Lapras e Hitmonlee/Hitmonchan.',
      rby: 'Entregue uma bebida da loja de Celadon ao guarda para acessar Silph Co. e Sabrina.',
    },
  },
  {
    id: 'route-8',
    name: 'Rota 8',
    shortLabel: 'Rota 8',
    kind: 'route',
    x: 588,
    y: 278,
    labelPos: 'top',
    description: 'Estrada ligando Lavender a Saffron e à passagem subterrânea oeste.',
    aliases: ['rota 8', 'route 8'],
    chapterNumbers: { frlg: ['05'], rby: ['05'] },
    locationKeywords: ['rota 8', 'growlithe', 'rotas 5–18'],
  },
  {
    id: 'lavender',
    name: 'Lavender Town',
    shortLabel: 'Lavender Town',
    kind: 'landmark',
    x: 648,
    y: 278,
    labelPos: 'right',
    description: 'Vila da Pokémon Tower onde o Silph Scope revela fantasmas e Mr. Fuji.',
    aliases: ['lavender', 'lavender town', 'pokemon tower', 'torre', 'mr fuji', 'flute'],
    chapterNumbers: { frlg: ['05', '06'], rby: ['05', '06'] },
    locationKeywords: ['pokemon tower', 'lavender', 'gastly', 'cubone'],
    highlights: {
      frlg: 'Resgate Mr. Fuji no topo da Pokémon Tower para receber a Poké Flute.',
      rby: 'Use o Silph Scope do Game Corner para concluir a torre e ganhar a Poké Flute.',
    },
  },

  // South-Central Corridor (Diglett's Cave, Vermilion, Routes 11-18)
  {
    id: 'digletts-cave',
    name: 'Diglett’s Cave',
    shortLabel: 'Diglett’s Cave',
    kind: 'landmark',
    x: 312,
    y: 342,
    labelPos: 'bottom',
    description: 'Atalho subterrâneo entre a Rota 11 (Vermilion) e a Rota 2 (Pewter).',
    aliases: ['diglett', 'diglett cave', 'digletts cave', 'caverna diglett'],
    chapterNumbers: { frlg: ['04'], rby: ['04'] },
    locationKeywords: ['diglett', 'dugtrio'],
  },
  {
    id: 'route-6',
    name: 'Rota 6',
    shortLabel: 'Rota 6',
    kind: 'route',
    x: 525,
    y: 342,
    labelPos: 'right',
    description: 'Descida final da passagem subterrânea até o porto de Vermilion.',
    aliases: ['rota 6', 'route 6'],
    chapterNumbers: { frlg: ['04'], rby: ['04'] },
    locationKeywords: ['rota 6', 'rotas 5–18', 'drowzee'],
  },
  {
    id: 'vermilion',
    name: 'Vermilion City',
    shortLabel: 'Vermilion City',
    kind: 'gym',
    x: 525,
    y: 402,
    labelPos: 'bottom',
    description: 'Cidade portuária do S.S. Anne (HM01 Cut) e do 3º Ginásio (Lt. Surge).',
    aliases: ['vermilion', 'vermilion city', 'lt surge', 'surge', 'ss anne', 'porto'],
    chapterNumbers: { frlg: ['04'], rby: ['04'] },
    locationKeywords: ['vermilion'],
    highlights: {
      frlg: 'Pegue HM01 Cut no S.S. Anne para cortar o arbusto do Ginásio. Porto também vai às Sevii.',
      rby: 'Obtenha HM01 Cut no S.S. Anne e desafie Lt. Surge (Elétrico).',
    },
  },
  {
    id: 'route-11',
    name: 'Rota 11',
    shortLabel: 'Rota 11',
    kind: 'route',
    x: 594,
    y: 402,
    labelPos: 'bottom',
    description: 'Rota a leste de Vermilion com a entrada sul da Diglett’s Cave.',
    aliases: ['rota 11', 'route 11'],
    chapterNumbers: { frlg: ['04'], rby: ['04'] },
    locationKeywords: ['rota 11', 'drowzee'],
  },
  {
    id: 'route-12-13',
    name: 'Rotas 12 e 13',
    shortLabel: 'Rotas 12–13',
    kind: 'route',
    x: 658,
    y: 362,
    labelPos: 'right',
    description: 'Silence Bridge ao sul de Lavender, lar do Snorlax e da Super Rod.',
    aliases: ['rota 12', 'rota 13', 'rotas 12 13', 'silence bridge', 'snorlax'],
    chapterNumbers: { frlg: ['06', '07'], rby: ['06', '07'] },
    locationKeywords: ['snorlax', 'rotas 5–18', 'rota 12'],
  },
  {
    id: 'route-14-15',
    name: 'Rotas 14 e 15',
    shortLabel: 'Rotas 14–15',
    kind: 'route',
    x: 604,
    y: 482,
    labelPos: 'bottom',
    description: 'Trecho costeiro de treinadores levando ao portão leste de Fuchsia City.',
    aliases: ['rota 14', 'rota 15', 'rotas 14 15'],
    chapterNumbers: { frlg: ['07'], rby: ['07'] },
    locationKeywords: ['rota 14', 'rota 15', 'ditto', 'venonat'],
  },
  {
    id: 'cycling-road',
    name: 'Cycling Road (Rotas 16–18)',
    shortLabel: 'Rotas 16–18',
    kind: 'route',
    x: 398,
    y: 412,
    labelPos: 'left',
    description: 'Ciclovia expressa ligando Celadon (via Snorlax da Rota 16) até Fuchsia.',
    aliases: ['rota 16', 'rota 17', 'rota 18', 'cycling road', 'ciclovia', 'snorlax'],
    chapterNumbers: { frlg: ['06', '07'], rby: ['06', '07'] },
    locationKeywords: ['snorlax', 'doduo', 'rota 16', 'rota 17', 'rota 18'],
  },

  // South Coast (Fuchsia -> Seafoam -> Cinnabar)
  {
    id: 'safari-zone',
    name: 'Safari Zone',
    shortLabel: 'Safari Zone',
    kind: 'landmark',
    x: 478,
    y: 434,
    labelPos: 'left',
    description: 'Reserva especial em Fuchsia com HM03 Surf e os Gold Teeth (Strength).',
    aliases: ['safari', 'safari zone', 'zona safari', 'surf', 'strength'],
    chapterNumbers: { frlg: ['07'], rby: ['07'] },
    locationKeywords: ['safari', 'chansey', 'tauros', 'kangaskhan', 'scyther', 'dratini'],
  },
  {
    id: 'fuchsia',
    name: 'Fuchsia City',
    shortLabel: 'Fuchsia City',
    kind: 'gym',
    x: 478,
    y: 488,
    labelPos: 'left',
    description: 'Cidade da Safari Zone e sede do 5º Ginásio (Koga — Venenoso).',
    aliases: ['fuchsia', 'fuchsia city', 'koga', 'safari'],
    chapterNumbers: { frlg: ['07'], rby: ['07'] },
    locationKeywords: ['fuchsia', 'safari'],
    highlights: {
      frlg: 'Garanta HM03 Surf e HM04 Strength na cidade antes de navegar para Cinnabar.',
      rby: 'Consiga Surf e Strength via Safari Zone e vença Koga (Soul Badge).',
    },
  },
  {
    id: 'route-19-20',
    name: 'Rotas 19 e 20',
    shortLabel: 'Rotas 19–20',
    kind: 'route',
    x: 478,
    y: 546,
    labelPos: 'bottom',
    description: 'Trecho marítimo (Surf) saindo de Fuchsia até as Seafoam Islands e Cinnabar.',
    aliases: ['rota 19', 'rota 20', 'rotas 19 20'],
    chapterNumbers: { frlg: ['09'], rby: ['09'] },
    locationKeywords: ['tentacool', 'seafoam'],
  },
  {
    id: 'seafoam',
    name: 'Seafoam Islands',
    shortLabel: 'Seafoam Islands',
    kind: 'landmark',
    x: 350,
    y: 546,
    labelPos: 'bottom',
    description: 'Ilhas glaciais entre Fuchsia e Cinnabar (lar do lendário Articuno).',
    aliases: ['seafoam', 'seafoam islands', 'articuno', 'gelo'],
    chapterNumbers: { frlg: ['09'], rby: ['09'] },
    locationKeywords: ['seafoam', 'articuno', 'seel'],
  },

  // Sevii Islands Inset (FRLG only)
  {
    id: 'sevii-1',
    name: 'One Island & Mt. Ember',
    shortLabel: 'One Island',
    kind: 'island',
    x: 810,
    y: 122,
    labelPos: 'bottom',
    description: 'Base da rede de PC do Celio e acesso ao Mt. Ember (Moltres e Ruby).',
    aliases: ['one island', 'ilha 1', 'mt ember', 'sevii', 'moltres', 'ruby'],
    chapterNumbers: { frlg: ['09', '12'], rby: [] },
    locationKeywords: ['sevii', 'moltres', 'ponyta'],
    seviiOnly: true,
  },
  {
    id: 'sevii-2',
    name: 'Two Island',
    shortLabel: 'Two Island',
    kind: 'island',
    x: 892,
    y: 170,
    labelPos: 'bottom',
    description: 'Ilha do Move Relearner e do resgate de Lostelle (Joyful Game Corner).',
    aliases: ['two island', 'ilha 2', 'sevii', 'lostelle'],
    chapterNumbers: { frlg: ['09', '12'], rby: [] },
    locationKeywords: ['sevii'],
    seviiOnly: true,
  },
  {
    id: 'sevii-3',
    name: 'Three Island',
    shortLabel: 'Three Island',
    kind: 'island',
    x: 810,
    y: 228,
    labelPos: 'bottom',
    description: 'Berry Forest e evento com motoqueiros na ponte antes de retornar a Kanto.',
    aliases: ['three island', 'ilha 3', 'berry forest', 'hypno', 'sevii'],
    chapterNumbers: { frlg: ['09', '12'], rby: [] },
    locationKeywords: ['sevii', 'hypno', 'dunsparce'],
    seviiOnly: true,
  },
  {
    id: 'sevii-4',
    name: 'Four Island',
    shortLabel: 'Four Island',
    kind: 'island',
    x: 892,
    y: 298,
    labelPos: 'bottom',
    description: 'Icefall Cave (HM07 Waterfall) e Day Care de cruzamento de Pokémon.',
    aliases: ['four island', 'ilha 4', 'icefall cave', 'sevii'],
    chapterNumbers: { frlg: ['12'], rby: [] },
    locationKeywords: ['sevii', 'swinub', 'delibird'],
    seviiOnly: true,
  },
  {
    id: 'sevii-5',
    name: 'Five Island',
    shortLabel: 'Five Island',
    kind: 'island',
    x: 810,
    y: 362,
    labelPos: 'bottom',
    description: 'Rocket Warehouse, Memorial Pillar e ovo de Togepi no Water Labyrinth.',
    aliases: ['five island', 'ilha 5', 'rocket warehouse', 'togepi', 'sevii'],
    chapterNumbers: { frlg: ['12'], rby: [] },
    locationKeywords: ['sevii', 'togepi', 'hoppip', 'sentret'],
    seviiOnly: true,
  },
  {
    id: 'sevii-6',
    name: 'Six Island',
    shortLabel: 'Six Island',
    kind: 'island',
    x: 892,
    y: 432,
    labelPos: 'bottom',
    description: 'Dotted Hole (Sapphire), Pattern Bush (Heracross) e Ruin Valley.',
    aliases: ['six island', 'ilha 6', 'dotted hole', 'pattern bush', 'sapphire', 'sevii'],
    chapterNumbers: { frlg: ['12'], rby: [] },
    locationKeywords: ['sevii', 'heracross', 'wooper', 'slugma'],
    seviiOnly: true,
  },
  {
    id: 'sevii-7',
    name: 'Seven Island',
    shortLabel: 'Seven Island',
    kind: 'island',
    x: 810,
    y: 496,
    labelPos: 'bottom',
    description: 'Trainer Tower, Sevault Canyon e Tanoby Ruins (Unown).',
    aliases: ['seven island', 'ilha 7', 'tanoby', 'trainer tower', 'sevii'],
    chapterNumbers: { frlg: ['12'], rby: [] },
    locationKeywords: ['sevii'],
    seviiOnly: true,
  },
];

export const KANTO_MAP_EDGES: RegionMapEdge[] = [
  // League spine
  { id: 'e-r22-r23', from: 'route-22', to: 'route-23', kind: 'land', via: [[84, 342]] },
  { id: 'e-r23-vr', from: 'route-23', to: 'victory-road', kind: 'cave' },
  { id: 'e-vr-indigo', from: 'victory-road', to: 'indigo-plateau', kind: 'land' },

  // West spine
  { id: 'e-pallet-r1', from: 'pallet', to: 'route-1', kind: 'land' },
  { id: 'e-r1-viridian', from: 'route-1', to: 'viridian', kind: 'land' },
  { id: 'e-viridian-r22', from: 'viridian', to: 'route-22', kind: 'land' },
  { id: 'e-viridian-r2', from: 'viridian', to: 'route-2', kind: 'land' },
  { id: 'e-r2-vforest', from: 'route-2', to: 'viridian-forest', kind: 'land' },
  { id: 'e-vforest-pewter', from: 'viridian-forest', to: 'pewter', kind: 'land' },
  { id: 'e-pallet-cinnabar', from: 'pallet', to: 'cinnabar', kind: 'water', label: 'Rota 21' },

  // North corridor
  { id: 'e-pewter-r3', from: 'pewter', to: 'route-3', kind: 'land' },
  { id: 'e-r3-mtmoon', from: 'route-3', to: 'mt-moon', kind: 'cave' },
  { id: 'e-mtmoon-r4', from: 'mt-moon', to: 'route-4', kind: 'cave' },
  { id: 'e-r4-cerulean', from: 'route-4', to: 'cerulean', kind: 'land' },
  { id: 'e-cerulean-ccave', from: 'cerulean', to: 'cerulean-cave', kind: 'water', via: [[446, 100]] },
  { id: 'e-cerulean-r2425', from: 'cerulean', to: 'route-24-25', kind: 'land', via: [[525, 66]] },
  { id: 'e-cerulean-r9', from: 'cerulean', to: 'route-9', kind: 'land' },
  { id: 'e-r9-powerplant', from: 'route-9', to: 'power-plant', kind: 'water', via: [[690, 132]] },
  { id: 'e-r9-rocktunnel', from: 'route-9', to: 'rock-tunnel', kind: 'cave', via: [[648, 132]] },
  { id: 'e-rocktunnel-lavender', from: 'rock-tunnel', to: 'lavender', kind: 'cave' },

  // Center & vertical Saffron spine
  { id: 'e-cerulean-r5', from: 'cerulean', to: 'route-5', kind: 'land' },
  { id: 'e-r5-saffron', from: 'route-5', to: 'saffron', kind: 'land' },
  { id: 'e-saffron-r6', from: 'saffron', to: 'route-6', kind: 'land' },
  { id: 'e-r6-vermilion', from: 'route-6', to: 'vermilion', kind: 'land' },
  { id: 'e-celadon-r7', from: 'celadon', to: 'route-7', kind: 'land' },
  { id: 'e-r7-saffron', from: 'route-7', to: 'saffron', kind: 'land' },
  { id: 'e-saffron-r8', from: 'saffron', to: 'route-8', kind: 'land' },
  { id: 'e-r8-lavender', from: 'route-8', to: 'lavender', kind: 'land' },

  // Diglett shortcut
  { id: 'e-r2-diglett', from: 'route-2', to: 'digletts-cave', kind: 'cave', via: [[268, 274], [268, 342]] },
  { id: 'e-diglett-r11', from: 'digletts-cave', to: 'route-11', kind: 'cave', via: [[355, 342], [355, 370], [594, 370]] },

  // East & south corridors
  { id: 'e-vermilion-r11', from: 'vermilion', to: 'route-11', kind: 'land' },
  { id: 'e-lavender-r1213', from: 'lavender', to: 'route-12-13', kind: 'land', via: [[658, 320]] },
  { id: 'e-r11-r1213', from: 'route-11', to: 'route-12-13', kind: 'land', via: [[658, 402]] },
  { id: 'e-r1213-r1415', from: 'route-12-13', to: 'route-14-15', kind: 'land', via: [[658, 482]] },
  { id: 'e-r1415-fuchsia', from: 'route-14-15', to: 'fuchsia', kind: 'land', via: [[540, 482]] },
  { id: 'e-celadon-cycling', from: 'celadon', to: 'cycling-road', kind: 'land' },
  { id: 'e-cycling-fuchsia', from: 'cycling-road', to: 'fuchsia', kind: 'land', via: [[398, 488]] },
  { id: 'e-fuchsia-safari', from: 'fuchsia', to: 'safari-zone', kind: 'land' },

  // Sea routes
  { id: 'e-fuchsia-r1920', from: 'fuchsia', to: 'route-19-20', kind: 'water' },
  { id: 'e-r1920-seafoam', from: 'route-19-20', to: 'seafoam', kind: 'water' },
  { id: 'e-seafoam-cinnabar', from: 'seafoam', to: 'cinnabar', kind: 'water' },

  // Sevii ferry links (FRLG only)
  { id: 'e-vermilion-sevii1', from: 'vermilion', to: 'sevii-1', kind: 'ferry', via: [[738, 402], [738, 122]], seviiOnly: true },
  { id: 'e-sevii-1-2', from: 'sevii-1', to: 'sevii-2', kind: 'ferry', seviiOnly: true },
  { id: 'e-sevii-2-3', from: 'sevii-2', to: 'sevii-3', kind: 'ferry', seviiOnly: true },
  { id: 'e-sevii-3-4', from: 'sevii-3', to: 'sevii-4', kind: 'ferry', seviiOnly: true },
  { id: 'e-sevii-4-5', from: 'sevii-4', to: 'sevii-5', kind: 'ferry', seviiOnly: true },
  { id: 'e-sevii-5-6', from: 'sevii-5', to: 'sevii-6', kind: 'ferry', seviiOnly: true },
  { id: 'e-sevii-6-7', from: 'sevii-6', to: 'sevii-7', kind: 'ferry', seviiOnly: true },
];

export const KANTO_CHAPTER_SEQUENCES: Record<string, ChapterRouteSequence> = {
  '01': {
    trail: ['pallet', 'route-1', 'viridian', 'pallet'],
    focusNodeId: 'viridian',
    trailLabel: 'Pallet Town → Rota 1 → Viridian City → Pallet Town',
  },
  '02': {
    trail: ['viridian', 'route-22', 'viridian', 'route-2', 'viridian-forest', 'pewter'],
    focusNodeId: 'pewter',
    trailLabel: 'Viridian → Rota 22 → Viridian Forest → Pewter City',
  },
  '03': {
    trail: ['pewter', 'route-3', 'mt-moon', 'route-4', 'cerulean', 'route-24-25'],
    focusNodeId: 'cerulean',
    trailLabel: 'Rota 3 → Mt. Moon → Rota 4 → Cerulean City → Rotas 24–25',
  },
  '04': {
    trail: ['cerulean', 'route-5', 'route-6', 'vermilion', 'route-11', 'digletts-cave', 'route-2'],
    focusNodeId: 'vermilion',
    trailLabel: 'Cerulean → Rotas 5–6 → Vermilion City → Diglett’s Cave',
  },
  '05': {
    trail: ['cerulean', 'route-9', 'rock-tunnel', 'lavender', 'route-8', 'route-7', 'celadon'],
    focusNodeId: 'celadon',
    trailLabel: 'Cerulean → Rotas 9–10 → Rock Tunnel → Lavender → Celadon City',
  },
  '06': {
    trail: ['celadon', 'route-7', 'route-8', 'lavender', 'route-12-13'],
    focusNodeId: 'lavender',
    trailLabel: 'Celadon (Hideout) → Pokémon Tower (Lavender) → Snorlax',
  },
  '07': {
    trail: ['celadon', 'cycling-road', 'fuchsia', 'safari-zone'],
    focusNodeId: 'fuchsia',
    trailLabel: 'Celadon → Rotas 16–18 (ou 12–15) → Fuchsia City → Safari Zone',
  },
  '08': {
    trail: ['celadon', 'route-7', 'saffron'],
    focusNodeId: 'saffron',
    trailLabel: 'Rota 7 (bebida) → Saffron City (Silph Co. e Sabrina)',
  },
  '09': {
    trail: ['fuchsia', 'route-19-20', 'seafoam', 'cinnabar', 'pallet'],
    focusNodeId: 'cinnabar',
    trailLabel: 'Fuchsia → Rotas 19–20 → Seafoam Islands → Cinnabar Island',
  },
  '10': {
    trail: ['route-9', 'power-plant', 'cinnabar', 'pallet', 'route-1', 'viridian'],
    focusNodeId: 'viridian',
    trailLabel: 'Power Plant (Zapdos) → Rota 21 → Viridian City (8º Ginásio)',
  },
  '11': {
    trail: ['viridian', 'route-22', 'route-23', 'victory-road', 'indigo-plateau'],
    focusNodeId: 'indigo-plateau',
    trailLabel: 'Rota 22 → Rota 23 → Victory Road → Indigo Plateau',
  },
  '12': {
    trail: ['vermilion', 'sevii-1', 'sevii-4', 'sevii-5', 'sevii-6', 'sevii-7', 'cerulean-cave'],
    focusNodeId: 'sevii-1',
    trailLabel: 'Ilhas Sevii (1–7) → Cerulean Cave (Mewtwo)',
  },
};

export function findKantoNodeByQuery(
  query: string,
  gameId: string
): RegionMapNode | null {
  const clean = normalizeMapText(query);
  if (clean.length < 2) return null;

  const isFrlg = isFrlgGame(gameId);
  const candidates = KANTO_MAP_NODES.filter((n) => isFrlg || !n.seviiOnly);

  // Exact match on alias or name first
  for (const node of candidates) {
    const normName = normalizeMapText(node.name);
    if (normName === clean || node.aliases.some((a) => normalizeMapText(a) === clean)) {
      return node;
    }
  }

  // Partial match favoring shorter/more specific labels
  const matches = candidates.filter((node) => {
    const normName = normalizeMapText(node.name);
    return (
      normName.includes(clean) ||
      clean.includes(normName) ||
      node.aliases.some((a) => {
        const na = normalizeMapText(a);
        return na.includes(clean) || (na.length >= 4 && clean.includes(na));
      })
    );
  });

  if (matches.length === 0) return null;
  matches.sort((a, b) => a.name.length - b.name.length);
  return matches[0];
}

export function getEdgeBetween(
  edgeList: RegionMapEdge[],
  a: string,
  b: string
): RegionMapEdge | null {
  return (
    edgeList.find(
      (e) => (e.from === a && e.to === b) || (e.from === b && e.to === a)
    ) ?? null
  );
}

/**
 * Computes a short readable approach path ending at the target node using BFS
 * from the previous town/hub in the chapter trail (or Pewter/Pallet fallback).
 */
export function getPathToNode(
  targetNodeId: string,
  gameId: string
): { trail: string[]; trailLabel: string } {
  const isFrlg = isFrlgGame(gameId);
  const node = KANTO_MAP_NODES.find((n) => n.id === targetNodeId);
  if (!node) return { trail: [], trailLabel: '' };

  const chapterNum = isFrlg
    ? node.chapterNumbers.frlg[0]
    : node.chapterNumbers.rby[0];

  if (chapterNum && KANTO_CHAPTER_SEQUENCES[chapterNum]) {
    const seq = KANTO_CHAPTER_SEQUENCES[chapterNum];
    if (seq.trail.includes(targetNodeId)) {
      const uniqueTrail = seq.trail.filter((id) => {
        const n = KANTO_MAP_NODES.find((item) => item.id === id);
        return n && (isFrlg || !n.seviiOnly);
      });
      return {
        trail: uniqueTrail,
        trailLabel: seq.trailLabel,
      };
    }
  }

  return {
    trail: [targetNodeId],
    trailLabel: node.name,
  };
}
