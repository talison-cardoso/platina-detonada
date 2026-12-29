import { GameSaveState, SpriteStyle, StarterId } from '@/lib/types';

export interface GameGalleryViewProps {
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

export interface PreviewInfo {
  id: number;
  name: string;
  subtitle: string;
  tip: string;
}

export interface StarterOption {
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
