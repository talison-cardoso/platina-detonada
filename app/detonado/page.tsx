'use client';

import JourneyGate from '@/components/JourneyGate';
import WalkthroughView from '@/components/WalkthroughView';
import { usePlatinum } from '@/context/PlatinumContext';

export default function DetonadoPage() {
  const {
    progress,
    activeChapterId,
    setActiveChapterId,
    toggleStep,
    toggleCaught,
    toggleManualAchievement,
    liveData,
  } = usePlatinum();

  return (
    <JourneyGate>
      <WalkthroughView
        activeGameId={progress.activeGameId}
        raGameId={progress.raGameId}
        activeChapterId={activeChapterId}
        onSelectChapter={setActiveChapterId}
        starter={progress.starter}
        completedStepIds={progress.completedStepIds}
        onToggleStep={toggleStep}
        caughtPokemonIds={progress.caughtPokemonIds}
        onToggleCaught={toggleCaught}
        teamPokemonIds={progress.teamPokemonIds}
        manualAchievementIds={progress.manualAchievementIds}
        onToggleManualAchievement={toggleManualAchievement}
        liveData={liveData}
        showPokemonSprites={progress.showPokemonSprites}
        spriteStyle={progress.spriteStyle}
        compactMode={progress.compactMode}
        expertMode={progress.expertMode}
        floatingMapEnabled={progress.floatingMapEnabled}
      />
    </JourneyGate>
  );
}
