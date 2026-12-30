'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import JourneyGate from '@/components/JourneyGate';
import ObjectivesView from '@/components/ObjectivesView';
import RetroAchievementsView from '@/components/RetroAchievementsView';
import { usePlatinum } from '@/context/PlatinumContext';

function ConquistasPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSearchQuery = searchParams.get('busca') ?? '';
  const {
    progress,
    activeGame,
    toggleLivePolling,
    fetchRetroAchievements,
    isSyncing,
    liveData,
    lastError,
    newlyUnlockedTitles,
    toggleManualAchievement,
    setActiveChapterId,
  } = usePlatinum();

  return (
    <JourneyGate>
      {activeGame.type === 'objetivos' ? (
        <ObjectivesView
          activeGameId={progress.activeGameId}
          activeGameTitle={activeGame.title}
          completedIds={progress.manualAchievementIds}
          onToggleObjective={toggleManualAchievement}
          compactMode={progress.compactMode}
          expertMode={progress.expertMode}
          initialSearchQuery={initialSearchQuery}
          onNavigateToChapter={(chapterId) => {
            setActiveChapterId(chapterId);
            router.push('/detonado');
          }}
        />
      ) : (
        <RetroAchievementsView
          activeGameId={progress.activeGameId}
          activeGameTitle={activeGame.title}
          raUsername={progress.raUsername}
          raGameId={progress.raGameId}
          raLivePolling={progress.raLivePolling}
          onToggleLivePolling={toggleLivePolling}
          onTriggerSync={() => void fetchRetroAchievements()}
          isSyncing={isSyncing}
          liveData={liveData}
          lastError={lastError}
          newlyUnlockedTitles={newlyUnlockedTitles}
          manualAchievementIds={progress.manualAchievementIds}
          onToggleManualAchievement={toggleManualAchievement}
          compactMode={progress.compactMode}
          expertMode={progress.expertMode}
          initialSearchQuery={initialSearchQuery}
          onNavigateToChapter={(chapterId) => {
            setActiveChapterId(chapterId);
            router.push('/detonado');
          }}
        />
      )}
    </JourneyGate>
  );
}

export default function ConquistasPage() {
  return (
    <Suspense fallback={null}>
      <ConquistasPageContent />
    </Suspense>
  );
}
