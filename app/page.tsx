'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import GameGalleryView from '@/components/GameGalleryView';
import { usePlatinum } from '@/context/PlatinumContext';

export default function HomePage() {
  const router = useRouter();
  const {
    progress,
    savesByGameId,
    totalSteps,
    startNewSave,
    switchToGame,
    toggleFavoriteGame,
  } = usePlatinum();

  useEffect(() => {
    router.prefetch('/detonado');
  }, [router]);

  return (
    <GameGalleryView
      activeGameId={progress.activeGameId}
      journeyStarted={progress.journeyStarted}
      savesByGameId={savesByGameId}
      favoriteGameIds={progress.favoriteGameIds}
      lockedStarter={progress.starter}
      completedSteps={progress.completedStepIds.length}
      totalSteps={totalSteps}
      showPokemonSprites={progress.showPokemonSprites}
      spriteStyle={progress.spriteStyle}
      compactMode={progress.compactMode}
      expertMode={progress.expertMode}
      onToggleFavoriteGame={toggleFavoriteGame}
      onStartNewSave={(gameId, starter) => {
        startNewSave(gameId, starter);
        router.push('/detonado');
      }}
      onSwitchToGame={(gameId) => {
        switchToGame(gameId);
        router.push('/detonado');
      }}
      onContinueActiveSave={() => router.push('/detonado')}
    />
  );
}
