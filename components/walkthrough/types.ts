import type { StaticImageData } from 'next/image';
import {
  LiveRetroAchievementsResponse,
  SpriteStyle,
  StarterId,
} from '@/lib/types';

export interface WalkthroughViewProps {
  activeGameId: string;
  raGameId: number;
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  starter: StarterId;
  completedStepIds: string[];
  onToggleStep: (stepId: string) => void;
  caughtPokemonIds: number[];
  onToggleCaught: (pokemonId: number) => void;
  teamPokemonIds: number[];
  manualAchievementIds: string[];
  onToggleManualAchievement: (achId: string) => void;
  liveData: LiveRetroAchievementsResponse | null;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode?: boolean;
  expertMode?: boolean;
  floatingMapEnabled?: boolean;
}

export type GymBadgeArt = { src: StaticImageData; alt: string; title?: string };
