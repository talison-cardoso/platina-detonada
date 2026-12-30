'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import { useAppTheme } from '@/hooks/useAppTheme';
import FloatingMapButton from '@/components/FloatingMapButton';
import KantoMapPanel from '@/components/KantoMapPanel';
import RegionMapPanel from '@/components/RegionMapPanel';
import {
  KANTO_CHAPTER_SEQUENCES,
  getKantoChapterNumberFromId,
  isKantoMapGame,
} from '@/data/kanto-map';
import {
  extractChapterNum,
  getRegionMapForGame,
} from '@/data/region-maps';
import {
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGen6PlusGame,
  isGoldSilverGame,
  isHgssGame,
  isPlatinumGame,
  isRbyGame,
  isRubySapphireGame,
} from '@/data/games';
import {
  getBuiltinAchievementsByGame,
  getChaptersForGame,
} from '@/data/game-registry';
import { resolveTeamSpeciesList } from '@/data/team-catalog';
import {
  getTranslationsCacheVersion,
  inferChapterForLiveAchievement,
  preloadGameTranslations,
  subscribeGameTranslations,
} from '@/lib/ra-translations';
import { adaptEncounterForGame } from '@/lib/version-adapter';
import { WalkthroughViewProps } from './walkthrough/types';
import {
  STARTER_EXTRA_ADVICE,
  STARTER_POKEMON_IDS,
} from './walkthrough/starter-advice';
import {
  ChapterMobilePicker,
  ChapterSidebar,
} from './walkthrough/ChapterNavigator';
import ChapterHeaderCard from './walkthrough/ChapterHeaderCard';
import ChapterChecklist from './walkthrough/ChapterChecklist';
import ChapterGymStrategy from './walkthrough/ChapterGymStrategy';
import ChapterCaptures from './walkthrough/ChapterCaptures';
import ChapterAchievements from './walkthrough/ChapterAchievements';

export default function WalkthroughView({
  activeGameId,
  raGameId,
  activeChapterId,
  onSelectChapter,
  starter,
  completedStepIds,
  onToggleStep,
  caughtPokemonIds,
  onToggleCaught,
  teamPokemonIds,
  manualAchievementIds,
  onToggleManualAchievement,
  liveData,
  showPokemonSprites,
  spriteStyle,
  compactMode = false,
  expertMode = false,
  floatingMapEnabled = false,
}: WalkthroughViewProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const [achLang, setAchLang] = useState<'pt' | 'en'>('pt');
  const [captureFilter, setCaptureFilter] = useState<'todas' | 'prioritarias'>(
    'todas'
  );
  const [stepFilter, setStepFilter] = useState<
    'todos' | 'pendentes' | 'perdiveis'
  >('todos');
  const [isMapOpen, setIsMapOpen] = useState(false);
  const stepsCardRef = useRef<HTMLDivElement | null>(null);
  const chapterNavRef = useRef<HTMLDivElement | null>(null);
  useSyncExternalStore(
    subscribeGameTranslations,
    getTranslationsCacheVersion,
    getTranslationsCacheVersion
  );

  useEffect(() => {
    if (raGameId > 0) {
      void preloadGameTranslations(raGameId || activeGameId);
    }
  }, [raGameId, activeGameId]);

  const { isOpen, setOpen, toggle, setAll } = useCollapsibleSections(
    !compactMode,
    `pokeplatina:ui-collapse:walkthrough:${activeGameId}`
  );

  const isKantoMapAvailable = isKantoMapGame(activeGameId);
  const regionMap = isKantoMapAvailable ? null : getRegionMapForGame(activeGameId);
  const isMapAvailable = isKantoMapAvailable || regionMap !== null;
  const isRby = isRbyGame(activeGameId);
  const isGen6 = isGen6PlusGame(activeGameId);
  const isGs = isGoldSilverGame(activeGameId);
  const isCrystal = isCrystalGame(activeGameId);
  const isHgss = isHgssGame(activeGameId);
  const isEmerald = isEmeraldGame(activeGameId);
  const isRs = isRubySapphireGame(activeGameId);
  const isDp = isDiamondPearlGame(activeGameId);
  const isPlatinum = isPlatinumGame(activeGameId);
  const isBw = isBlackWhiteGame(activeGameId);
  const isBw2 = isBlackWhite2Game(activeGameId);
  const chapters = getChaptersForGame(activeGameId);

  const chapterIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId)
  );
  const chapter = chapters[chapterIndex] ?? chapters[0];
  const prevChapter = chapterIndex > 0 ? chapters[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex < chapters.length - 1 ? chapters[chapterIndex + 1] : null;

  const renderMapPanel = (minimal: boolean, onClose: () => void) => {
    const focusKey = `walkthrough-${activeGameId}-${chapter.id}`;

    if (isKantoMapAvailable) {
      const chNum = getKantoChapterNumberFromId(chapter.id) ?? '01';
      const seq =
        KANTO_CHAPTER_SEQUENCES[chNum] ?? KANTO_CHAPTER_SEQUENCES['01'];
      return (
        <KantoMapPanel
          activeGameId={activeGameId}
          caughtPokemonIds={caughtPokemonIds}
          trailNodeIds={seq.trail}
          trailLabel={seq.trailLabel}
          initialSelectedNodeId={seq.focusNodeId}
          activeChapterId={chapter.id}
          focusKey={focusKey}
          minimal={minimal}
          onClose={onClose}
          onNavigateToChapter={onSelectChapter}
        />
      );
    }

    if (regionMap) {
      const chNum = extractChapterNum(chapter.id);
      const seq = regionMap.getChapterSequence(activeGameId, chapter.id, chNum);
      return (
        <RegionMapPanel
          regionMap={regionMap}
          activeGameId={activeGameId}
          caughtPokemonIds={caughtPokemonIds}
          trailNodeIds={seq.trail}
          trailLabel={seq.trailLabel}
          initialSelectedNodeId={seq.focusNodeId}
          activeChapterId={chapter.id}
          focusKey={focusKey}
          minimal={minimal}
          onClose={onClose}
          onNavigateToChapter={onSelectChapter}
        />
      );
    }

    return null;
  };

  const teamSpecies = resolveTeamSpeciesList(activeGameId, teamPokemonIds);
  const starterPokemonId = STARTER_POKEMON_IDS[starter] ?? 1;
  const starterDisplayName = starter.charAt(0).toUpperCase() + starter.slice(1);

  let nextPendingChapter: {
    chapter: (typeof chapters)[number];
    step: (typeof chapters)[number]['steps'][number];
  } | null = null;
  for (const ch of chapters) {
    const nextStep = ch.steps.find((s) => !completedStepIds.includes(s.id));
    if (nextStep) {
      nextPendingChapter = { chapter: ch, step: nextStep };
      break;
    }
  }

  const jumpToNextPending = () => {
    if (!nextPendingChapter) return;
    if (nextPendingChapter.chapter.id !== chapter.id) {
      onSelectChapter(nextPendingChapter.chapter.id);
    }
    if (!isOpen('steps-card', true)) {
      toggle('steps-card', true);
    }
    window.requestAnimationFrame(() => {
      stepsCardRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  const builtinAchievements = getBuiltinAchievementsByGame(
    activeGameId,
    raGameId
  );

  const chapterAchievements = builtinAchievements.filter((ach) =>
    chapter.relatedAchievementIds.includes(ach.id.replace(/^(lg|ss)-/, ''))
  );

  const hasLiveAchievements =
    raGameId > 0 &&
    Boolean(liveData?.configured) &&
    liveData?.gameId === raGameId &&
    Array.isArray(liveData?.achievements) &&
    (liveData?.achievements?.length ?? 0) > 0;

  const isGameOnlyLive = Boolean(liveData?.gameOnly);

  const chapterLiveAchievements = hasLiveAchievements
    ? (liveData?.achievements ?? []).filter(
        (ach) =>
          inferChapterForLiveAchievement(
            ach.title,
            ach.description,
            isRby || isRs || isDp || isGs || isCrystal || isBw || isBw2
              ? activeGameId
              : isPlatinum
              ? 'platinum'
              : isEmerald
              ? 'emerald'
              : isHgss
          ) === chapter.id
      )
    : [];

  const starterSpecificNote = STARTER_EXTRA_ADVICE[starter]?.[chapter.id];
  const adaptedEncounters = chapter.keyEncounters.map((enc) =>
    adaptEncounterForGame(enc, activeGameId)
  );
  const priorityEncounters = adaptedEncounters.filter(
    (enc) => enc.priority !== 'recomendado'
  );
  const visibleEncounters =
    captureFilter === 'prioritarias' && priorityEncounters.length > 0
      ? priorityEncounters
      : adaptedEncounters;

  const chapterDoneCount = chapter.steps.filter((s) =>
    completedStepIds.includes(s.id)
  ).length;
  const missableStepsInChapter = chapter.steps.filter((s) => s.isMissable);
  const effectiveStepFilter =
    stepFilter === 'perdiveis' && missableStepsInChapter.length === 0
      ? 'todos'
      : stepFilter;
  const visibleSteps = chapter.steps.filter((s) => {
    if (effectiveStepFilter === 'pendentes') {
      return !completedStepIds.includes(s.id);
    }
    if (effectiveStepFilter === 'perdiveis') {
      return Boolean(s.isMissable);
    }
    return true;
  });
  const firstPendingStepInChapter = chapter.steps.find(
    (s) => !completedStepIds.includes(s.id)
  );

  const chapterCollapsibleIds = [
    'header-details',
    ...chapter.steps.map((s) => `step-${s.id}`),
    'gym',
    'captures',
    'achievements',
  ];

  const allStepDescIds = chapter.steps.map((s) => `step-${s.id}`);
  const anyStepDescOpen = chapter.steps.some((s) => {
    const isDone = completedStepIds.includes(s.id);
    return isOpen(`step-${s.id}`, !isDone && !compactMode);
  });

  return (
    <div
      className={`mx-auto max-w-[1360px] px-4 sm:px-6 ${
        compactMode ? 'py-4' : 'py-5 lg:py-7'
      }`}
    >
      {/* Mobile / Tablet Compact Chapter Picker */}
      <ChapterMobilePicker
        chapters={chapters}
        chapter={chapter}
        chapterIndex={chapterIndex}
        completedStepIds={completedStepIds}
        onSelectChapter={onSelectChapter}
        isVibrant={isVibrant}
        tokens={tokens}
      />

      <div
        className={`grid grid-cols-1 lg:grid-cols-12 ${
          compactMode ? 'gap-4' : 'gap-6'
        }`}
      >
        {/* Desktop Sidebar Chapter Navigator */}
        <ChapterSidebar
          chapters={chapters}
          chapter={chapter}
          completedStepIds={completedStepIds}
          onSelectChapter={onSelectChapter}
          compactMode={compactMode}
          isVibrant={isVibrant}
          tokens={tokens}
        />

        {/* Main Chapter Content */}
        <div
          className={`lg:col-span-8 xl:col-span-9 ${
            compactMode ? 'space-y-3.5' : 'space-y-5'
          }`}
        >
          {/* Focused Chapter Header Card */}
          <ChapterHeaderCard
            activeGameId={activeGameId}
            chapter={chapter}
            nextPendingChapter={nextPendingChapter}
            jumpToNextPending={jumpToNextPending}
            chapterCollapsibleIds={chapterCollapsibleIds}
            isMapAvailable={isMapAvailable}
            isMapOpen={isMapOpen}
            onToggleMap={() => setIsMapOpen((prev) => !prev)}
            isOpen={isOpen}
            toggle={toggle}
            setAll={setAll}
            starterPokemonId={starterPokemonId}
            starterDisplayName={starterDisplayName}
            starterSpecificNote={starterSpecificNote}
            showPokemonSprites={showPokemonSprites}
            spriteStyle={spriteStyle}
            compactMode={compactMode}
            expertMode={expertMode}
            isVibrant={isVibrant}
            tokens={tokens}
          />

          {isMapOpen && renderMapPanel(false, () => setIsMapOpen(false))}

          {/* Checklist Steps */}
          <ChapterChecklist
            stepsCardRef={stepsCardRef}
            activeGameId={activeGameId}
            chapter={chapter}
            chapterDoneCount={chapterDoneCount}
            completedStepIds={completedStepIds}
            onToggleStep={onToggleStep}
            visibleSteps={visibleSteps}
            firstPendingStepInChapter={firstPendingStepInChapter}
            missableStepsInChapter={missableStepsInChapter}
            effectiveStepFilter={effectiveStepFilter}
            onSetStepFilter={setStepFilter}
            allStepDescIds={allStepDescIds}
            anyStepDescOpen={anyStepDescOpen}
            nextPendingChapter={nextPendingChapter}
            jumpToNextPending={jumpToNextPending}
            chapterAchievements={chapterAchievements}
            builtinAchievements={builtinAchievements}
            isOpen={isOpen}
            setOpen={setOpen}
            toggle={toggle}
            setAll={setAll}
            compactMode={compactMode}
            expertMode={expertMode}
            isVibrant={isVibrant}
            tokens={tokens}
          />

          {/* Gym / Boss Strategy */}
          <ChapterGymStrategy
            activeGameId={activeGameId}
            chapter={chapter}
            teamSpecies={teamSpecies}
            isRby={isRby}
            isGen6={isGen6}
            isOpen={isOpen}
            toggle={toggle}
            showPokemonSprites={showPokemonSprites}
            spriteStyle={spriteStyle}
            compactMode={compactMode}
            expertMode={expertMode}
            isVibrant={isVibrant}
            tokens={tokens}
          />

          {/* Key Chapter Captures */}
          <ChapterCaptures
            chapterId={chapter.id}
            adaptedEncounters={adaptedEncounters}
            priorityEncounters={priorityEncounters}
            visibleEncounters={visibleEncounters}
            captureFilter={captureFilter}
            onSetCaptureFilter={setCaptureFilter}
            caughtPokemonIds={caughtPokemonIds}
            onToggleCaught={onToggleCaught}
            showPokemonSprites={showPokemonSprites}
            spriteStyle={spriteStyle}
            isOpen={isOpen}
            toggle={toggle}
            compactMode={compactMode}
            expertMode={expertMode}
            isVibrant={isVibrant}
            tokens={tokens}
          />

          {/* Related Achievements (Live RA matched or Official Built-in Set) */}
          <ChapterAchievements
            activeGameId={activeGameId}
            raGameId={raGameId}
            hasLiveAchievements={hasLiveAchievements}
            isGameOnlyLive={isGameOnlyLive}
            chapterLiveAchievements={chapterLiveAchievements}
            chapterAchievements={chapterAchievements}
            manualAchievementIds={manualAchievementIds}
            onToggleManualAchievement={onToggleManualAchievement}
            achLang={achLang}
            onSetAchLang={setAchLang}
            isOpen={isOpen}
            toggle={toggle}
            compactMode={compactMode}
            expertMode={expertMode}
            isVibrant={isVibrant}
            tokens={tokens}
          />

          {/* Chapter Prev / Next Navigation */}
          <div
            ref={chapterNavRef}
            className="flex items-center justify-between gap-3 pt-1"
          >
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChapter.id)}
                className={
                  isVibrant
                    ? `inline-flex items-center gap-1.5 min-w-0 ${tokens.controls.buttonOutline}`
                    : 'inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors min-w-0'
                }
              >
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">Cap. {prevChapter.number}</span>
              </button>
            ) : (
              <div />
            )}

            {nextChapter && (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChapter.id)}
                className={
                  isVibrant
                    ? `inline-flex items-center gap-1.5 min-w-0 ${tokens.controls.buttonPrimary}`
                    : 'inline-flex items-center gap-1.5 rounded-full bg-red-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-red-800 transition-colors min-w-0 shadow-xs'
                }
              >
                <span className="truncate">
                  Próximo: Cap. {nextChapter.number}
                </span>
                <ChevronRight
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>
      </div>

      {floatingMapEnabled && isMapAvailable && (
        <FloatingMapButton
          regionName={
            isKantoMapAvailable ? 'Kanto' : regionMap?.shortName ?? 'região'
          }
          avoidRef={chapterNavRef}
          renderMap={(onClose) => renderMapPanel(true, onClose)}
        />
      )}
    </div>
  );
}
