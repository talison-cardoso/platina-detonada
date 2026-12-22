import { isYellowGame } from '@/data/gen1-rby/helpers';
import { RB_CHAPTERS } from '@/data/gen1-rby/walkthrough-rb';
import { YELLOW_CHAPTERS } from '@/data/gen1-rby/walkthrough-yellow';
import { WalkthroughChapter } from '@/lib/types';

export { RB_CHAPTERS, YELLOW_CHAPTERS };

export function getRbyChapters(gameId: string): WalkthroughChapter[] {
  return isYellowGame(gameId) ? YELLOW_CHAPTERS : RB_CHAPTERS;
}
