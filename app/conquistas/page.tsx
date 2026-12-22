'use client';

import { useRouter } from 'next/navigation';
import JourneyGate from '@/components/JourneyGate';
import RetroAchievementsView from '@/components/RetroAchievementsView';
import { usePlatinum } from '@/context/PlatinumContext';

export default function ConquistasPage() {
  const router = useRouter();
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
        onNavigateToChapter={(chapterId) => {
          setActiveChapterId(chapterId);
          router.push('/detonado');
        }}
      />
    </JourneyGate>
  );
}
