/**
 * [DESATIVADO / NÃO UTILIZADO NO MOMENTO]
 * Dados declarativos das plantas locais de Kanto ("Ver planta do local").
 * Desconectado de `components/KantoMapPanel.tsx` para manter ativo apenas o mapa
 * esquemático com a rota do capítulo no detonado. Mantido para eventual uso futuro.
 */

export type BlueprintPinKind =
  | 'center'
  | 'mart'
  | 'gym'
  | 'cave'
  | 'landmark'
  | 'item'
  | 'cut'
  | 'exit';

export type BuildingStyle =
  | 'center'
  | 'mart'
  | 'gym'
  | 'house'
  | 'lab'
  | 'museum'
  | 'dept'
  | 'mansion'
  | 'casino'
  | 'tower'
  | 'silph'
  | 'dojo'
  | 'gate'
  | 'cave_mouth'
  | 'ship';

export interface BlueprintZone {
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
  kind: 'ground' | 'plaza' | 'water' | 'grass' | 'mountain' | 'sand' | 'forest' | 'dock' | 'cave_floor';
  label?: string;
}

export interface BlueprintBuilding {
  x: number;
  y: number;
  w: number;
  h: number;
  style: BuildingStyle;
  /** Short facade caption rendered directly on large buildings (optional) */
  tag?: string;
  /** Optional linked pin id so clicking the building selects the pin too */
  pinId?: string;
}

export interface BlueprintRoad {
  points: [number, number][];
  width?: number;
  dashed?: boolean;
  kind?: 'paved' | 'dirt' | 'water_path' | 'tunnel' | 'bridge';
}

export interface BlueprintFence {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  kind?: 'wood' | 'ledge' | 'wall';
}

export interface BlueprintTreeCluster {
  points: [number, number][];
  scale?: number;
  kind?: 'pine' | 'round' | 'palm';
}

export interface BlueprintPin {
  id: string;
  shortLabel: string;
  name: string;
  kind: BlueprintPinKind;
  x: number;
  y: number;
  labelPos: 'top' | 'bottom' | 'left' | 'right';
  description: string;
  versionNote?: {
    frlg?: string;
    rby?: string;
  };
  targetBlueprintId?: string;
  targetPinId?: string;
  regionNodeId?: string;
}

export interface LocalBlueprint {
  nodeId: string;
  title: string;
  orientation: string;
  defaultPinId: string;
  /** Outer biome backdrop filling the whole 640x420 SVG canvas */
  backdrop: 'meadow' | 'coastal' | 'mountain' | 'urban' | 'cavern';
  zones: BlueprintZone[];
  roads: BlueprintRoad[];
  fences?: BlueprintFence[];
  buildings: BlueprintBuilding[];
  trees?: BlueprintTreeCluster[];
  pins: BlueprintPin[];
}

export const BLUEPRINT_VIEWBOX = '0 0 640 420';

export const BLUEPRINT_KIND_LABEL: Record<BlueprintPinKind, string> = {
  center: 'Centro Pokémon',
  mart: 'Poké Mart',
  gym: 'Ginásio',
  cave: 'Caverna / Porto',
  landmark: 'Prédio / Marco',
  item: 'Item / NPC-chave',
  cut: 'Corte (Cut)',
  exit: 'Saída / Rota',
};

function treeRow(
  xStart: number,
  xEnd: number,
  y: number,
  step = 32
): [number, number][] {
  const pts: [number, number][] = [];
  for (let x = xStart; x <= xEnd; x += step) {
    pts.push([x, y]);
  }
  return pts;
}

function treeCol(
  x: number,
  yStart: number,
  yEnd: number,
  step = 32
): [number, number][] {
  const pts: [number, number][] = [];
  for (let y = yStart; y <= yEnd; y += step) {
    pts.push([x, y]);
  }
  return pts;
}

export const KANTO_LOCAL_BLUEPRINTS: Record<string, LocalBlueprint> = {
  pallet: {
    nodeId: 'pallet',
    title: 'Pallet Town',
    orientation:
      'Vila natal cercada de árvores: sua casa (noroeste) e a casa do Rival (nordeste) ficam acima; o Laboratório do Prof. Oak fica ao sudeste, e a saída sul dá direto na Rota 21 (Surf).',
    defaultPinId: 'pallet-lab',
    backdrop: 'coastal',
    zones: [
      { x: 64, y: 42, w: 512, h: 256, rx: 14, kind: 'ground' },
      { x: 64, y: 298, w: 512, h: 98, rx: 8, kind: 'water', label: 'Mar · Rota 21' },
      { x: 108, y: 274, w: 424, h: 26, rx: 4, kind: 'sand' },
      { x: 156, y: 170, w: 94, h: 42, rx: 6, kind: 'grass' },
      { x: 354, y: 174, w: 128, h: 72, rx: 8, kind: 'plaza' },
      { x: 250, y: 224, w: 60, h: 32, rx: 6, kind: 'grass' },
    ],
    roads: [
      { points: [[312, 24], [312, 286]], width: 28, kind: 'dirt' },
      { points: [[196, 152], [418, 152]], width: 20, kind: 'dirt' },
      { points: [[312, 214], [362, 214]], width: 20, kind: 'dirt' },
      { points: [[312, 286], [312, 392]], width: 22, dashed: true, kind: 'water_path' },
    ],
    fences: [
      { x1: 162, y1: 172, x2: 244, y2: 172, kind: 'wood' },
      { x1: 378, y1: 170, x2: 468, y2: 170, kind: 'wood' },
      { x1: 120, y1: 272, x2: 278, y2: 272, kind: 'wood' },
    ],
    buildings: [
      { x: 164, y: 88, w: 72, h: 52, style: 'house', tag: 'CASA', pinId: 'pallet-home' },
      { x: 378, y: 88, w: 72, h: 52, style: 'house', tag: 'RIVAL', pinId: 'pallet-rival' },
      { x: 364, y: 178, w: 108, h: 62, style: 'lab', tag: 'LAB. OAK', pinId: 'pallet-lab' },
    ],
    trees: [
      {
        kind: 'round',
        points: [
          ...treeRow(82, 272, 62, 34),
          ...treeRow(356, 554, 62, 34),
          ...treeCol(82, 96, 260, 34),
          ...treeCol(554, 96, 260, 34),
        ],
      },
    ],
    pins: [
      {
        id: 'pallet-exit-r1',
        shortLabel: 'Norte → Rota 1',
        name: 'Saída Norte (Rota 1)',
        kind: 'exit',
        x: 312,
        y: 34,
        labelPos: 'right',
        description:
          'Trilha inicial para o norte rumo a Viridian City. Prof. Oak te chama aqui antes de escolher o inicial.',
        targetBlueprintId: 'viridian',
        targetPinId: 'viridian-exit-r1',
        regionNodeId: 'route-1',
      },
      {
        id: 'pallet-home',
        shortLabel: 'Sua Casa',
        name: 'Casa do Jogador',
        kind: 'landmark',
        x: 200,
        y: 146,
        labelPos: 'left',
        description:
          'Andar de cima guarda uma Potion gratuita no PC e a mãe recupera o time no andar de baixo.',
      },
      {
        id: 'pallet-rival',
        shortLabel: 'Casa do Rival',
        name: 'Casa do Rival (Town Map)',
        kind: 'item',
        x: 414,
        y: 146,
        labelPos: 'right',
        description:
          'Fale com Daisy após entregar o Oak’s Parcel em Viridian para receber o Town Map gratuitamente.',
      },
      {
        id: 'pallet-lab',
        shortLabel: 'Lab. Prof. Oak',
        name: 'Laboratório do Prof. Oak',
        kind: 'landmark',
        x: 418,
        y: 244,
        labelPos: 'right',
        description:
          'Escolha seu Pokémon inicial, enfrente a 1ª batalha contra o Rival e receba a Pokédex + 5 Poké Balls.',
      },
      {
        id: 'pallet-surf-r21',
        shortLabel: 'Sul → Rota 21 (Surf)',
        name: 'Praia Sul (Rota 21)',
        kind: 'cave',
        x: 312,
        y: 344,
        labelPos: 'right',
        description:
          'Com HM03 Surf (obtida em Fuchsia), desça diretamente daqui até Cinnabar Island.',
        targetBlueprintId: 'cinnabar',
        targetPinId: 'cinnabar-exit-r21',
        regionNodeId: 'cinnabar',
      },
    ],
  },

  viridian: {
    nodeId: 'viridian',
    title: 'Viridian City',
    orientation:
      'Eixo sul–norte entre a Rota 1 e a Rota 2. Poké Mart fica a nordeste do Centro Pokémon; o 8º Ginásio (Giovanni) fica no canto nordeste com um lago à frente, e a saída oeste leva à Rota 22.',
    defaultPinId: 'viridian-mart',
    backdrop: 'meadow',
    zones: [
      { x: 52, y: 40, w: 536, h: 340, rx: 14, kind: 'ground' },
      { x: 256, y: 170, w: 158, h: 120, rx: 8, kind: 'plaza' },
      { x: 140, y: 142, w: 88, h: 52, rx: 6, kind: 'grass' },
      { x: 432, y: 276, w: 84, h: 54, rx: 12, kind: 'water', label: 'Lago' },
      { x: 96, y: 276, w: 108, h: 52, rx: 8, kind: 'grass' },
    ],
    roads: [
      { points: [[312, 24], [312, 396]], width: 28, kind: 'paved' },
      { points: [[28, 224], [478, 224]], width: 22, kind: 'paved' },
      { points: [[456, 126], [456, 224]], width: 20, kind: 'paved' },
      { points: [[154, 120], [312, 120]], width: 16, kind: 'dirt' },
    ],
    fences: [
      { x1: 124, y1: 112, x2: 264, y2: 112, kind: 'ledge' },
      { x1: 364, y1: 262, x2: 518, y2: 262, kind: 'wood' },
    ],
    buildings: [
      { x: 416, y: 74, w: 80, h: 54, style: 'gym', tag: 'GYM 8', pinId: 'viridian-gym' },
      { x: 356, y: 152, w: 56, h: 44, style: 'mart', tag: 'MART', pinId: 'viridian-mart' },
      { x: 230, y: 252, w: 62, h: 46, style: 'center', tag: 'PC', pinId: 'viridian-center' },
      { x: 186, y: 152, w: 58, h: 44, style: 'house', tag: 'ESCOLA', pinId: 'viridian-school' },
      { x: 122, y: 74, w: 52, h: 38, style: 'house', tag: 'NPC' },
    ],
    trees: [
      {
        kind: 'round',
        points: [
          ...treeRow(72, 266, 56, 34),
          ...treeRow(356, 568, 56, 34),
          ...treeRow(72, 266, 366, 34),
          ...treeRow(356, 568, 366, 34),
          ...treeCol(564, 92, 330, 34),
          ...treeCol(72, 92, 192, 34),
          ...treeCol(72, 262, 330, 34),
        ],
      },
    ],
    pins: [
      {
        id: 'viridian-exit-r2',
        shortLabel: 'Norte → Rota 2',
        name: 'Saída Norte (Rota 2 / Viridian Forest)',
        kind: 'exit',
        x: 312,
        y: 34,
        labelPos: 'right',
        description:
          'Caminho até a Viridian Forest e Pewter City (liberado após entregar o Oak’s Parcel).',
        targetBlueprintId: 'route-2',
        targetPinId: 'r2-exit-viridian',
        regionNodeId: 'route-2',
      },
      {
        id: 'viridian-gym',
        shortLabel: '8º Ginásio',
        name: 'Ginásio de Viridian (Giovanni)',
        kind: 'gym',
        x: 456,
        y: 132,
        labelPos: 'right',
        description:
          'Permanece trancado até você conquistar as outras 7 insígnias. Especialidade: Terra.',
      },
      {
        id: 'viridian-mart',
        shortLabel: 'Poké Mart',
        name: 'Poké Mart (Oak’s Parcel)',
        kind: 'mart',
        x: 384,
        y: 202,
        labelPos: 'right',
        description:
          'Na primeira visita o balconista entrega o Oak’s Parcel para levar de volta ao Prof. Oak em Pallet.',
      },
      {
        id: 'viridian-center',
        shortLabel: 'Centro Pokémon',
        name: 'Centro Pokémon',
        kind: 'center',
        x: 261,
        y: 304,
        labelPos: 'left',
        description:
          'Ponto de cura próximo à saída sul e à estrada oeste da Rota 22.',
      },
      {
        id: 'viridian-school',
        shortLabel: 'Escola',
        name: 'Escola de Treinadores',
        kind: 'landmark',
        x: 215,
        y: 202,
        labelPos: 'left',
        description:
          'Explica status de batalha (Paralisia, Veneno, Queimadura) no quadro-negro.',
      },
      {
        id: 'viridian-cut',
        shortLabel: 'Arbusto Cut',
        name: 'Passagem com arbusto de Cut',
        kind: 'cut',
        x: 156,
        y: 120,
        labelPos: 'left',
        description:
          'Caminho alternativo a noroeste bloqueado por arbusto fino (ou NPC de tutorial) levando a um item escondido.',
        versionNote: {
          frlg: 'Ao norte o ancião entrega a Teachy TV após aprender a capturar.',
          rby: 'Use Cut aqui para acessar diretamente o caminho acima do tutorial.',
        },
      },
      {
        id: 'viridian-exit-r22',
        shortLabel: 'Oeste → Rota 22',
        name: 'Saída Oeste (Rota 22 / Liga)',
        kind: 'exit',
        x: 42,
        y: 224,
        labelPos: 'top',
        description:
          'Leva às batalhas contra o Rival e, após 8 insígnias, ao caminho da Liga Pokémon.',
        regionNodeId: 'route-22',
      },
      {
        id: 'viridian-exit-r1',
        shortLabel: 'Sul → Rota 1',
        name: 'Saída Sul (Rota 1 / Pallet Town)',
        kind: 'exit',
        x: 312,
        y: 386,
        labelPos: 'right',
        description: 'Retorno rápido ao laboratório do Prof. Oak em Pallet Town.',
        targetBlueprintId: 'pallet',
        targetPinId: 'pallet-exit-r1',
        regionNodeId: 'pallet',
      },
    ],
  },

  pewter: {
    nodeId: 'pewter',
    title: 'Pewter City',
    orientation:
      'Museu de Ciências ao norte (ala leste com Cut guarda o Old Amber), Ginásio do Brock a oeste, Centro Pokémon ao sul e corredor leste direto para a Rota 3 e Mt. Moon.',
    defaultPinId: 'pewter-gym',
    backdrop: 'mountain',
    zones: [
      { x: 52, y: 40, w: 536, h: 340, rx: 14, kind: 'ground' },
      { x: 118, y: 66, w: 280, h: 86, rx: 8, kind: 'plaza' },
      { x: 120, y: 174, w: 320, h: 116, rx: 8, kind: 'sand' },
      { x: 424, y: 266, w: 122, h: 68, rx: 8, kind: 'grass' },
      { x: 432, y: 66, w: 120, h: 80, rx: 8, kind: 'mountain' },
    ],
    roads: [
      { points: [[280, 210], [280, 396]], width: 26, kind: 'paved' },
      { points: [[112, 210], [608, 210]], width: 24, kind: 'paved' },
      { points: [[212, 134], [212, 210]], width: 18, kind: 'paved' },
      { points: [[346, 134], [346, 210]], width: 16, kind: 'dirt' },
    ],
    fences: [
      { x1: 120, y1: 162, x2: 398, y2: 162, kind: 'wall' },
      { x1: 428, y1: 256, x2: 546, y2: 256, kind: 'wood' },
    ],
    buildings: [
      { x: 152, y: 74, w: 124, h: 56, style: 'museum', tag: 'MUSEU', pinId: 'pewter-museum' },
      { x: 318, y: 80, w: 60, h: 48, style: 'museum', tag: 'ALA E', pinId: 'pewter-cut' },
      { x: 128, y: 176, w: 78, h: 54, style: 'gym', tag: 'GYM 1', pinId: 'pewter-gym' },
      { x: 204, y: 258, w: 62, h: 46, style: 'center', tag: 'PC', pinId: 'pewter-center' },
      { x: 332, y: 250, w: 58, h: 44, style: 'mart', tag: 'MART', pinId: 'pewter-mart' },
      { x: 112, y: 294, w: 56, h: 40, style: 'house', tag: 'CASA' },
    ],
    trees: [
      {
        kind: 'pine',
        points: [
          ...treeRow(72, 236, 366, 34),
          ...treeRow(326, 566, 366, 34),
          ...treeCol(72, 68, 330, 34),
          ...treeCol(566, 68, 174, 34),
          ...treeCol(566, 254, 330, 34),
        ],
      },
    ],
    pins: [
      {
        id: 'pewter-museum',
        shortLabel: 'Museu',
        name: 'Museu de Ciências de Pewter',
        kind: 'landmark',
        x: 212,
        y: 136,
        labelPos: 'top',
        description:
          'Exposição de fósseis e meteoritos. Entrada principal custa $50.',
      },
      {
        id: 'pewter-cut',
        shortLabel: 'Old Amber (Cut)',
        name: 'Ala Leste do Museu (Old Amber)',
        kind: 'cut',
        x: 346,
        y: 136,
        labelPos: 'right',
        description:
          'Retorne com HM01 Cut para cortar o arbusto à direita do museu e pegar o Old Amber (Aerodactyl).',
      },
      {
        id: 'pewter-gym',
        shortLabel: '1º Ginásio',
        name: 'Ginásio de Pewter (Brock)',
        kind: 'gym',
        x: 168,
        y: 234,
        labelPos: 'bottom',
        description:
          'Primeiro líder de Kanto (Pedra). Pokémon de Água, Planta ou Lutador facilitam muito.',
      },
      {
        id: 'pewter-center',
        shortLabel: 'Centro',
        name: 'Centro Pokémon',
        kind: 'center',
        x: 236,
        y: 310,
        labelPos: 'left',
        description:
          'Fica logo à esquerda de quem sobe pela saída norte da Viridian Forest.',
      },
      {
        id: 'pewter-mart',
        shortLabel: 'Mart',
        name: 'Poké Mart',
        kind: 'mart',
        x: 362,
        y: 300,
        labelPos: 'bottom',
        description:
          'Recomendado estocar Poké Balls e Potions aqui antes de encarar a Rota 3 e o Mt. Moon.',
      },
      {
        id: 'pewter-shoes',
        shortLabel: 'Running Shoes',
        name: 'Assistente do Prof. Oak (Saída Leste)',
        kind: 'item',
        x: 472,
        y: 196,
        labelPos: 'top',
        description:
          'Parada rápida na saída leste logo após vencer Brock.',
        versionNote: {
          frlg: 'Entrega os Running Shoes (correr segurando B) ao sair para a Rota 3.',
          rby: 'Em Red/Blue/Yellow você não recebe tênis; o guia local apenas aponta para a Rota 3.',
        },
      },
      {
        id: 'pewter-exit-r2',
        shortLabel: 'Sul → Rota 2',
        name: 'Saída Sul (Viridian Forest / Rota 2)',
        kind: 'exit',
        x: 280,
        y: 386,
        labelPos: 'right',
        description: 'Retorna à Viridian Forest e ao corredor oeste da Rota 2.',
        targetBlueprintId: 'route-2',
        targetPinId: 'r2-exit-pewter',
        regionNodeId: 'route-2',
      },
      {
        id: 'pewter-exit-r3',
        shortLabel: 'Leste → Rota 3',
        name: 'Saída Leste (Rota 3 → Mt. Moon)',
        kind: 'exit',
        x: 594,
        y: 210,
        labelPos: 'top',
        description:
          'Leva diretamente pela encosta da Rota 3 até a entrada do Mt. Moon rumo a Cerulean.',
        regionNodeId: 'mt-moon',
      },
    ],
  },

  cerulean: {
    nodeId: 'cerulean',
    title: 'Cerulean City',
    orientation:
      'Cruzamento completo com água ao noroeste (Cerulean Cave). Ginásio da Misty a nordeste, Bike Shop a sudoeste, casa invadida pela Team Rocket a leste e ponte norte para a Nugget Bridge.',
    defaultPinId: 'cerulean-gym',
    backdrop: 'coastal',
    zones: [
      { x: 52, y: 40, w: 536, h: 340, rx: 14, kind: 'ground' },
      { x: 64, y: 48, w: 176, h: 126, rx: 12, kind: 'water', label: 'Rio · Surf' },
      { x: 256, y: 120, w: 222, h: 112, rx: 8, kind: 'plaza' },
      { x: 432, y: 274, w: 108, h: 68, rx: 8, kind: 'grass' },
    ],
    roads: [
      { points: [[312, 24], [312, 396]], width: 26, kind: 'paved' },
      { points: [[28, 214], [608, 214]], width: 22, kind: 'paved' },
      { points: [[160, 114], [160, 186], [260, 186]], width: 16, dashed: true, kind: 'water_path' },
    ],
    fences: [
      { x1: 110, y1: 184, x2: 240, y2: 184, kind: 'wood' },
      { x1: 356, y1: 116, x2: 526, y2: 116, kind: 'wood' },
    ],
    buildings: [
      { x: 118, y: 62, w: 72, h: 52, style: 'cave_mouth', tag: 'CAVE', pinId: 'cerulean-cave' },
      { x: 394, y: 126, w: 80, h: 52, style: 'gym', tag: 'GYM 2', pinId: 'cerulean-gym' },
      { x: 224, y: 234, w: 62, h: 46, style: 'center', tag: 'PC', pinId: 'cerulean-center' },
      { x: 344, y: 258, w: 58, h: 44, style: 'mart', tag: 'MART', pinId: 'cerulean-mart' },
      { x: 454, y: 196, w: 64, h: 46, style: 'house', tag: 'ROCKET', pinId: 'cerulean-rocket' },
      { x: 128, y: 258, w: 70, h: 48, style: 'house', tag: 'BIKE', pinId: 'cerulean-bike' },
      { x: 220, y: 76, w: 56, h: 40, style: 'house', tag: 'CASA' },
    ],
    trees: [
      {
        kind: 'round',
        points: [
          ...treeRow(72, 266, 366, 34),
          ...treeRow(356, 568, 366, 34),
          ...treeCol(568, 66, 174, 34),
          ...treeCol(568, 258, 336, 34),
          ...treeRow(362, 534, 62, 34),
        ],
      },
    ],
    pins: [
      {
        id: 'cerulean-exit-n',
        shortLabel: 'Norte → Rotas 24–25',
        name: 'Ponte Norte (Nugget Bridge / Bill)',
        kind: 'exit',
        x: 312,
        y: 34,
        labelPos: 'right',
        description:
          'Rival, 5 treinadores da Nugget Bridge e casa de Bill (S.S. Ticket para o S.S. Anne).',
        regionNodeId: 'route-24-25',
      },
      {
        id: 'cerulean-cave',
        shortLabel: 'Cerulean Cave',
        name: 'Entrada da Cerulean Cave (Mewtwo)',
        kind: 'cave',
        x: 154,
        y: 120,
        labelPos: 'right',
        description:
          'Use Surf no rio ao norte e desça pela margem oeste. Guarda o lendário Mewtwo.',
        versionNote: {
          frlg: 'O guarda só libera após o Hall da Fama e a missão da Ruby/Sapphire nas Ilhas Sevii.',
          rby: 'Libera imediatamente após derrotar o Campeão da Liga Pokémon.',
        },
      },
      {
        id: 'cerulean-gym',
        shortLabel: '2º Ginásio',
        name: 'Ginásio de Cerulean (Misty)',
        kind: 'gym',
        x: 434,
        y: 184,
        labelPos: 'top',
        description:
          'Especialidade: Água. Starmie é o maior desafio — tipos Planta ou Elétrico ajudam muito.',
      },
      {
        id: 'cerulean-rocket',
        shortLabel: 'Casa (TM Dig)',
        name: 'Casa Invadida pela Team Rocket',
        kind: 'item',
        x: 486,
        y: 248,
        labelPos: 'bottom',
        description:
          'Passe pelos fundos para derrotar o membro da Team Rocket e recuperar a TM28 Dig.',
      },
      {
        id: 'cerulean-center',
        shortLabel: 'Centro',
        name: 'Centro Pokémon',
        kind: 'center',
        x: 255,
        y: 286,
        labelPos: 'bottom',
        description: 'Ponto central de cura próximo à entrada oeste (Rota 4).',
      },
      {
        id: 'cerulean-mart',
        shortLabel: 'Mart',
        name: 'Poké Mart',
        kind: 'mart',
        x: 373,
        y: 308,
        labelPos: 'bottom',
        description: 'Loja da cidade, logo ao lado da saída sul para a Rota 5.',
      },
      {
        id: 'cerulean-bike',
        shortLabel: 'Bike Shop',
        name: 'Loja de Bicicletas',
        kind: 'item',
        x: 163,
        y: 312,
        labelPos: 'bottom',
        description:
          'Troque o Bike Voucher (obtido no Pokémon Fan Club em Vermilion) pela Bicycle gratuita.',
      },
      {
        id: 'cerulean-exit-w',
        shortLabel: 'Oeste → Rota 4',
        name: 'Saída Oeste (Rota 4 / Mt. Moon)',
        kind: 'exit',
        x: 42,
        y: 214,
        labelPos: 'top',
        description: 'Volta para a saída leste do Mt. Moon (Rota 4).',
        regionNodeId: 'route-4',
      },
      {
        id: 'cerulean-exit-e',
        shortLabel: 'Leste → Rota 9',
        name: 'Saída Leste (Rota 9 / Rock Tunnel)',
        kind: 'exit',
        x: 594,
        y: 214,
        labelPos: 'top',
        description:
          'Arbusto fino exige HM01 Cut (obtida em Vermilion) para avançar rumo ao Rock Tunnel.',
        regionNodeId: 'route-9',
      },
      {
        id: 'cerulean-exit-s',
        shortLabel: 'Sul → Rota 5',
        name: 'Saída Sul (Rota 5 / Vermilion)',
        kind: 'exit',
        x: 312,
        y: 386,
        labelPos: 'right',
        description:
          'Pelo quintal da casa invadida você desce até a Rota 5 e a passagem subterrânea rumo a Vermilion.',
        regionNodeId: 'route-5',
      },
    ],
  },

  vermilion: {
    nodeId: 'vermilion',
    title: 'Vermilion City',
    orientation:
      'Porto do S.S. Anne (e balsa Sevii) ao sul. Ginásio de Lt. Surge no sudoeste (bloqueado por arbusto Cut). Siga para leste (Rota 11) para encontrar imediatamente a entrada sul da Diglett’s Cave.',
    defaultPinId: 'vermilion-exit-e',
    backdrop: 'coastal',
    zones: [
      { x: 52, y: 40, w: 536, h: 242, rx: 14, kind: 'ground' },
      { x: 52, y: 282, w: 536, h: 118, rx: 10, kind: 'water', label: 'Baía de Vermilion' },
      { x: 108, y: 264, w: 424, h: 24, rx: 4, kind: 'sand' },
      { x: 356, y: 274, w: 56, h: 68, rx: 4, kind: 'dock' },
      { x: 204, y: 120, w: 234, h: 80, rx: 8, kind: 'plaza' },
      { x: 110, y: 200, w: 102, h: 64, rx: 6, kind: 'sand' },
    ],
    roads: [
      { points: [[304, 24], [304, 274]], width: 26, kind: 'paved' },
      { points: [[112, 168], [608, 168]], width: 22, kind: 'paved' },
      { points: [[384, 168], [384, 318]], width: 22, kind: 'paved' },
    ],
    fences: [
      { x1: 108, y1: 202, x2: 208, y2: 202, kind: 'wood' },
      { x1: 420, y1: 260, x2: 536, y2: 260, kind: 'wood' },
    ],
    buildings: [
      { x: 214, y: 92, w: 62, h: 46, style: 'center', tag: 'PC', pinId: 'vermilion-center' },
      { x: 404, y: 94, w: 58, h: 44, style: 'mart', tag: 'MART', pinId: 'vermilion-mart' },
      { x: 116, y: 96, w: 58, h: 44, style: 'house', tag: 'ROD', pinId: 'vermilion-rod' },
      { x: 222, y: 196, w: 66, h: 46, style: 'house', tag: 'CLUB', pinId: 'vermilion-fanclub' },
      { x: 122, y: 204, w: 78, h: 52, style: 'gym', tag: 'GYM 3', pinId: 'vermilion-gym' },
      { x: 314, y: 318, w: 152, h: 54, style: 'ship', tag: 'S.S. ANNE', pinId: 'vermilion-port' },
      { x: 492, y: 196, w: 56, h: 42, style: 'house', tag: 'CASA' },
    ],
    trees: [
      {
        kind: 'round',
        points: [
          ...treeRow(72, 260, 58, 34),
          ...treeRow(350, 566, 58, 34),
          ...treeCol(72, 92, 240, 34),
          ...treeCol(566, 92, 128, 34),
          ...treeCol(566, 212, 250, 34),
        ],
      },
    ],
    pins: [
      {
        id: 'vermilion-exit-n',
        shortLabel: 'Norte → Rota 6',
        name: 'Saída Norte (Rota 6 / Passagem)',
        kind: 'exit',
        x: 304,
        y: 34,
        labelPos: 'right',
        description:
          'Retorna para a passagem subterrânea que liga Vermilion diretamente à Rota 5 e Cerulean.',
        regionNodeId: 'route-6',
      },
      {
        id: 'vermilion-center',
        shortLabel: 'Centro',
        name: 'Centro Pokémon',
        kind: 'center',
        x: 245,
        y: 142,
        labelPos: 'bottom',
        description:
          'Ao lado do Centro fica o VS Seeker (FRLG) e a casa da Old Rod fica logo abaixo à esquerda.',
      },
      {
        id: 'vermilion-mart',
        shortLabel: 'Mart',
        name: 'Poké Mart',
        kind: 'mart',
        x: 433,
        y: 142,
        labelPos: 'top',
        description:
          'Fica no lado nordeste da rua principal, próximo ao acesso leste para a Rota 11.',
      },
      {
        id: 'vermilion-rod',
        shortLabel: 'Old Rod',
        name: 'Casa do Fishing Guru (Old Rod)',
        kind: 'item',
        x: 145,
        y: 144,
        labelPos: 'bottom',
        description: 'Converse com o pescador para ganhar a Old Rod gratuita.',
      },
      {
        id: 'vermilion-fanclub',
        shortLabel: 'Fan Club',
        name: 'Pokémon Fan Club (Bike Voucher)',
        kind: 'item',
        x: 255,
        y: 246,
        labelPos: 'right',
        description:
          'Ouça a história do presidente sobre Rapidash para ganhar o Bike Voucher (troque em Cerulean).',
      },
      {
        id: 'vermilion-gym',
        shortLabel: '3º Ginásio + Cut',
        name: 'Ginásio de Vermilion (Lt. Surge)',
        kind: 'gym',
        x: 162,
        y: 258,
        labelPos: 'left',
        description:
          'Entrada bloqueada por arbusto fino — pegue HM01 Cut no S.S. Anne antes de enfrentar Lt. Surge.',
      },
      {
        id: 'vermilion-port',
        shortLabel: 'Cais · S.S. Anne',
        name: 'Cais Sul (S.S. Anne / Balsa Sevii)',
        kind: 'cave',
        x: 384,
        y: 314,
        labelPos: 'right',
        description:
          'Mostre o S.S. Ticket (de Bill) para embarcar no S.S. Anne e obter HM01 Cut com o Capitão.',
        versionNote: {
          frlg: 'Após vencer Blaine em Cinnabar, este mesmo cais vira a balsa para as Ilhas Sevii (1–7).',
          rby: 'Depois de pegar Cut, o navio parte ao sair do porto (evento perdível).',
        },
      },
      {
        id: 'vermilion-exit-e',
        shortLabel: 'Leste → Rota 11 / Diglett’s',
        name: 'Saída Leste (Rota 11 → Diglett’s Cave)',
        kind: 'exit',
        x: 594,
        y: 168,
        labelPos: 'top',
        description:
          'A entrada sul da Diglett’s Cave fica logo no canto noroeste da Rota 11, poucos passos ao leste da cidade!',
        targetBlueprintId: 'route-11',
        targetPinId: 'r11-diglett',
        regionNodeId: 'digletts-cave',
      },
    ],
  },

  lavender: {
    nodeId: 'lavender',
    title: 'Lavender Town',
    orientation:
      'Vila silenciosa abaixo do Rock Tunnel. A Pokémon Tower domina o quadrante leste; a saída oeste leva à Rota 8 (Saffron/Celadon) e a saída sul leva ao Snorlax da Rota 12.',
    defaultPinId: 'lavender-tower',
    backdrop: 'mountain',
    zones: [
      { x: 66, y: 42, w: 508, h: 336, rx: 14, kind: 'ground' },
      { x: 356, y: 66, w: 186, h: 152, rx: 10, kind: 'sand' },
      { x: 112, y: 248, w: 120, h: 74, rx: 8, kind: 'grass' },
      { x: 118, y: 92, w: 116, h: 96, rx: 8, kind: 'plaza' },
    ],
    roads: [
      { points: [[274, 24], [274, 396]], width: 24, kind: 'paved' },
      { points: [[34, 214], [442, 214]], width: 22, kind: 'paved' },
      { points: [[442, 168], [442, 214]], width: 20, kind: 'paved' },
    ],
    fences: [
      { x1: 358, y1: 220, x2: 538, y2: 220, kind: 'wall' },
      { x1: 112, y1: 244, x2: 234, y2: 244, kind: 'wood' },
    ],
    buildings: [
      { x: 392, y: 74, w: 100, h: 88, style: 'tower', tag: 'TOWER', pinId: 'lavender-tower' },
      { x: 144, y: 112, w: 62, h: 46, style: 'center', tag: 'PC', pinId: 'lavender-center' },
      { x: 336, y: 246, w: 58, h: 44, style: 'mart', tag: 'MART', pinId: 'lavender-mart' },
      { x: 154, y: 256, w: 64, h: 44, style: 'house', tag: 'FUJI', pinId: 'lavender-fuji' },
      { x: 432, y: 254, w: 60, h: 42, style: 'house', tag: 'NOMES' },
    ],
    trees: [
      {
        kind: 'pine',
        points: [
          ...treeRow(84, 232, 60, 34),
          ...treeRow(320, 370, 60, 34),
          ...treeRow(84, 232, 360, 34),
          ...treeRow(320, 554, 360, 34),
          ...treeCol(84, 96, 174, 34),
          ...treeCol(84, 258, 326, 34),
          ...treeCol(554, 96, 326, 34),
        ],
      },
    ],
    pins: [
      {
        id: 'lavender-exit-n',
        shortLabel: 'Norte → Rock Tunnel',
        name: 'Saída Norte (Rota 10 / Rock Tunnel)',
        kind: 'exit',
        x: 274,
        y: 34,
        labelPos: 'right',
        description: 'Entrada sul do Rock Tunnel (vindo de Cerulean e Rota 9).',
        regionNodeId: 'rock-tunnel',
      },
      {
        id: 'lavender-center',
        shortLabel: 'Centro',
        name: 'Centro Pokémon',
        kind: 'center',
        x: 175,
        y: 164,
        labelPos: 'left',
        description:
          'Cure aqui antes de subir a Pokémon Tower ou enfrentar os treinadores da Rota 12.',
      },
      {
        id: 'lavender-tower',
        shortLabel: 'Pokémon Tower',
        name: 'Pokémon Tower (Mr. Fuji / Poké Flute)',
        kind: 'landmark',
        x: 442,
        y: 168,
        labelPos: 'right',
        description:
          'Exige o Silph Scope (obtido no Hideout Rocket de Celadon) para identificar fantasmas e salvar Mr. Fuji.',
      },
      {
        id: 'lavender-mart',
        shortLabel: 'Mart',
        name: 'Poké Mart',
        kind: 'mart',
        x: 365,
        y: 296,
        labelPos: 'bottom',
        description: 'Loja da vila, ótima para comprar Escape Ropes e Revives.',
      },
      {
        id: 'lavender-fuji',
        shortLabel: 'Casa Mr. Fuji',
        name: 'Casa do Mr. Fuji (Poké Flute)',
        kind: 'item',
        x: 186,
        y: 306,
        labelPos: 'left',
        description:
          'Após resgatá-lo no topo da torre, fale com ele aqui para receber a Poké Flute (acorda Snorlax).',
      },
      {
        id: 'lavender-exit-w',
        shortLabel: 'Oeste → Rota 8',
        name: 'Saída Oeste (Rota 8 / Saffron / Celadon)',
        kind: 'exit',
        x: 46,
        y: 214,
        labelPos: 'top',
        description:
          'Estrada para a passagem subterrânea até Celadon City (e portão leste de Saffron).',
        targetBlueprintId: 'celadon',
        targetPinId: 'celadon-exit-e',
        regionNodeId: 'route-8',
      },
      {
        id: 'lavender-exit-s',
        shortLabel: 'Sul → Rota 12',
        name: 'Saída Sul (Silence Bridge / Snorlax)',
        kind: 'exit',
        x: 274,
        y: 386,
        labelPos: 'right',
        description:
          'Com a Poké Flute, acorde o Snorlax na ponte sul para avançar às Rotas 12–15 e Fuchsia.',
        regionNodeId: 'route-12-13',
      },
    ],
  },

  celadon: {
    nodeId: 'celadon',
    title: 'Celadon City',
    orientation:
      'Metrópole horizontal: Department Store a noroeste, Mansion (Eevee nos fundos) ao norte, Centro Pokémon a nordeste, Game Corner (Hideout Rocket) ao sudeste e Ginásio de Erika no sudoeste atrás de arbusto Cut.',
    defaultPinId: 'celadon-gamecorner',
    backdrop: 'urban',
    zones: [
      { x: 46, y: 40, w: 548, h: 340, rx: 14, kind: 'ground' },
      { x: 86, y: 66, w: 468, h: 98, rx: 8, kind: 'plaza' },
      { x: 242, y: 204, w: 108, h: 58, rx: 14, kind: 'water', label: 'Lago' },
      { x: 96, y: 266, w: 132, h: 82, rx: 8, kind: 'grass' },
      { x: 372, y: 196, w: 158, h: 148, rx: 8, kind: 'plaza' },
    ],
    roads: [
      { points: [[28, 174], [612, 174]], width: 26, kind: 'paved' },
      { points: [[192, 174], [192, 306]], width: 20, kind: 'paved' },
      { points: [[422, 174], [422, 316]], width: 20, kind: 'paved' },
      { points: [[192, 316], [422, 316]], width: 16, kind: 'paved' },
    ],
    fences: [
      { x1: 96, y1: 264, x2: 226, y2: 264, kind: 'wood' },
    ],
    buildings: [
      { x: 96, y: 74, w: 108, h: 66, style: 'dept', tag: 'DEPT 5F', pinId: 'celadon-dept' },
      { x: 266, y: 76, w: 86, h: 62, style: 'mansion', tag: 'MANSION', pinId: 'celadon-mansion' },
      { x: 404, y: 92, w: 62, h: 48, style: 'center', tag: 'PC', pinId: 'celadon-center' },
      { x: 396, y: 212, w: 94, h: 58, style: 'casino', tag: 'CASINO', pinId: 'celadon-gamecorner' },
      { x: 320, y: 292, w: 62, h: 42, style: 'house', tag: 'DINER', pinId: 'celadon-diner' },
      { x: 118, y: 280, w: 78, h: 54, style: 'gym', tag: 'GYM 4', pinId: 'celadon-gym' },
      { x: 492, y: 96, w: 54, h: 44, style: 'house', tag: 'HOTEL' },
    ],
    trees: [
      {
        kind: 'round',
        points: [
          ...treeRow(66, 574, 366, 36),
          ...treeCol(66, 68, 134, 34),
          ...treeCol(66, 218, 330, 34),
          ...treeCol(574, 68, 134, 34),
          ...treeCol(574, 218, 330, 34),
        ],
      },
    ],
    pins: [
      {
        id: 'celadon-dept',
        shortLabel: 'Dept. Store',
        name: 'Celadon Department Store',
        kind: 'mart',
        x: 150,
        y: 146,
        labelPos: 'bottom',
        description:
          '5 andares + terraço: vende pedras evolutivas, TMs, itens de batalha e bebidas para os guardas de Saffron.',
      },
      {
        id: 'celadon-mansion',
        shortLabel: 'Mansion (Eevee)',
        name: 'Celadon Mansion (Eevee nos fundos)',
        kind: 'item',
        x: 309,
        y: 144,
        labelPos: 'bottom',
        description:
          'Entre pela porta traseira (atrás do Centro) e suba ao topo para pegar o Eevee gratuito.',
        versionNote: {
          frlg: 'No térreo, a idosa entrega o Tea que abre os 4 portões de Saffron City.',
          rby: 'Compre Fresh Water/Soda Pop/Lemonade na cobertura da loja para passar pelos guardas.',
        },
      },
      {
        id: 'celadon-center',
        shortLabel: 'Centro',
        name: 'Centro Pokémon',
        kind: 'center',
        x: 435,
        y: 146,
        labelPos: 'bottom',
        description: 'Fica próximo à entrada leste vindo da Rota 7.',
      },
      {
        id: 'celadon-gamecorner',
        shortLabel: 'Game Corner',
        name: 'Game Corner (Esconderijo Rocket)',
        kind: 'cave',
        x: 443,
        y: 274,
        labelPos: 'right',
        description:
          'Derrote o guarda junto ao pôster para revelar a escada secreta do Esconderijo Rocket (Silph Scope).',
      },
      {
        id: 'celadon-diner',
        shortLabel: 'Coin Case',
        name: 'Restaurante (Coin Case)',
        kind: 'item',
        x: 351,
        y: 340,
        labelPos: 'bottom',
        description: 'Fale com o senhor no fundo do restaurante para ganhar o Coin Case.',
      },
      {
        id: 'celadon-gym',
        shortLabel: '4º Ginásio + Cut',
        name: 'Ginásio de Celadon (Erika)',
        kind: 'gym',
        x: 158,
        y: 340,
        labelPos: 'bottom',
        description:
          'Cortando o arbusto fino no sudoeste da cidade você acessa o 4º Ginásio (Planta).',
      },
      {
        id: 'celadon-exit-w',
        shortLabel: 'Oeste → Cycling',
        name: 'Saída Oeste (Rota 16 / Snorlax)',
        kind: 'exit',
        x: 38,
        y: 174,
        labelPos: 'top',
        description:
          'Acorde o Snorlax com a Poké Flute para pegar HM02 Fly (acima da cerca com Cut) e descer a Cycling Road.',
        regionNodeId: 'cycling-road',
      },
      {
        id: 'celadon-exit-e',
        shortLabel: 'Leste → Rota 7',
        name: 'Saída Leste (Rota 7 / Saffron)',
        kind: 'exit',
        x: 598,
        y: 174,
        labelPos: 'top',
        description:
          'Acesso curto até o portão oeste de Saffron City e à passagem subterrânea rumo a Lavender.',
        targetBlueprintId: 'saffron',
        targetPinId: 'saffron-exit-w',
        regionNodeId: 'route-7',
      },
    ],
  },

  saffron: {
    nodeId: 'saffron',
    title: 'Saffron City',
    orientation:
      'Grade simétrica em cruz cercada pelos 4 portões de acesso. Silph Co. ocupa o centro; Fighting Dojo e 6º Ginásio (Sabrina) ficam a nordeste; Copycat a noroeste; Centro e Mart ao sul.',
    defaultPinId: 'saffron-silph',
    backdrop: 'urban',
    zones: [
      { x: 64, y: 40, w: 512, h: 340, rx: 14, kind: 'ground' },
      { x: 244, y: 150, w: 152, h: 112, rx: 10, kind: 'plaza' },
      { x: 106, y: 76, w: 138, h: 86, rx: 8, kind: 'plaza' },
      { x: 382, y: 76, w: 156, h: 86, rx: 8, kind: 'plaza' },
    ],
    roads: [
      { points: [[320, 24], [320, 396]], width: 26, kind: 'paved' },
      { points: [[32, 206], [608, 206]], width: 26, kind: 'paved' },
      { points: [[176, 146], [486, 146]], width: 16, kind: 'paved' },
      { points: [[176, 266], [486, 266]], width: 16, kind: 'paved' },
    ],
    buildings: [
      { x: 268, y: 156, w: 104, h: 82, style: 'silph', tag: 'SILPH CO', pinId: 'saffron-silph' },
      { x: 388, y: 80, w: 68, h: 52, style: 'dojo', tag: 'DOJO', pinId: 'saffron-dojo' },
      { x: 468, y: 80, w: 66, h: 52, style: 'gym', tag: 'GYM 6', pinId: 'saffron-gym' },
      { x: 134, y: 84, w: 66, h: 48, style: 'house', tag: 'COPYCAT', pinId: 'saffron-copycat' },
      { x: 168, y: 274, w: 62, h: 46, style: 'center', tag: 'PC', pinId: 'saffron-center' },
      { x: 424, y: 274, w: 58, h: 44, style: 'mart', tag: 'MART', pinId: 'saffron-mart' },
      { x: 294, y: 36, w: 52, h: 24, style: 'gate', tag: 'N' },
      { x: 294, y: 360, w: 52, h: 24, style: 'gate', tag: 'S' },
      { x: 46, y: 184, w: 28, h: 44, style: 'gate', tag: 'O' },
      { x: 566, y: 184, w: 28, h: 44, style: 'gate', tag: 'L' },
    ],
    trees: [
      {
        kind: 'round',
        points: [
          [94, 108], [94, 308], [548, 108], [548, 308],
          [110, 356], [532, 356], [110, 62], [532, 62],
        ],
      },
    ],
    pins: [
      {
        id: 'saffron-exit-n',
        shortLabel: 'Norte → Rota 5',
        name: 'Portão Norte (Rota 5 / Cerulean)',
        kind: 'exit',
        x: 320,
        y: 34,
        labelPos: 'right',
        description: 'Acesso direto à Rota 5 e Cerulean City após liberar os guardas.',
        targetBlueprintId: 'cerulean',
        targetPinId: 'cerulean-exit-s',
        regionNodeId: 'route-5',
      },
      {
        id: 'saffron-silph',
        shortLabel: 'Silph Co.',
        name: 'Sede da Silph Co. (Lapras e Master Ball)',
        kind: 'landmark',
        x: 320,
        y: 244,
        labelPos: 'bottom',
        description:
          'Torre de 11 andares tomada pela Team Rocket. Garante Lapras (7F), Rival e Master Ball com o presidente.',
      },
      {
        id: 'saffron-dojo',
        shortLabel: 'Fighting Dojo',
        name: 'Fighting Dojo (Hitmonlee/Hitmonchan)',
        kind: 'item',
        x: 422,
        y: 138,
        labelPos: 'top',
        description:
          'Vença o mestre de karatê à esquerda do Ginásio para escolher entre Hitmonlee ou Hitmonchan.',
      },
      {
        id: 'saffron-gym',
        shortLabel: '6º Ginásio',
        name: 'Ginásio de Saffron (Sabrina)',
        kind: 'gym',
        x: 500,
        y: 138,
        labelPos: 'right',
        description:
          'Desbloqueia após libertar a Silph Co. Quebra-cabeça de teleportes contra líderes Psíquicos.',
      },
      {
        id: 'saffron-copycat',
        shortLabel: 'Copycat',
        name: 'Casa da Copycat (TM Mimic)',
        kind: 'item',
        x: 167,
        y: 138,
        labelPos: 'top',
        description: 'Entregue uma Poké Doll (de Celadon) para receber a TM31 Mimic.',
      },
      {
        id: 'saffron-mart',
        shortLabel: 'Mart',
        name: 'Poké Mart',
        kind: 'mart',
        x: 453,
        y: 324,
        labelPos: 'bottom',
        description: 'Loja no lado sudeste da cidade.',
      },
      {
        id: 'saffron-center',
        shortLabel: 'Centro',
        name: 'Centro Pokémon',
        kind: 'center',
        x: 199,
        y: 324,
        labelPos: 'bottom',
        description: 'Centro de cura no quadrante sudoeste, próximo à saída para a Rota 7.',
      },
      {
        id: 'saffron-exit-w',
        shortLabel: 'Oeste → Rota 7',
        name: 'Portão Oeste (Rota 7 / Celadon)',
        kind: 'exit',
        x: 44,
        y: 206,
        labelPos: 'top',
        description: 'Ligação rápida até Celadon City (e sua Department Store).',
        targetBlueprintId: 'celadon',
        targetPinId: 'celadon-exit-e',
        regionNodeId: 'celadon',
      },
      {
        id: 'saffron-exit-e',
        shortLabel: 'Leste → Rota 8',
        name: 'Portão Leste (Rota 8 / Lavender)',
        kind: 'exit',
        x: 594,
        y: 206,
        labelPos: 'top',
        description: 'Ligação direta para a Rota 8 e Lavender Town.',
        targetBlueprintId: 'lavender',
        targetPinId: 'lavender-exit-w',
        regionNodeId: 'lavender',
      },
      {
        id: 'saffron-exit-s',
        shortLabel: 'Sul → Rota 6',
        name: 'Portão Sul (Rota 6 / Vermilion)',
        kind: 'exit',
        x: 320,
        y: 386,
        labelPos: 'right',
        description: 'Caminho curto descendo direto até o porto de Vermilion City.',
        targetBlueprintId: 'vermilion',
        targetPinId: 'vermilion-exit-n',
        regionNodeId: 'vermilion',
      },
    ],
  },

  fuchsia: {
    nodeId: 'fuchsia',
    title: 'Fuchsia City',
    orientation:
      'Safari Zone ocupa todo o norte. O 5º Ginásio (Koga) fica no sudoeste; Warden (HM04 Strength) e Fishing Guru ficam no sudeste, e o sul abre o mar (Rota 19) para Seafoam e Cinnabar.',
    defaultPinId: 'fuchsia-safari',
    backdrop: 'meadow',
    zones: [
      { x: 52, y: 40, w: 536, h: 340, rx: 14, kind: 'ground' },
      { x: 182, y: 54, w: 276, h: 86, rx: 12, kind: 'forest', label: 'Safari Zone' },
      { x: 102, y: 242, w: 120, h: 84, rx: 8, kind: 'grass' },
      { x: 374, y: 242, w: 158, h: 84, rx: 8, kind: 'sand' },
      { x: 248, y: 342, w: 144, h: 38, rx: 8, kind: 'water', label: 'Rota 19' },
    ],
    roads: [
      { points: [[320, 140], [320, 344]], width: 24, kind: 'dirt' },
      { points: [[28, 208], [608, 208]], width: 22, kind: 'dirt' },
      { points: [[180, 208], [180, 286]], width: 18, kind: 'dirt' },
      { points: [[320, 344], [320, 396]], width: 20, dashed: true, kind: 'water_path' },
    ],
    fences: [
      { x1: 112, y1: 146, x2: 266, y2: 146, kind: 'wood' },
      { x1: 374, y1: 146, x2: 530, y2: 146, kind: 'wood' },
      { x1: 374, y1: 238, x2: 528, y2: 238, kind: 'wood' },
    ],
    buildings: [
      { x: 278, y: 92, w: 84, h: 48, style: 'gate', tag: 'SAFARI', pinId: 'fuchsia-safari' },
      { x: 156, y: 148, w: 58, h: 44, style: 'mart', tag: 'MART', pinId: 'fuchsia-mart' },
      { x: 232, y: 248, w: 62, h: 46, style: 'center', tag: 'PC', pinId: 'fuchsia-center' },
      { x: 118, y: 256, w: 78, h: 52, style: 'gym', tag: 'GYM 5', pinId: 'fuchsia-gym' },
      { x: 388, y: 248, w: 64, h: 46, style: 'house', tag: 'WARDEN', pinId: 'fuchsia-warden' },
      { x: 468, y: 248, w: 56, h: 46, style: 'house', tag: 'GOOD ROD', pinId: 'fuchsia-rod' },
    ],
    trees: [
      {
        kind: 'pine',
        points: [
          ...treeRow(76, 158, 72, 34),
          ...treeRow(482, 566, 72, 34),
          ...treeCol(76, 108, 168, 34),
          ...treeCol(76, 250, 348, 34),
          ...treeCol(566, 108, 168, 34),
          ...treeCol(566, 250, 348, 34),
        ],
      },
    ],
    pins: [
      {
        id: 'fuchsia-safari',
        shortLabel: 'Safari Zone',
        name: 'Entrada da Safari Zone (Surf + Teeth)',
        kind: 'cave',
        x: 320,
        y: 144,
        labelPos: 'right',
        description:
          'Pague $500 para entrar e busque a casa secreta (HM03 Surf) e os Gold Teeth no fundo oeste.',
      },
      {
        id: 'fuchsia-mart',
        shortLabel: 'Mart',
        name: 'Poké Mart',
        kind: 'mart',
        x: 185,
        y: 196,
        labelPos: 'top',
        description: 'Bom ponto para comprar Ultra Balls antes de explorar as Seafoam Islands.',
      },
      {
        id: 'fuchsia-center',
        shortLabel: 'Centro',
        name: 'Centro Pokémon',
        kind: 'center',
        x: 263,
        y: 300,
        labelPos: 'bottom',
        description: 'Fica entre a entrada sul (Rota 19) e o Ginásio de Koga.',
      },
      {
        id: 'fuchsia-gym',
        shortLabel: '5º Ginásio',
        name: 'Ginásio de Fuchsia (Koga)',
        kind: 'gym',
        x: 158,
        y: 312,
        labelPos: 'left',
        description:
          'Paredes invisíveis protegem o caminho até Koga (Venenoso). Use ataques Psíquicos ou Terra.',
      },
      {
        id: 'fuchsia-warden',
        shortLabel: 'Warden (Strength)',
        name: 'Casa do Safari Warden (HM04 Strength)',
        kind: 'item',
        x: 420,
        y: 300,
        labelPos: 'bottom',
        description:
          'Entregue os Gold Teeth encontrados na Safari Zone para receber a HM04 Strength.',
      },
      {
        id: 'fuchsia-rod',
        shortLabel: 'Good Rod',
        name: 'Casa do Fishing Guru (Good Rod)',
        kind: 'item',
        x: 496,
        y: 300,
        labelPos: 'right',
        description: 'Fica ao leste da casa do Warden e entrega a Good Rod gratuita.',
      },
      {
        id: 'fuchsia-exit-w',
        shortLabel: 'Oeste → Cycling',
        name: 'Saída Oeste (Rota 18 / Cycling Road)',
        kind: 'exit',
        x: 42,
        y: 208,
        labelPos: 'top',
        description: 'Acesso de retorno à ciclovia subindo até Celadon City.',
        regionNodeId: 'cycling-road',
      },
      {
        id: 'fuchsia-exit-e',
        shortLabel: 'Leste → Rota 15',
        name: 'Saída Leste (Rotas 14–15)',
        kind: 'exit',
        x: 594,
        y: 208,
        labelPos: 'top',
        description: 'Caminho costeiro leste subindo de volta para Lavender Town.',
        regionNodeId: 'route-14-15',
      },
      {
        id: 'fuchsia-exit-s',
        shortLabel: 'Sul → Rota 19 (Surf)',
        name: 'Saída Sul (Rotas 19–20 / Seafoam)',
        kind: 'exit',
        x: 320,
        y: 386,
        labelPos: 'right',
        description: 'Navegue com HM03 Surf para oeste até as Seafoam Islands e Cinnabar Island.',
        regionNodeId: 'seafoam',
      },
    ],
  },

  cinnabar: {
    nodeId: 'cinnabar',
    title: 'Cinnabar Island',
    orientation:
      'Ilha vulcânica rodeada pelo mar. Pokémon Mansion a noroeste guarda a Secret Key; Ginásio de Blaine a nordeste; Lab de Fósseis ao sudoeste; Centro no centro-sul e Mart a sudeste.',
    defaultPinId: 'cinnabar-mansion',
    backdrop: 'coastal',
    zones: [
      { x: 24, y: 20, w: 592, h: 380, rx: 16, kind: 'water', label: 'Oceano de Kanto' },
      { x: 108, y: 74, w: 424, h: 274, rx: 22, kind: 'sand' },
      { x: 124, y: 90, w: 392, h: 242, rx: 16, kind: 'ground' },
      { x: 146, y: 104, w: 132, h: 90, rx: 8, kind: 'mountain' },
    ],
    roads: [
      { points: [[320, 24], [320, 250]], width: 22, dashed: true, kind: 'water_path' },
      { points: [[154, 212], [516, 212]], width: 22, kind: 'paved' },
      { points: [[516, 212], [612, 212]], width: 20, dashed: true, kind: 'water_path' },
    ],
    buildings: [
      { x: 158, y: 108, w: 106, h: 72, style: 'mansion', tag: 'MANSION', pinId: 'cinnabar-mansion' },
      { x: 390, y: 122, w: 80, h: 56, style: 'gym', tag: 'GYM 7', pinId: 'cinnabar-gym' },
      { x: 158, y: 244, w: 86, h: 54, style: 'lab', tag: 'FÓSSEIS', pinId: 'cinnabar-lab' },
      { x: 289, y: 248, w: 62, h: 48, style: 'center', tag: 'PC', pinId: 'cinnabar-center' },
      { x: 404, y: 250, w: 58, h: 46, style: 'mart', tag: 'MART', pinId: 'cinnabar-mart' },
    ],
    trees: [
      {
        kind: 'palm',
        points: [
          [140, 294], [500, 128], [500, 294],
        ],
      },
    ],
    pins: [
      {
        id: 'cinnabar-exit-r21',
        shortLabel: 'Norte → Rota 21 (Surf)',
        name: 'Saída Norte (Rota 21 → Pallet Town)',
        kind: 'exit',
        x: 320,
        y: 34,
        labelPos: 'right',
        description:
          'Atalho marítimo direto para Pallet Town após pegar a 7ª insígnia (rumo ao 8º Ginásio em Viridian).',
        targetBlueprintId: 'pallet',
        targetPinId: 'pallet-surf-r21',
        regionNodeId: 'pallet',
      },
      {
        id: 'cinnabar-mansion',
        shortLabel: 'Pokémon Mansion',
        name: 'Pokémon Mansion (Secret Key)',
        kind: 'cave',
        x: 212,
        y: 184,
        labelPos: 'bottom',
        description:
          'Use as estátuas de interruptor para descer até o subsolo e pegar a Secret Key do Ginásio.',
      },
      {
        id: 'cinnabar-gym',
        shortLabel: '7º Ginásio',
        name: 'Ginásio de Cinnabar (Blaine)',
        kind: 'gym',
        x: 430,
        y: 184,
        labelPos: 'bottom',
        description:
          'Trancado até pegar a Secret Key na Mansion. Responda aos quizzes para evitar treinadores extras.',
      },
      {
        id: 'cinnabar-lab',
        shortLabel: 'Lab. Fósseis',
        name: 'Pokémon Lab (Reviver Fósseis)',
        kind: 'item',
        x: 201,
        y: 304,
        labelPos: 'bottom',
        description:
          'Sala mais à direita revive Helix Fossil (Omanyte), Dome Fossil (Kabuto) e Old Amber (Aerodactyl).',
      },
      {
        id: 'cinnabar-center',
        shortLabel: 'Centro',
        name: 'Centro Pokémon',
        kind: 'center',
        x: 320,
        y: 302,
        labelPos: 'bottom',
        description:
          'Ponto central de cura. Em FRLG, Bill te convida aqui para conhecer as Ilhas Sevii após vencer Blaine.',
      },
      {
        id: 'cinnabar-mart',
        shortLabel: 'Mart',
        name: 'Poké Mart',
        kind: 'mart',
        x: 433,
        y: 302,
        labelPos: 'bottom',
        description: 'Compre Hyper Potions e Full Heals para a reta final.',
      },
      {
        id: 'cinnabar-exit-r20',
        shortLabel: 'Leste → Rota 20',
        name: 'Saída Leste (Seafoam Islands / Fuchsia)',
        kind: 'exit',
        x: 594,
        y: 212,
        labelPos: 'top',
        description: 'Volta para as Seafoam Islands (Articuno) e Fuchsia City.',
        regionNodeId: 'seafoam',
      },
    ],
  },

  'indigo-plateau': {
    nodeId: 'indigo-plateau',
    title: 'Indigo Plateau',
    orientation:
      'Planalto final no topo da Victory Road. Um único prédio central reúne Centro Pokémon (esquerda), Poké Mart (direita) e o portão da Elite 4 logo ao centro.',
    defaultPinId: 'indigo-league',
    backdrop: 'mountain',
    zones: [
      { x: 96, y: 40, w: 448, h: 340, rx: 16, kind: 'mountain' },
      { x: 160, y: 74, w: 320, h: 204, rx: 14, kind: 'plaza' },
      { x: 224, y: 278, w: 192, h: 52, rx: 6, kind: 'sand' },
    ],
    roads: [
      { points: [[320, 214], [320, 396]], width: 28, kind: 'paved' },
      { points: [[242, 200], [398, 200]], width: 22, kind: 'paved' },
    ],
    fences: [
      { x1: 168, y1: 276, x2: 276, y2: 276, kind: 'wall' },
      { x1: 364, y1: 276, x2: 472, y2: 276, kind: 'wall' },
    ],
    buildings: [
      { x: 194, y: 86, w: 252, h: 108, style: 'silph', tag: 'LIGA POKÉMON', pinId: 'indigo-league' },
      { x: 214, y: 158, w: 62, h: 42, style: 'center', tag: 'PC', pinId: 'indigo-center' },
      { x: 364, y: 158, w: 58, h: 42, style: 'mart', tag: 'MART', pinId: 'indigo-mart' },
      { x: 284, y: 312, w: 72, h: 44, style: 'cave_mouth', tag: 'SAÍDA', pinId: 'indigo-exit-vr' },
    ],
    trees: [
      {
        kind: 'pine',
        points: [
          ...treeCol(122, 82, 340, 38),
          ...treeCol(518, 82, 340, 38),
        ],
      },
    ],
    pins: [
      {
        id: 'indigo-league',
        shortLabel: 'Portão Elite 4',
        name: 'Entrada da Liga Pokémon (Elite 4)',
        kind: 'gym',
        x: 320,
        y: 120,
        labelPos: 'top',
        description:
          'Sequência sem retorno contra Lorelei, Bruno, Agatha, Lance e o Rival (Campeão).',
      },
      {
        id: 'indigo-center',
        shortLabel: 'Centro (PC)',
        name: 'Centro Pokémon (esquerda do hall)',
        kind: 'center',
        x: 245,
        y: 206,
        labelPos: 'left',
        description: 'Última cura e ajuste de time/itens antes da Liga.',
      },
      {
        id: 'indigo-mart',
        shortLabel: 'Loja Elite',
        name: 'Poké Mart (direita do hall)',
        kind: 'mart',
        x: 393,
        y: 206,
        labelPos: 'right',
        description: 'Abasteça-se de Full Restores, Revives e Max Potions.',
      },
      {
        id: 'indigo-exit-vr',
        shortLabel: 'Sul → Victory Road',
        name: 'Saída Sul (Victory Road / Rota 23)',
        kind: 'exit',
        x: 320,
        y: 368,
        labelPos: 'right',
        description: 'Retorno para a saída da Victory Road e Rota 22.',
        regionNodeId: 'victory-road',
      },
    ],
  },

  'digletts-cave': {
    nodeId: 'digletts-cave',
    title: 'Diglett’s Cave (Atalho Subterrâneo)',
    orientation:
      'Túnel direto e sem treinadores ligando o noroeste (Rota 2, perto de Pewter e da casa do HM05 Flash) ao sudeste (Rota 11, poucos passos ao leste de Vermilion City).',
    defaultPinId: 'dc-south',
    backdrop: 'cavern',
    zones: [
      { x: 44, y: 40, w: 552, h: 340, rx: 16, kind: 'mountain' },
      { x: 64, y: 60, w: 512, h: 300, rx: 14, kind: 'cave_floor' },
      { x: 84, y: 74, w: 144, h: 92, rx: 12, kind: 'grass', label: 'Rota 2' },
      { x: 412, y: 256, w: 144, h: 92, rx: 12, kind: 'grass', label: 'Acesso Rota 11' },
    ],
    roads: [
      {
        points: [
          [156, 130],
          [156, 212],
          [484, 212],
          [484, 286],
        ],
        width: 34,
        kind: 'tunnel',
      },
    ],
    buildings: [
      { x: 118, y: 86, w: 76, h: 48, style: 'cave_mouth', tag: 'ROTA 2', pinId: 'dc-north' },
      { x: 446, y: 274, w: 76, h: 48, style: 'cave_mouth', tag: 'ROTA 11', pinId: 'dc-south' },
    ],
    pins: [
      {
        id: 'dc-north',
        shortLabel: 'Boca Oeste → Rota 2',
        name: 'Boca Oeste (Saída para Rota 2)',
        kind: 'exit',
        x: 156,
        y: 138,
        labelPos: 'right',
        description:
          'Sai logo ao lado da casa do ajudante do Prof. Oak (HM05 Flash para 10+ espécies) e perto de Pewter City.',
        targetBlueprintId: 'route-2',
        targetPinId: 'r2-diglett',
        regionNodeId: 'route-2',
      },
      {
        id: 'dc-tunnel',
        shortLabel: 'Túnel (Diglett/Dugtrio)',
        name: 'Galeria Central da Diglett’s Cave',
        kind: 'cave',
        x: 320,
        y: 212,
        labelPos: 'top',
        description:
          'Sem treinadores e sem necessidade de Flash. Ótimo lugar para capturar Diglett ou Dugtrio contra Lt. Surge!',
      },
      {
        id: 'dc-south',
        shortLabel: 'Boca Leste → Rota 11',
        name: 'Boca Leste (Saída para Rota 11 / Vermilion)',
        kind: 'exit',
        x: 484,
        y: 272,
        labelPos: 'left',
        description:
          'Fica poucos passos ao leste da saída leste de Vermilion City, na borda noroeste da Rota 11.',
        targetBlueprintId: 'route-11',
        targetPinId: 'r11-diglett',
        regionNodeId: 'route-11',
      },
    ],
  },

  'route-2': {
    nodeId: 'route-2',
    title: 'Rota 2 (Acesso Oeste da Diglett’s Cave)',
    orientation:
      'Corredor dividido por árvores: o lado oeste passa pela Viridian Forest (Pewter ↔ Viridian); o lado leste (acessado por Cut ou saindo da caverna) abriga a boca oeste da Diglett’s Cave e a casa do HM05 Flash.',
    defaultPinId: 'r2-diglett',
    backdrop: 'meadow',
    zones: [
      { x: 76, y: 40, w: 488, h: 340, rx: 14, kind: 'ground' },
      { x: 106, y: 112, w: 168, h: 192, rx: 12, kind: 'forest', label: 'Viridian Forest' },
      { x: 350, y: 74, w: 176, h: 276, rx: 10, kind: 'sand' },
      { x: 118, y: 66, w: 140, h: 38, rx: 6, kind: 'grass' },
      { x: 118, y: 312, w: 140, h: 38, rx: 6, kind: 'grass' },
    ],
    roads: [
      { points: [[188, 24], [188, 396]], width: 22, kind: 'dirt' },
      { points: [[438, 126], [438, 336]], width: 20, kind: 'dirt' },
      { points: [[188, 336], [438, 336]], width: 16, kind: 'dirt' },
    ],
    fences: [
      { x1: 312, y1: 64, x2: 312, y2: 312, kind: 'wall' },
    ],
    buildings: [
      { x: 158, y: 122, w: 60, h: 32, style: 'gate', tag: 'NORTE', pinId: 'r2-forest' },
      { x: 158, y: 262, w: 60, h: 32, style: 'gate', tag: 'SUL' },
      { x: 402, y: 80, w: 72, h: 48, style: 'cave_mouth', tag: 'DIGLETT', pinId: 'r2-diglett' },
      { x: 406, y: 198, w: 64, h: 46, style: 'house', tag: 'HM05', pinId: 'r2-flash' },
    ],
    trees: [
      {
        kind: 'pine',
        points: [
          ...treeCol(92, 68, 352, 36),
          ...treeCol(548, 68, 352, 36),
          ...treeCol(312, 82, 290, 42),
        ],
      },
    ],
    pins: [
      {
        id: 'r2-exit-pewter',
        shortLabel: 'Norte → Pewter',
        name: 'Saída Norte (Pewter City)',
        kind: 'exit',
        x: 188,
        y: 34,
        labelPos: 'right',
        description: 'Entrada sul de Pewter City.',
        targetBlueprintId: 'pewter',
        targetPinId: 'pewter-exit-r2',
        regionNodeId: 'pewter',
      },
      {
        id: 'r2-forest',
        shortLabel: 'Viridian Forest',
        name: 'Portões da Viridian Forest',
        kind: 'landmark',
        x: 188,
        y: 204,
        labelPos: 'left',
        description: 'Passagem normal entre Viridian e Pewter sem precisar de HMs.',
      },
      {
        id: 'r2-diglett',
        shortLabel: 'Diglett’s Cave',
        name: 'Entrada Oeste da Diglett’s Cave',
        kind: 'cave',
        x: 438,
        y: 134,
        labelPos: 'right',
        description:
          'Chegue aqui vindo de Vermilion (pelo túnel) ou cortando os arbustos de Cut ao sul.',
        targetBlueprintId: 'digletts-cave',
        targetPinId: 'dc-north',
        regionNodeId: 'digletts-cave',
      },
      {
        id: 'r2-flash',
        shortLabel: 'HM05 Flash',
        name: 'Casa do Ajudante do Prof. Oak (Flash)',
        kind: 'item',
        x: 438,
        y: 252,
        labelPos: 'right',
        description:
          'Com 10+ Pokémon registrados na Pokédex, receba a HM05 Flash para iluminar o Rock Tunnel.',
      },
      {
        id: 'r2-cut',
        shortLabel: 'Arbustos Cut',
        name: 'Arbustos de Cut (acesso sul)',
        kind: 'cut',
        x: 348,
        y: 336,
        labelPos: 'top',
        description:
          'Permite cortar caminho entre o sul da Rota 2 e a casa do Flash / Diglett’s Cave.',
      },
      {
        id: 'r2-exit-viridian',
        shortLabel: 'Sul → Viridian',
        name: 'Saída Sul (Viridian City)',
        kind: 'exit',
        x: 188,
        y: 386,
        labelPos: 'left',
        description: 'Retorno rápido ao Centro e Loja de Viridian City.',
        targetBlueprintId: 'viridian',
        targetPinId: 'viridian-exit-r2',
        regionNodeId: 'viridian',
      },
    ],
  },

  'route-11': {
    nodeId: 'route-11',
    title: 'Rota 11 (Entrada da Diglett’s Cave)',
    orientation:
      'Saindo de Vermilion City para leste, a entrada sul da Diglett’s Cave fica imediatamente acima (noroeste). Mais a leste ficam os gramados de Drowzee e o portão do Itemfinder até a Rota 12 (Snorlax).',
    defaultPinId: 'r11-diglett',
    backdrop: 'meadow',
    zones: [
      { x: 44, y: 54, w: 552, h: 312, rx: 14, kind: 'ground' },
      { x: 84, y: 74, w: 142, h: 86, rx: 10, kind: 'mountain' },
      { x: 242, y: 98, w: 204, h: 174, rx: 8, kind: 'grass', label: 'Grama alta' },
      { x: 84, y: 274, w: 468, h: 66, rx: 10, kind: 'water', label: 'Litoral sul' },
    ],
    roads: [
      { points: [[28, 224], [612, 224]], width: 24, kind: 'dirt' },
      { points: [[154, 128], [154, 224]], width: 22, kind: 'dirt' },
    ],
    fences: [
      { x1: 86, y1: 266, x2: 552, y2: 266, kind: 'wood' },
      { x1: 242, y1: 162, x2: 444, y2: 162, kind: 'ledge' },
    ],
    buildings: [
      { x: 116, y: 82, w: 76, h: 52, style: 'cave_mouth', tag: 'DIGLETT', pinId: 'r11-diglett' },
      { x: 492, y: 174, w: 56, h: 74, style: 'gate', tag: 'PORTÃO', pinId: 'r11-itemfinder' },
    ],
    trees: [
      {
        kind: 'round',
        points: [
          ...treeRow(260, 560, 72, 36),
          ...treeCol(68, 96, 176, 36),
        ],
      },
    ],
    pins: [
      {
        id: 'r11-exit-vermilion',
        shortLabel: 'Oeste → Vermilion',
        name: 'Saída Oeste (Vermilion City)',
        kind: 'exit',
        x: 42,
        y: 224,
        labelPos: 'bottom',
        description: 'Volta em poucos passos ao Poké Mart e ao Centro de Vermilion.',
        targetBlueprintId: 'vermilion',
        targetPinId: 'vermilion-exit-e',
        regionNodeId: 'vermilion',
      },
      {
        id: 'r11-diglett',
        shortLabel: 'Diglett’s Cave',
        name: 'Entrada Sul da Diglett’s Cave',
        kind: 'cave',
        x: 154,
        y: 138,
        labelPos: 'right',
        description:
          'Exatamente aqui! Assim que deixar Vermilion para leste, vire imediatamente ao norte para entrar no túnel até a Rota 2.',
        targetBlueprintId: 'digletts-cave',
        targetPinId: 'dc-south',
        regionNodeId: 'digletts-cave',
      },
      {
        id: 'r11-grass',
        shortLabel: 'Área de Captura',
        name: 'Grama Alta (Drowzee / Spearow)',
        kind: 'landmark',
        x: 344,
        y: 224,
        labelPos: 'top',
        description:
          'Rota cheia de treinadores opcionais e bons alvos de treino antes de Lt. Surge.',
      },
      {
        id: 'r11-itemfinder',
        shortLabel: 'Itemfinder (30+)',
        name: 'Portão Leste (Ajudante · Itemfinder)',
        kind: 'item',
        x: 520,
        y: 168,
        labelPos: 'top',
        description:
          'Suba ao 2º andar do portão leste com 30+ Pokémon registrados para pegar o Itemfinder.',
      },
      {
        id: 'r11-exit-r12',
        shortLabel: 'Leste → Rota 12',
        name: 'Saída Leste (Rota 12 / Silence Bridge)',
        kind: 'exit',
        x: 594,
        y: 224,
        labelPos: 'bottom',
        description:
          'Conecta diretamente ao Snorlax da ponte entre Lavender Town e Fuchsia City.',
        regionNodeId: 'route-12-13',
      },
    ],
  },
};

export function hasLocalBlueprint(nodeId: string): boolean {
  return Object.prototype.hasOwnProperty.call(KANTO_LOCAL_BLUEPRINTS, nodeId);
}

export function getLocalBlueprint(nodeId: string): LocalBlueprint | null {
  return KANTO_LOCAL_BLUEPRINTS[nodeId] ?? null;
}
