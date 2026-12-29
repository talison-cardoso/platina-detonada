'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import { POKEMON_GAMES } from '@/data/games';
import { useAppTheme } from '@/hooks/useAppTheme';
import { PokemonGameModule, StarterId } from '@/lib/types';
import type { GameGalleryViewProps } from './game-gallery/types';
import { getStarterOptionsForGame } from './game-gallery/starter-options';
import GalleryHeader from './game-gallery/GalleryHeader';
import PlayableGamesGrid from './game-gallery/PlayableGamesGrid';
import UpcomingGamesSection from './game-gallery/UpcomingGamesSection';
import StarterSelectModal from './game-gallery/StarterSelectModal';
import ComingSoonModal from './game-gallery/ComingSoonModal';
import GameDetailsModal from './game-gallery/GameDetailsModal';

export default function GameGalleryView({
  activeGameId,
  journeyStarted,
  savesByGameId,
  favoriteGameIds,
  lockedStarter,
  completedSteps,
  totalSteps,
  showPokemonSprites,
  spriteStyle,
  compactMode = false,
  expertMode = false,
  onToggleFavoriteGame,
  onStartNewSave,
  onSwitchToGame,
  onContinueActiveSave,
}: GameGalleryViewProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const { isOpen, toggle } = useCollapsibleSections(
    !compactMode,
    'pokeplatina:ui-collapse:gallery'
  );
  const [configuringGame, setConfiguringGame] =
    useState<PokemonGameModule | null>(null);
  const [selectedStarter, setSelectedStarter] =
    useState<StarterId>(lockedStarter);
  const [pendingNoticeGame, setPendingNoticeGame] =
    useState<PokemonGameModule | null>(null);
  const [infoGame, setInfoGame] = useState<PokemonGameModule | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [activeTypeFilter, setActiveTypeFilter] = useState<'ALL' | 'RA' | 'NO_RA'>('ALL');
  const [hoveredBeastStarter, setHoveredBeastStarter] =
    useState<StarterId | null>(null);
  const [pinnedBeastStarter, setPinnedBeastStarter] =
    useState<StarterId | null>(null);
  const [navigatingAction, setNavigatingAction] = useState<
    'start' | 'continue' | null
  >(null);
  const [, startTransition] = useTransition();
  const starterPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!pinnedBeastStarter) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        starterPanelRef.current &&
        !starterPanelRef.current.contains(event.target as Node)
      ) {
        setPinnedBeastStarter(null);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () =>
      document.removeEventListener('pointerdown', handlePointerDown);
  }, [pinnedBeastStarter]);

  useEffect(() => {
    if (!configuringGame && !pendingNoticeGame && !infoGame) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPinnedBeastStarter(null);
        setConfiguringGame(null);
        setPendingNoticeGame(null);
        setInfoGame(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [configuringGame, pendingNoticeGame, infoGame]);

  const availableGames = POKEMON_GAMES.filter((g) => g.status === 'available');
  const upcomingGames = POKEMON_GAMES.filter((g) => g.status !== 'available');

  const favoriteSet = new Set(favoriteGameIds);
  const favoriteCount = availableGames.filter((g) => favoriteSet.has(g.id)).length;
  const platformOrder = ['GB', 'GBC', 'GBA', 'NDS', '3DS', 'Switch'];
  const uniquePlatforms = Array.from(
    new Set([...availableGames.map((g) => g.platform), '3DS', 'Switch'])
  ).sort((a, b) => {
    const ia = platformOrder.indexOf(a);
    const ib = platformOrder.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  const filteredGames = availableGames
    .filter((game) => {
      if (activeTypeFilter === 'RA' && game.type !== 'retroachievements') {
        return false;
      }
      if (activeTypeFilter === 'NO_RA' && game.type !== 'objetivos') {
        return false;
      }
      if (activeFilter === 'FAV') return favoriteSet.has(game.id);
      if (activeFilter === 'ALL') return true;
      return game.platform === activeFilter;
    })
    .sort((a, b) => {
      const aFav = favoriteSet.has(a.id) ? 0 : 1;
      const bFav = favoriteSet.has(b.id) ? 0 : 1;
      return aFav - bFav;
    });

  const activeGameObj =
    POKEMON_GAMES.find((g) => g.id === activeGameId) ?? POKEMON_GAMES[0];
  const isNavigating = navigatingAction !== null;

  const activeStarterOptions = getStarterOptionsForGame(
    configuringGame ? configuringGame.id : ''
  );

  const triggerContinueSave = () => {
    if (isNavigating) return;
    setNavigatingAction('continue');
    startTransition(() => {
      onContinueActiveSave();
    });
  };

  const triggerSwitchToGame = (gameId: string) => {
    if (isNavigating) return;
    setNavigatingAction('continue');
    startTransition(() => {
      onSwitchToGame(gameId);
    });
  };

  const triggerStartSave = (gameId: string, starter: StarterId) => {
    if (isNavigating) return;
    setNavigatingAction('start');
    startTransition(() => {
      onStartNewSave(gameId, starter);
    });
  };

  const handleCardClick = (game: PokemonGameModule) => {
    if (game.status !== 'available') {
      setConfiguringGame(null);
      setPendingNoticeGame(game);
      return;
    }

    setPendingNoticeGame(null);
    setPinnedBeastStarter(null);

    const existingSave = savesByGameId[game.id];
    if (journeyStarted && activeGameId === game.id) {
      triggerContinueSave();
    } else if (existingSave?.journeyStarted) {
      triggerSwitchToGame(game.id);
    } else {
      const optionsForGame = getStarterOptionsForGame(game.id);
      const defaultStarter = optionsForGame[0].id;
      setSelectedStarter(defaultStarter);
      setConfiguringGame(game);
    }
  };

  return (
    <div
      className={`mx-auto max-w-[1360px] px-4 sm:px-6 ${
        compactMode ? 'py-4 space-y-4' : 'py-5 lg:py-7 space-y-5'
      }`}
    >
      {/* Unified Header Card + Clean Platform & Favorites Filter Row */}
      <GalleryHeader
        journeyStarted={journeyStarted}
        activeGameObj={activeGameObj}
        lockedStarter={lockedStarter}
        isNavigating={isNavigating}
        navigatingAction={navigatingAction}
        onContinueSave={triggerContinueSave}
        uniquePlatforms={uniquePlatforms}
        activeFilter={activeFilter}
        onSetActiveFilter={setActiveFilter}
        activeTypeFilter={activeTypeFilter}
        onSetActiveTypeFilter={setActiveTypeFilter}
        favoriteCount={favoriteCount}
        availableGamesCount={availableGames.length}
        filteredGamesCount={filteredGames.length}
        compactMode={compactMode}
        isVibrant={isVibrant}
        tokens={tokens}
      />

      {/* Playable Games Grid */}
      <PlayableGamesGrid
        filteredGames={filteredGames}
        activeGameId={activeGameId}
        journeyStarted={journeyStarted}
        savesByGameId={savesByGameId}
        favoriteSet={favoriteSet}
        completedSteps={completedSteps}
        totalSteps={totalSteps}
        activeFilter={activeFilter}
        activeTypeFilter={activeTypeFilter}
        onResetFilters={() => {
          setActiveFilter('ALL');
          setActiveTypeFilter('ALL');
        }}
        onCardClick={handleCardClick}
        onToggleFavoriteGame={onToggleFavoriteGame}
        onOpenInfoGame={setInfoGame}
        showPokemonSprites={showPokemonSprites}
        spriteStyle={spriteStyle}
        compactMode={compactMode}
        isVibrant={isVibrant}
        tokens={tokens}
      />

      {/* Upcoming Games (Secondary Section) */}
      <UpcomingGamesSection
        upcomingGames={upcomingGames}
        onCardClick={handleCardClick}
        onOpenInfoGame={setInfoGame}
        isVibrant={isVibrant}
        tokens={tokens}
      />

      {/* Centered Modal: Starter Selection */}
      <StarterSelectModal
        configuringGame={configuringGame}
        starterPanelRef={starterPanelRef}
        activeStarterOptions={activeStarterOptions}
        selectedStarter={selectedStarter}
        onSelectStarter={setSelectedStarter}
        hoveredBeastStarter={hoveredBeastStarter}
        onHoverBeastStarter={setHoveredBeastStarter}
        pinnedBeastStarter={pinnedBeastStarter}
        onSetPinnedBeastStarter={setPinnedBeastStarter}
        savesByGameId={savesByGameId}
        isNavigating={isNavigating}
        navigatingAction={navigatingAction}
        onClose={() => {
          setPinnedBeastStarter(null);
          setConfiguringGame(null);
        }}
        onStartSave={triggerStartSave}
        isOpen={isOpen}
        toggle={toggle}
        showPokemonSprites={showPokemonSprites}
        spriteStyle={spriteStyle}
        expertMode={expertMode}
        isVibrant={isVibrant}
        tokens={tokens}
      />

      {/* Centered Modal: Coming Soon Notice */}
      <ComingSoonModal
        pendingNoticeGame={pendingNoticeGame}
        onClose={() => setPendingNoticeGame(null)}
        onStartGame={handleCardClick}
        isVibrant={isVibrant}
        tokens={tokens}
      />

      {/* Centered Modal: Game Details & Trivia */}
      <GameDetailsModal
        infoGame={infoGame}
        activeGameId={activeGameId}
        journeyStarted={journeyStarted}
        savesByGameId={savesByGameId}
        onClose={() => setInfoGame(null)}
        onStartOrContinue={handleCardClick}
        showPokemonSprites={showPokemonSprites}
        spriteStyle={spriteStyle}
        isVibrant={isVibrant}
        tokens={tokens}
      />
    </div>
  );
}
