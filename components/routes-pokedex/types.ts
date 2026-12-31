import { LiveRetroAchievementsResponse, SpriteStyle } from '@/lib/types';

export interface RoutesPokedexViewProps {
  activeGameId: string;
  raGameId?: number;
  liveData?: LiveRetroAchievementsResponse | null;
  tabParam?: string | null;
  initialSearchQuery?: string;
  caughtPokemonIds: number[];
  evolvedPokemonIds: number[];
  onToggleCaught: (pokemonId: number) => void;
  onToggleEvolved: (pokemonId: number) => void;
  onTogglePokedexFamily: (baseIds: number[], evolvedIds: number[]) => void;
  onNavigateToChapter?: (chapterId: string) => void;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode?: boolean;
  expertMode?: boolean;
}

export type StatusFilter = 'todos' | 'faltam' | 'capturados' | 'raros';
export type PokedexStatusFilter = 'todos' | 'faltam' | 'para_evoluir' | 'completos';
export type PokedexEraFilter =
  | 'todas'
  | 'kanto'
  | 'sevii'
  | 'johto'
  | 'hoenn'
  | 'sinnoh'
  | 'unova'
  | 'kalos-central'
  | 'kalos-coastal'
  | 'kalos-mountain'
  | 'alola-melemele'
  | 'alola-akala'
  | 'alola-ulaula'
  | 'alola-poni'
  | 'galar'
  | 'nacional'
  | 'hisui'
  | 'paldea'
  | 'lumiose';
export type ViewTab = 'rotas' | 'pokedex' | 'diferencas';

export interface NormalizedDiffItem {
  id: string;
  category: string;
  left: { pokemonId?: number; label: string; detail: string };
  right: { pokemonId?: number; label: string; detail: string };
}

export interface PokedexStats {
  totalNodes: number;
  registeredCount: number;
  evolvedMarkedCount: number;
  familiesReadyToEvolve: number;
  nameById: Map<number, string>;
}
