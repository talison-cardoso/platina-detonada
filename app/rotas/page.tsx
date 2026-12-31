'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import JourneyGate from '@/components/JourneyGate';
import RoutesPokedexView from '@/components/RoutesPokedexView';
import { usePlatinum } from '@/context/PlatinumContext';

function RotasPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    progress,
    liveData,
    setActiveChapterId,
    toggleCaught,
    toggleEvolved,
    togglePokedexFamily,
  } = usePlatinum();

  return (
    <JourneyGate>
      <RoutesPokedexView
        activeGameId={progress.activeGameId}
        raGameId={progress.raGameId}
        liveData={liveData}
        tabParam={searchParams.get('aba')}
        initialSearchQuery={searchParams.get('busca') ?? ''}
        caughtPokemonIds={progress.caughtPokemonIds}
        evolvedPokemonIds={progress.evolvedPokemonIds}
        onToggleCaught={toggleCaught}
        onToggleEvolved={toggleEvolved}
        onTogglePokedexFamily={togglePokedexFamily}
        onNavigateToChapter={(chapterId) => {
          setActiveChapterId(chapterId);
          router.push('/detonado');
        }}
        showPokemonSprites={progress.showPokemonSprites}
        spriteStyle={progress.spriteStyle}
        compactMode={progress.compactMode}
        expertMode={progress.expertMode}
      />
    </JourneyGate>
  );
}

export default function RotasPage() {
  return (
    <Suspense fallback={null}>
      <RotasPageContent />
    </Suspense>
  );
}
