'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import JourneyGate from '@/components/JourneyGate';
import BeginnerGuideView from '@/components/BeginnerGuideView';
import { usePlatinum } from '@/context/PlatinumContext';

function GuiaPageContent() {
  const searchParams = useSearchParams();
  const {
    progress,
    activeChapterId,
    setTeamSlot,
    setTeamPokemonIds,
    setNotes,
  } = usePlatinum();

  return (
    <JourneyGate>
      <BeginnerGuideView
        activeGameId={progress.activeGameId}
        activeChapterId={activeChapterId}
        tabParam={searchParams.get('aba')}
        gymParam={searchParams.get('ginasio')}
        starter={progress.starter}
        completedStepIds={progress.completedStepIds}
        caughtPokemonIds={progress.caughtPokemonIds}
        evolvedPokemonIds={progress.evolvedPokemonIds}
        teamPokemonIds={progress.teamPokemonIds}
        onSetTeamSlot={setTeamSlot}
        onSetTeamIds={setTeamPokemonIds}
        showPokemonSprites={progress.showPokemonSprites}
        spriteStyle={progress.spriteStyle}
        compactMode={progress.compactMode}
        expertMode={progress.expertMode}
        notes={progress.notes}
        onChangeNotes={setNotes}
      />
    </JourneyGate>
  );
}

export default function GuiaPage() {
  return (
    <Suspense fallback={null}>
      <GuiaPageContent />
    </Suspense>
  );
}
