'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { PlatinumProvider, usePlatinum } from '@/context/PlatinumContext';
import TopNav from '@/components/TopNav';
import MobileBottomBar from '@/components/MobileBottomBar';
import ProgressStrip from '@/components/ProgressStrip';
import OfflineIndicator from '@/components/OfflineIndicator';
import CloudSyncIndicator from '@/components/CloudSyncIndicator';
import GlobalSearchModal from '@/components/GlobalSearchModal';

const JOURNEY_PATHS = new Set([
  '/detonado',
  '/rotas',
  '/conquistas',
  '/guia',
]);

function ShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const {
    progress,
    activeGame,
    setActiveChapterId,
    totalSteps,
    totalTrackedEncounters,
    achievementsDoneCount,
    achievementsTotalCount,
    liveData,
  } = usePlatinum();

  const isJourneyRoute = JOURNEY_PATHS.has(pathname);
  const showWorkspaceChrome = progress.journeyStarted && isJourneyRoute;

  return (
    <div
      data-theme={progress.theme}
      data-display-font={progress.displayFontMode}
      data-compact={progress.compactMode ? 'true' : 'false'}
      data-expert={progress.expertMode ? 'true' : 'false'}
      className={`min-h-screen flex flex-col ${
        progress.journeyStarted ? 'pb-14 md:pb-0' : ''
      }`}
    >
      <TopNav
        journeyStarted={progress.journeyStarted}
        expertMode={progress.expertMode}
        activeGameTitle={activeGame.title}
        gameType={activeGame.type}
        starter={progress.starter}
        showPokemonSprites={progress.showPokemonSprites}
        spriteStyle={progress.spriteStyle}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {showWorkspaceChrome && (
        <ProgressStrip
          completedSteps={progress.completedStepIds.length}
          totalSteps={totalSteps}
          caughtCount={progress.caughtPokemonIds.length}
          totalTrackedEncounters={totalTrackedEncounters}
          achievementsDone={achievementsDoneCount}
          achievementsTotal={achievementsTotalCount}
          gameType={activeGame.type}
          raConnectedUsername={
            activeGame.type === 'objetivos'
              ? ''
              : liveData?.configured
              ? liveData.username ?? progress.raUsername
              : ''
          }
          compactMode={progress.compactMode}
        />
      )}

      {pathname !== '/settings' && <CloudSyncIndicator variant="alert" />}

      <main className="flex-1">{children}</main>

      {progress.journeyStarted && (
        <MobileBottomBar
          expertMode={progress.expertMode}
          gameType={activeGame.type}
        />
      )}

      {progress.journeyStarted && (
        <GlobalSearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          activeGameId={progress.activeGameId}
          activeGameTitle={activeGame.title}
          raGameId={progress.raGameId}
          liveData={liveData}
          onSelectChapter={setActiveChapterId}
        />
      )}

      <OfflineIndicator />
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <PlatinumProvider>
      <ShellInner>{children}</ShellInner>
    </PlatinumProvider>
  );
}
