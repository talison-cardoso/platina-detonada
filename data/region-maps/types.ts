import type {
  ChapterRouteSequence,
  MapEdgeKind,
  MapNodeKind,
} from '@/data/kanto-map';

export type RegionMapId =
  | 'johto'
  | 'hoenn'
  | 'sinnoh'
  | 'unova'
  | 'kalos'
  | 'alola'
  | 'galar'
  | 'hisui'
  | 'paldea'
  | 'lumiose'
  | 'lgpe-kanto';

export interface GenericMapNode {
  id: string;
  name: string;
  shortLabel: string;
  kind: MapNodeKind;
  x: number;
  y: number;
  labelPos: 'top' | 'bottom' | 'left' | 'right';
  description: string;
  aliases: string[];
  /** Default chapter numbers ('01', '02', ...) associated with this node */
  chapterNumbers: string[];
  /** Optional per-variant chapter number override (e.g. 'crystal', 'hgss', 'emerald', 'b2w2') */
  variantChapterNumbers?: Record<string, string[]>;
  locationKeywords?: string[];
  highlight?: string;
  variantHighlights?: Record<string, string>;
  /** Optional tag to conditionally show nodes only for specific game IDs */
  onlyForGames?: string[];
}

export interface GenericMapEdge {
  id: string;
  from: string;
  to: string;
  kind: MapEdgeKind;
  via?: [number, number][];
  label?: string;
  onlyForGames?: string[];
}

export interface RegionInsetBox {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  subtitle: string;
}

export interface RegionLandPath {
  d: string;
  fill?: string;
  stroke?: string;
  strokeDasharray?: string;
}

export interface RegionMapDefinition {
  id: RegionMapId;
  title: string;
  shortName: string;
  caption: string;
  viewBox: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  waterRect: { x: number; y: number; width: number; height: number; rx?: number };
  landPaths: RegionLandPath[];
  captionPos: { x: number; y: number };
  insetBoxes?: RegionInsetBox[];
  sampleQueries: [string, string, string];
  nodeKindLabels?: Partial<Record<MapNodeKind, string>>;
  nodes: GenericMapNode[];
  edges: GenericMapEdge[];
  /** Resolves the active trail sequence for a given game & chapter */
  getChapterSequence: (
    gameId: string,
    chapterId: string,
    chapterNumber: string
  ) => ChapterRouteSequence;
  /** Resolves matching walkthrough chapter IDs for an inspected node */
  getChapterIdsForNode: (gameId: string, node: GenericMapNode) => string[];
  /** Optional version-specific highlight badge text */
  getHighlightForNode?: (
    gameId: string,
    node: GenericMapNode
  ) => { label: string; text: string } | null;
  /** Optional node subtitle override for map header */
  getTitleForGame?: (gameId: string) => string;
}

export function padChapterNum(num: string | number): string {
  return String(num).padStart(2, '0');
}

export function extractChapterNum(chapterId: string): string {
  const match = chapterId.match(/(\d{2})$/);
  return match ? match[1] : '01';
}

export function buildChapterIds(prefix: string, nums: string[]): string[] {
  return nums.map((n) => `${prefix}-${padChapterNum(n)}`);
}
