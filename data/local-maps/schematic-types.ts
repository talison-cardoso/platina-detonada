export type SchematicNodeKind = 'place' | 'gym' | 'center' | 'mart' | 'house' | 'exit' | 'special';
export interface SchematicNode {
  id: string; label: string; sub?: string; kind: SchematicNodeKind;
  x: number; y: number; w: number; h: number; // grade proporcional a referencia
  description?: string;
}
export interface SchematicRoad { points: [number, number][]; focus?: boolean; water?: boolean }
export interface SchematicMap {
  id: string; name: string; cols: number; rows: number;
  nodes: SchematicNode[]; roads: SchematicRoad[];
  water?: { x: number; y: number; w: number; h: number }[];
  referenceUrl?: string; // pagina externa do mapa completo (abre em aba nova)
}
