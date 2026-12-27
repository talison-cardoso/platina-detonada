/**
 * [DESATIVADO / NÃO UTILIZADO NO MOMENTO]
 * Tipos e constantes declarativas das plantas locais (`data/local-maps/`).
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
