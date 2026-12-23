'use client';

import { usePathname } from 'next/navigation';
import { PlatinumProvider, usePlatinum } from '@/context/PlatinumContext';
import TopNav from '@/components/TopNav';
import MobileBottomBar from '@/components/MobileBottomBar';
import ProgressStrip from '@/components/ProgressStrip';
import OfflineIndicator from '@/components/OfflineIndicator';
import CloudSyncIndicator from '@/components/CloudSyncIndicator';

const JOURNEY_PATHS = new Set([
  '/detonado',
  '/rotas',
  '/conquistas',
  '/guia',
]);

function ShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    progress,
    activeGame,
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
