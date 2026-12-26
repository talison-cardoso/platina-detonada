'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleOff,
  Clock,
  Download,
  Map as MapIcon,
  MonitorSmartphone,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  Trophy,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import CloudSyncCard from '@/components/CloudSyncCard';
import PokemonSprite from '@/components/PokemonSprite';
import PokemonTypeBadge from '@/components/PokemonTypeBadge';
import PWAInstallButton from '@/components/PWAInstallButton';
import ThemeSelectorSection from '@/components/ThemeSelectorSection';
import { usePlatinum } from '@/context/PlatinumContext';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import {
  LocalBackupPayload,
  parseBackupFileContent,
} from '@/lib/storage';
import {
  DisplayFontMode,
  GameSaveState,
  GlobalPreferencesState,
  SpriteStyle,
  StarterId,
  TypeBadgeDisplay,
  TypeBadgeStyle,
  UserProgressState,
} from '@/lib/types';
import { getChaptersForGame } from '@/data/game-registry';
import {
  POKEMON_GAMES,
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGoldSilverGame,
  isHgssGame,
  isPlatinumGame,
  isRedBlueGame,
  isRubySapphireGame,
  isYellowGame,
  isXyGame,
  isOrasGame,
  isSunMoonGame,
  isUltraSunMoonGame,
  isLetsGoGame,
  isSwordShieldGame,
  isBdspGame,
  isLegendsArceusGame,
  isScarletVioletGame,
  isLegendsZaGame,
} from '@/data/games';
import { playCatchSound } from '@/lib/sound-effects';

interface PokeApiTestResult {
  id: number;
  name: string;
  types: string[];
}

const STARTER_META: Record<
  StarterId,
  { id: number; name: string; type: string }
> = {
  bulbasaur: { id: 1, name: 'Bulbasaur', type: 'Planta / Veneno' },
  charmander: { id: 4, name: 'Charmander', type: 'Fogo' },
  squirtle: { id: 7, name: 'Squirtle', type: 'Água' },
  pikachu: { id: 25, name: 'Pikachu', type: 'Elétrico' },
  chikorita: { id: 152, name: 'Chikorita', type: 'Planta' },
  cyndaquil: { id: 155, name: 'Cyndaquil', type: 'Fogo' },
  totodile: { id: 158, name: 'Totodile', type: 'Água' },
  treecko: { id: 252, name: 'Treecko', type: 'Planta' },
  torchic: { id: 255, name: 'Torchic', type: 'Fogo' },
  mudkip: { id: 258, name: 'Mudkip', type: 'Água' },
  turtwig: { id: 387, name: 'Turtwig', type: 'Planta' },
  chimchar: { id: 390, name: 'Chimchar', type: 'Fogo' },
  piplup: { id: 393, name: 'Piplup', type: 'Água' },
  snivy: { id: 495, name: 'Snivy', type: 'Planta' },
  tepig: { id: 498, name: 'Tepig', type: 'Fogo' },
  oshawott: { id: 501, name: 'Oshawott', type: 'Água' },
  chespin: { id: 650, name: 'Chespin', type: 'Planta' },
  fennekin: { id: 653, name: 'Fennekin', type: 'Fogo' },
  froakie: { id: 656, name: 'Froakie', type: 'Água' },
  rowlet: { id: 722, name: 'Rowlet', type: 'Planta' },
  litten: { id: 725, name: 'Litten', type: 'Fogo' },
  popplio: { id: 728, name: 'Popplio', type: 'Água' },
  eevee: { id: 133, name: 'Eevee', type: 'Normal' },
  grookey: { id: 810, name: 'Grookey', type: 'Planta' },
  scorbunny: { id: 813, name: 'Scorbunny', type: 'Fogo' },
  sobble: { id: 816, name: 'Sobble', type: 'Água' },
  sprigatito: { id: 906, name: 'Sprigatito', type: 'Planta' },
  fuecoco: { id: 909, name: 'Fuecoco', type: 'Fogo' },
  quaxly: { id: 912, name: 'Quaxly', type: 'Água' },
};

export default function SettingsView() {
  const router = useRouter();
  const {
    progress,
    globalPreferences,
    savesByGameId,
    activeGame,
    totalSteps,
    totalTrackedEncounters,
    achievementsDoneCount,
    achievementsTotalCount,
    switchToGame,
    setRaUsername,
    setRaGameId,
    toggleLivePolling,
    setShowPokemonSprites,
    setSpriteStyle,
    setDisplayFontMode,
    setTypeBadgeStyle,
    setTypeBadgeDisplay,
    setCompactMode,
    setExpertMode,
    setFloatingMapEnabled,
    setSoundEffectsEnabled,
    fetchRetroAchievements,
    isSyncing,
    lastError,
    liveData,
    importBackup,
    resetSave,
  } = usePlatinum();

  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';

  const compactMode = progress.compactMode;
  const expertMode = progress.expertMode;
  const { isOpen, setOpen, toggle } = useCollapsibleSections(
    !compactMode,
    'pokeplatina:ui-collapse:settings'
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncHash = () => {
      if (window.location.hash === '#nuvem') {
        setOpen('cloud', true);
        window.setTimeout(() => {
          const el = document.getElementById('nuvem');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 80);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [setOpen]);

  const [syncedRaUsername, setSyncedRaUsername] = useState(progress.raUsername);
  const [usernameInput, setUsernameInput] = useState(progress.raUsername);
  if (progress.raUsername !== syncedRaUsername) {
    setSyncedRaUsername(progress.raUsername);
    setUsernameInput(progress.raUsername);
  }

  const [savedFeedback, setSavedFeedback] = useState(false);
  const [confirmNewSave, setConfirmNewSave] = useState(false);
  const otherSavesOpen = isOpen('other-saves', !progress.journeyStarted);
  const [confirmDeleteGameId, setConfirmDeleteGameId] = useState<string | null>(
    null
  );

  // Local backup export / import state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [pendingBackup, setPendingBackup] = useState<{
    fileName: string;
    progress: UserProgressState;
    global: GlobalPreferencesState;
    saves: Record<string, GameSaveState>;
    exportedAt: string | null;
  } | null>(null);

  // PokéAPI test lookup state
  const [pokeTestLoading, setPokeTestLoading] = useState(false);
  const [pokeTestData, setPokeTestData] = useState<PokeApiTestResult | null>(
    null
  );
  const [pokeTestError, setPokeTestError] = useState<string | null>(null);

  const starterInfo = STARTER_META[progress.starter] ?? STARTER_META.bulbasaur;
  const samplePreviewId = progress.journeyStarted ? starterInfo.id : 25;
  const samplePreviewName = progress.journeyStarted
    ? starterInfo.name
    : 'Pikachu';
  const spriteFrameClass = isVibrant
    ? 'border-2 border-slate-900 bg-slate-50'
    : undefined;

  const handleSaveRa = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = usernameInput.trim();
    setRaUsername(cleaned);
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2500);
    if (cleaned) {
      await fetchRetroAchievements(cleaned);
    }
  };

  const handleTestPokeApi = async () => {
    setPokeTestLoading(true);
    setPokeTestError(null);

    try {
      const res = await fetch(`/api/pokeapi?id=${samplePreviewId}`);
      const json = (await res.json()) as PokeApiTestResult & {
        error?: string;
      };
      if (!res.ok || json.error) {
        setPokeTestError(json.error ?? 'Erro ao testar PokéAPI.');
        return;
      }
      setPokeTestData(json);
    } catch {
      setPokeTestError('Não foi possível conectar à PokéAPI.');
    } finally {
      setPokeTestLoading(false);
    }
  };

  const handleExportBackup = () => {
    setImportError(null);
    const payload: LocalBackupPayload = {
      app: 'platina-detonada',
      version: 2,
      exportedAt: new Date().toISOString(),
      progress,
      global: globalPreferences,
      saves: savesByGameId,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const savedCount = Object.keys(savesByGameId).length;
    const gameSlug =
      savedCount > 1
        ? 'todos-saves'
        : progress.journeyStarted
        ? progress.activeGameId
        : 'global';
    const link = document.createElement('a');
    link.href = url;
    link.download = `platina-detonada-backup-${gameSlug}-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setExportSuccess(true);
    window.setTimeout(() => setExportSuccess(false), 3000);
  };

  const handleSelectImportFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setImportError(null);
    setImportSuccess(false);
    setPendingBackup(null);

    if (file.size > 2 * 1024 * 1024) {
      setImportError('Arquivo muito grande (limite máximo de 2 MB).');
      return;
    }

    try {
      const text = await file.text();
      const parsed = parseBackupFileContent(text);
      if (!parsed.ok) {
        setImportError(parsed.error);
        return;
      }
      setPendingBackup({
        fileName: file.name,
        progress: parsed.progress,
        global: parsed.global,
        saves: parsed.saves,
        exportedAt: parsed.exportedAt,
      });
    } catch {
      setImportError('Não foi possível ler o arquivo selecionado.');
    }
  };

  const handleApplyImport = () => {
    if (!pendingBackup) return;
    importBackup(pendingBackup.global, pendingBackup.saves);
    setUsernameInput(pendingBackup.global.raUsername);
    setPendingBackup(null);
    setImportError(null);
    setImportSuccess(true);
    window.setTimeout(() => setImportSuccess(false), 3500);
  };

  const otherSavedGames = Object.values(savesByGameId)
    .filter((s) => s.journeyStarted && s.gameId !== progress.activeGameId)
    .sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''));

  const rowPad = compactMode ? 'p-4' : 'p-5 sm:px-6 sm:py-5';
  const headerPad = compactMode ? 'px-4 py-3' : 'px-5 py-4 sm:px-6';
  const pageTitleText = progress.journeyStarted ? 'Ajustes' : 'Ajustes Globais';
  const pageSubtitleText = progress.journeyStarted
    ? `Gerencie seu save de ${activeGame.title}, conta do RetroAchievements e preferências do aplicativo.`
    : 'Configure sua conta do RetroAchievements, sprites da PokéAPI, estilo visual e exibição antes de escolher um jogo.';

  const activeSaveControls = progress.journeyStarted ? (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between min-w-0">
      <div className="flex items-center gap-3.5 min-w-0">
        <PokemonSprite
          pokemonId={starterInfo.id}
          name={starterInfo.name}
          enabled={progress.showPokemonSprites}
          styleMode={progress.spriteStyle}
          size="md"
          frameClassName={spriteFrameClass}
        />
        <div className="min-w-0">
          <p className={tokens.typography.metaText}>
            <span className={tokens.typography.kickerAccent}>Save atual</span>
            <span aria-hidden="true" className="mx-1.5 text-slate-300">
              ·
            </span>
            <span className="font-semibold text-slate-800">
              {activeGame.title}
            </span>
          </p>
          <h2 className="mt-0.5 font-display text-base font-bold text-slate-900 truncate">
            Inicial: {starterInfo.name}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 font-mono tabular-nums">
            Etapas {progress.completedStepIds.length}/{totalSteps} · Capturas{' '}
            {progress.caughtPokemonIds.length}/{totalTrackedEncounters} ·
            Conquistas {achievementsDoneCount}/{achievementsTotalCount}
          </p>
        </div>
      </div>

      {!confirmNewSave ? (
        <button
          type="button"
          onClick={() => setConfirmNewSave(true)}
          className={`inline-flex items-center gap-2 self-start sm:self-auto shrink-0 ${tokens.controls.buttonOutline}`}
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          <span>Novo save</span>
        </button>
      ) : (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5">
          <span className="text-xs font-medium text-red-900">
            Reiniciar apenas o save de {activeGame.title} e escolher outro
            inicial? Os outros jogos continuam intactos.
          </span>
          <button
            type="button"
            onClick={() => {
              resetSave(progress.activeGameId);
              setConfirmNewSave(false);
              router.push('/');
            }}
            className={tokens.controls.buttonDanger}
          >
            Confirmar
          </button>
          <button
            type="button"
            onClick={() => setConfirmNewSave(false)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 whitespace-nowrap"
          >
            Cancelar
          </button>
        </div>
      )}
    </div>
  ) : (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="font-display text-base font-bold text-slate-900">
          {otherSavedGames.length > 0
            ? 'Nenhum save selecionado no momento'
            : 'Nenhum jogo selecionado'}
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">
          {otherSavedGames.length > 0
            ? 'Cada jogo mantém seu próprio save independente. Carregue um save abaixo ou escolha outro jogo na tela inicial.'
            : 'Ao escolher Red, Blue, Yellow, Gold, Silver, Crystal, FireRed, LeafGreen, Ruby, Sapphire, Emerald, Diamond, Pearl, Platinum, HeartGold ou SoulSilver na tela inicial, o inicial escolhido e o gerenciamento do save ficarão disponíveis aqui.'}
        </p>
      </div>
      <Link
        href="/"
        className={`inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0 ${tokens.controls.buttonSecondary}`}
      >
        <span>Escolher jogo</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </div>
  );

  const otherSavesBlock = otherSavedGames.length > 0 && (
    <div className="pt-3.5 border-t border-slate-200/70 space-y-2.5">
      <button
        type="button"
        onClick={() => toggle('other-saves', !progress.journeyStarted)}
        aria-expanded={otherSavesOpen}
        className="w-full flex items-center justify-between gap-3 rounded-lg py-0.5 text-left group"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
            Outros saves salvos ({otherSavedGames.length})
          </span>
          {!otherSavesOpen && (
            <span className="hidden sm:inline text-[11px] text-slate-400 truncate">
              — Clique para trocar ou gerenciar saves
            </span>
          )}
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 group-hover:text-slate-900 shrink-0 transition-colors">
          <span>{otherSavesOpen ? 'Ocultar' : 'Mostrar'}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
              otherSavesOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </span>
      </button>

      {otherSavesOpen && (
        <div className="max-h-[248px] overflow-y-auto pr-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {otherSavedGames.map((save) => {
            const gameMeta = POKEMON_GAMES.find((g) => g.id === save.gameId);
            const saveStarter =
              STARTER_META[save.starter] ?? STARTER_META.bulbasaur;
            const gameTotalSteps = getChaptersForGame(save.gameId).reduce(
              (acc, ch) => acc + ch.steps.length,
              0
            );
            const isConfirmingDelete = confirmDeleteGameId === save.gameId;

            return (
              <div
                key={save.gameId}
                className={`flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between px-3 py-2 ${tokens.surfaces.cardMuted}`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <PokemonSprite
                    pokemonId={saveStarter.id}
                    name={saveStarter.name}
                    enabled={progress.showPokemonSprites}
                    styleMode={progress.spriteStyle}
                    size="sm"
                    frameClassName={spriteFrameClass}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate">
                      {gameMeta?.title ?? save.gameId}
                    </p>
                    <p className="text-[11px] text-slate-500 font-mono tabular-nums">
                      {saveStarter.name} · {save.completedStepIds.length}/
                      {gameTotalSteps}
                    </p>
                  </div>
                </div>

                {isConfirmingDelete ? (
                  <div className="flex items-center gap-1 self-end sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        resetSave(save.gameId);
                        setConfirmDeleteGameId(null);
                      }}
                      className="rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-red-700"
                    >
                      Apagar
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteGameId(null)}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700"
                    >
                      Não
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        switchToGame(save.gameId);
                        router.push('/detonado');
                      }}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      Carregar
                    </button>
                    {progress.journeyStarted && (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteGameId(save.gameId)}
                        className="rounded-lg px-2 py-1 text-[11px] font-medium text-slate-500 hover:bg-red-50 hover:text-red-700"
                        title={`Apagar save de ${gameMeta?.title ?? save.gameId}`}
                      >
                        Apagar
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const preferencesSummary = `${compactMode ? 'Compacto' : 'Padrão'} · ${
    expertMode ? 'Sem dicas' : 'Com dicas'
  } · ${
    progress.displayFontMode === 'retro' ? 'Fonte retrô' : 'Fonte moderna'
  } · ${progress.soundEffectsEnabled ? 'Sons ativos' : 'Sons desativados'} · ${
    progress.showPokemonSprites ? 'Sprites ativos' : 'Sprites ocultos'
  } · Tipos: ${
    progress.typeBadgeStyle === 'auto'
      ? `Tema (${isVibrant ? 'Colorido' : 'Translúcido'})`
      : progress.typeBadgeStyle === 'soft'
      ? 'Translúcido'
      : progress.typeBadgeStyle === 'solid'
      ? 'Colorido'
      : 'Dividido'
  }`;

  const preferencesCard = (
    <section className={`${tokens.surfaces.card} overflow-hidden`}>
      <button
        type="button"
        onClick={() => toggle('preferences')}
        aria-expanded={isOpen('preferences')}
        className={`w-full text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors ${
          isOpen('preferences') ? tokens.surfaces.headerBand : ''
        } ${headerPad}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className={tokens.badges.iconWrapPrimary} aria-hidden="true">
            <SlidersHorizontal className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h2 className={tokens.typography.sectionTitle}>
              Preferências de Exibição e Guia
            </h2>
            {!isOpen('preferences') && (
              <p className="mt-0.5 text-xs text-slate-500 truncate">
                {preferencesSummary}
              </p>
            )}
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen('preferences') ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen('preferences') && (
      <div className={`border-t ${tokens.surfaces.divider} divide-y`}>
        {/* Display Density Mode: Padrão / Compacto */}
        <div
          className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${rowPad}`}
        >
          <div className="min-w-0 max-w-lg">
            <h3 className={tokens.typography.rowTitle}>Modo de exibição</h3>
            <p className={tokens.typography.rowDescription}>
              No Padrão, os blocos abrem expandidos com o texto completo; no
              Compacto, iniciam minimizados e com espaçamento enxuto.
            </p>
          </div>
          <div
            role="group"
            aria-label="Modo de exibição do aplicativo"
            className={`${tokens.controls.segmentedTrack} self-start sm:self-auto shrink-0`}
          >
            <button
              type="button"
              onClick={() => setCompactMode(false)}
              className={`rounded-full border border-transparent px-4 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                !compactMode
                  ? tokens.controls.segmentedActive
                  : tokens.controls.segmentedInactive
              }`}
            >
              Padrão
            </button>
            <button
              type="button"
              onClick={() => setCompactMode(true)}
              className={`rounded-full border border-transparent px-4 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                compactMode
                  ? tokens.controls.segmentedActive
                  : tokens.controls.segmentedInactive
              }`}
            >
              Compacto
            </button>
          </div>
        </div>

        {/* Hints / Expert Mode: Com dicas / Sem dicas */}
        <div
          className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${rowPad}`}
        >
          <div className="min-w-0 max-w-lg">
            <h3 className={tokens.typography.rowTitle}>
              Dicas e descrições no guia
            </h3>
            <p className={tokens.typography.rowDescription}>
              Escolha entre exibir descrições completas e dicas de captura, ou
              manter apenas os títulos objetivos e alertas perdíveis.
            </p>
          </div>
          <div
            role="group"
            aria-label="Exibição de dicas no guia"
            className={`${tokens.controls.segmentedTrack} self-start sm:self-auto shrink-0`}
          >
            <button
              type="button"
              onClick={() => setExpertMode(false)}
              className={`rounded-full border border-transparent px-4 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                !expertMode
                  ? tokens.controls.segmentedActive
                  : tokens.controls.segmentedInactive
              }`}
            >
              Com dicas
            </button>
            <button
              type="button"
              onClick={() => setExpertMode(true)}
              className={`rounded-full border border-transparent px-4 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                expertMode
                  ? tokens.controls.segmentedActive
                  : tokens.controls.segmentedInactive
              }`}
            >
              Sem dicas
            </button>
          </div>
        </div>

        {/* Typography Preference */}
        <div
          className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${rowPad}`}
        >
          <div className="min-w-0 max-w-lg">
            <h3 className={tokens.typography.rowTitle}>Fonte do aplicativo</h3>
            <p
              className={`font-subtitle-display ${tokens.typography.rowDescription}`}
            >
              Escolha entre a tipografia moderna padrão ou o estilo retrô para
              títulos, subtítulos e textos.
            </p>
          </div>
          <div
            role="group"
            aria-label="Estilo de fonte do aplicativo"
            className={`${tokens.controls.segmentedTrack} max-w-full overflow-x-auto self-start sm:self-auto shrink-0`}
          >
            {(
              [
                { id: 'modern', label: 'Moderna (Padrão)' },
                { id: 'retro', label: 'Retrô (Pixelify)' },
              ] as { id: DisplayFontMode; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDisplayFontMode(opt.id)}
                className={`rounded-full border border-transparent px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  progress.displayFontMode === opt.id
                    ? tokens.controls.segmentedActive
                    : tokens.controls.segmentedInactive
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 8-bit Sound Effects */}
        <div
          className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${rowPad}`}
        >
          <div className="min-w-0 max-w-lg">
            <h3 className={tokens.typography.rowTitle}>
              Efeitos sonoros 8-bit
            </h3>
            <p className={tokens.typography.rowDescription}>
              Reproduz bipes retrô sutis ao concluir passos do detonado,
              capturar Pokémon e marcar evoluções.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!progress.soundEffectsEnabled) return;
                playCatchSound();
              }}
              disabled={!progress.soundEffectsEnabled}
              title={
                progress.soundEffectsEnabled
                  ? 'Reproduzir som de teste'
                  : 'Ative os sons para testar'
              }
              className={`${tokens.controls.buttonOutline} disabled:opacity-45 disabled:cursor-not-allowed`}
            >
              Testar som
            </button>
            <button
              type="button"
              onClick={() =>
                setSoundEffectsEnabled(!progress.soundEffectsEnabled)
              }
              aria-pressed={progress.soundEffectsEnabled}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                progress.soundEffectsEnabled
                  ? tokens.controls.statusActive
                  : tokens.controls.statusInactive
              }`}
            >
              {progress.soundEffectsEnabled ? (
                <Volume2
                  className="h-3.5 w-3.5 text-emerald-600"
                  aria-hidden="true"
                />
              ) : (
                <VolumeX
                  className="h-3.5 w-3.5 text-slate-400"
                  aria-hidden="true"
                />
              )}
              <span>
                {progress.soundEffectsEnabled
                  ? 'Sons Ativos'
                  : 'Sons Desativados'}
              </span>
            </button>
          </div>
        </div>

        {/* Floating Map Button */}
        <div
          className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${rowPad}`}
        >
          <div className="min-w-0 max-w-lg">
            <h3 className={tokens.typography.rowTitle}>
              Botão de mapa flutuante
            </h3>
            <p className={tokens.typography.rowDescription}>
              Exibe um botão flutuante na aba Detonado para abrir apenas o mapa
              da região sem precisar voltar ao topo da página.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setFloatingMapEnabled(!progress.floatingMapEnabled)
            }
            aria-pressed={progress.floatingMapEnabled}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap self-start sm:self-auto shrink-0 ${
              progress.floatingMapEnabled
                ? tokens.controls.statusActive
                : tokens.controls.statusInactive
            }`}
          >
            <MapIcon
              className={`h-3.5 w-3.5 ${
                progress.floatingMapEnabled
                  ? 'text-emerald-600'
                  : 'text-slate-400'
              }`}
              aria-hidden="true"
            />
            <span>
              {progress.floatingMapEnabled ? 'Ativado' : 'Desativado'}
            </span>
          </button>
        </div>

        {/* PokéAPI Sprite Settings */}
        <div className={`space-y-3.5 ${rowPad}`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 max-w-lg">
              <h3 className={tokens.typography.rowTitle}>
                Integração PokéAPI (Imagens dos Pokémon)
              </h3>
              <p className={tokens.typography.rowDescription}>
                Exibe os sprites oficiais dos Pokémon nas tabelas do detonado,
                Pokédex e rotas de captura.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setShowPokemonSprites(!progress.showPokemonSprites)
              }
              aria-pressed={progress.showPokemonSprites}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 ${
                progress.showPokemonSprites
                  ? tokens.controls.statusActive
                  : tokens.controls.statusInactive
              }`}
            >
              {progress.showPokemonSprites ? (
                <CheckCircle2
                  className="h-3.5 w-3.5 text-emerald-600"
                  aria-hidden="true"
                />
              ) : (
                <CircleOff
                  className="h-3.5 w-3.5 text-slate-400"
                  aria-hidden="true"
                />
              )}
              <span>
                {progress.showPokemonSprites
                  ? 'Sprites Ativos'
                  : 'Sprites Desativados'}
              </span>
            </button>
          </div>

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between pt-1">
            <div
              role="group"
              aria-label="Estilo dos sprites"
              className={`${tokens.controls.segmentedTrack} max-w-full overflow-x-auto`}
            >
              {(
                [
                  { id: 'gba', label: 'Pixel Art (Clássico)' },
                  { id: 'artwork', label: 'Arte Oficial' },
                ] as { id: SpriteStyle; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSpriteStyle(opt.id)}
                  className={`rounded-full border border-transparent px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                    progress.spriteStyle === opt.id
                      ? tokens.controls.segmentedActiveAlt
                      : tokens.controls.segmentedInactive
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <PokemonSprite
                pokemonId={samplePreviewId}
                name={samplePreviewName}
                enabled={progress.showPokemonSprites}
                styleMode={progress.spriteStyle}
                size="sm"
                frameClassName={spriteFrameClass}
              />
              <button
                type="button"
                onClick={handleTestPokeApi}
                disabled={pokeTestLoading}
                className={tokens.controls.buttonOutline}
              >
                {pokeTestLoading ? 'Testando...' : 'Testar conexão PokéAPI'}
              </button>
            </div>
          </div>

          {pokeTestData && (
            <p className="text-xs text-emerald-800">
              PokéAPI conectada: #{String(pokeTestData.id).padStart(3, '0')}{' '}
              <span className="capitalize font-semibold">
                {pokeTestData.name}
              </span>{' '}
              ({pokeTestData.types.join(' / ')}).
            </p>
          )}
          {pokeTestError && (
            <p className="text-xs text-red-700">{pokeTestError}</p>
          )}
        </div>

        {/* Type Badge Appearance Settings */}
        <div
          className={`space-y-3 ${tokens.surfaces.divider} ${
            compactMode ? 'p-3.5 sm:p-4' : 'p-4 sm:p-5'
          }`}
        >
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-900">
              Estilo das Tags de Tipo
            </h3>
            <p className="text-xs text-slate-500">
              Personalize como os tipos Pokémon aparecem no detonado, na
              Pokédex, no montador de equipe e na calculadora.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <div
                role="group"
                aria-label="Estilo visual das tags de tipo"
                className={`${tokens.controls.segmentedTrack} max-w-full overflow-x-auto`}
              >
                {(
                  [
                    { id: 'auto', label: 'Padrão do tema' },
                    { id: 'soft', label: 'Translúcido' },
                    { id: 'solid', label: 'Colorido' },
                    { id: 'split', label: 'Dividido' },
                  ] as { id: TypeBadgeStyle; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={progress.typeBadgeStyle === opt.id}
                    onClick={() => {
                      setTypeBadgeStyle(opt.id);
                      if (opt.id === 'auto') {
                        setTypeBadgeDisplay('both');
                      }
                    }}
                    className={`rounded-full border border-transparent px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                      progress.typeBadgeStyle === opt.id
                        ? tokens.controls.segmentedActiveAlt
                        : tokens.controls.segmentedInactive
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Conteúdo exibido nas tags de tipo"
                className={`${tokens.controls.segmentedTrack} max-w-full overflow-x-auto`}
              >
                {(
                  [
                    { id: 'both', label: 'Ícone + nome' },
                    { id: 'text', label: 'Só nome' },
                    { id: 'icon', label: 'Só ícone' },
                  ] as { id: TypeBadgeDisplay; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={progress.typeBadgeDisplay === opt.id}
                    onClick={() => setTypeBadgeDisplay(opt.id)}
                    className={`rounded-full border border-transparent px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                      progress.typeBadgeDisplay === opt.id
                        ? tokens.controls.segmentedActiveAlt
                        : tokens.controls.segmentedInactive
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            {progress.typeBadgeStyle === 'auto'
              ? isVibrant
                ? 'Seguindo o tema Vibrante: fundo colorido.'
                : 'Seguindo o tema Minimalista: translúcido com ícone e nome.'
              : 'Estilo manual ativo (não muda automaticamente ao trocar de tema).'}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-0.5 text-[11px] text-slate-500">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-medium text-slate-600 mr-0.5">Prévia:</span>
              <PokemonTypeBadge type="Fire" size="sm" vibrant={isVibrant} />
              <PokemonTypeBadge type="Water" size="sm" vibrant={isVibrant} />
              <PokemonTypeBadge type="Grass" size="sm" vibrant={isVibrant} />
              <PokemonTypeBadge type="Electric" size="sm" vibrant={isVibrant} />
            </div>

            <div className="flex flex-wrap items-center gap-2 opacity-85">
              <span className="mr-0.5">Estilos:</span>
              <PokemonTypeBadge
                type="Fire"
                size="xs"
                vibrant={isVibrant}
                styleMode="soft"
                displayMode={progress.typeBadgeDisplay}
                label="Translúcido"
              />
              <PokemonTypeBadge
                type="Water"
                size="xs"
                vibrant={isVibrant}
                styleMode="solid"
                displayMode={progress.typeBadgeDisplay}
                label="Colorido"
              />
              <PokemonTypeBadge
                type="Grass"
                size="xs"
                vibrant={isVibrant}
                styleMode="split"
                displayMode={progress.typeBadgeDisplay}
                label="Dividido"
              />
            </div>
          </div>
        </div>
      </div>
      )}
    </section>
  );

  const retroAchievementsCard = (
    <section className={`${tokens.surfaces.card} overflow-hidden`}>
      <button
        type="button"
        onClick={() => toggle('ra')}
        aria-expanded={isOpen('ra')}
        className={`w-full text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors ${
          isOpen('ra') ? tokens.surfaces.headerBand : ''
        } ${headerPad}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className={tokens.badges.iconWrapAmber} aria-hidden="true">
            <Trophy className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h2 className={tokens.typography.sectionTitle}>
              RetroAchievements
            </h2>
            {!isOpen('ra') && (
              <p className="mt-0.5 text-xs text-slate-500 truncate">
                {progress.raUsername
                  ? `Usuário: ${progress.raUsername} · Set #${progress.raGameId}`
                  : 'Informe seu usuário público para sincronizar conquistas em tempo real.'}
              </p>
            )}
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen('ra') ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen('ra') && (
        <div
          className={`border-t ${tokens.surfaces.divider} divide-y`}
        >
          <div className={`space-y-4 ${rowPad}`}>
            <p className={tokens.typography.metaText}>
              Informe seu usuário público do RetroAchievements para acompanhar
              suas conquistas em tempo real.
            </p>

            <form
              onSubmit={handleSaveRa}
              className={`grid grid-cols-1 gap-3 ${
                isVibrant ? 'sm:grid-cols-2' : 'sm:grid-cols-12 items-end'
              }`}
            >
              <div className={isVibrant ? '' : 'sm:col-span-5'}>
                <label
                  htmlFor="settings-ra-user"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Nome de usuário
                </label>
                <input
                  id="settings-ra-user"
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Ex: AshKanto99"
                  className={tokens.controls.input}
                />
              </div>

              <div className={isVibrant ? '' : 'sm:col-span-4'}>
                <label
                  htmlFor="settings-ra-game"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {progress.journeyStarted
                    ? 'Versão / Set RA'
                    : 'Set padrão RA'}
                </label>
                <select
                  id="settings-ra-game"
                  value={progress.raGameId}
                  onChange={(e) => setRaGameId(Number(e.target.value))}
                  className={tokens.controls.input}
                >
                  <option value={724}>Pokémon Red (#724)</option>
                  <option value={586}>Pokémon Blue (#586)</option>
                  <option value={723}>Pokémon Yellow (#723)</option>
                  <option value={576}>Pokémon Gold (#576)</option>
                  <option value={722}>Pokémon Silver (#722)</option>
                  <option value={810}>Pokémon Crystal (#810)</option>
                  <option value={515}>FireRed (#515)</option>
                  <option value={788}>LeafGreen (#788)</option>
                  <option value={7212}>Pokémon HeartGold (#7212)</option>
                  <option value={39076}>Pokémon SoulSilver (#39076)</option>
                  <option value={790}>Pokémon Ruby (#790)</option>
                  <option value={791}>Pokémon Sapphire (#791)</option>
                  <option value={668}>Pokémon Emerald (#668)</option>
                  <option value={9852}>Pokémon Diamond (#9852)</option>
                  <option value={25369}>Pokémon Pearl (#25369)</option>
                  <option value={11732}>Pokémon Platinum (#11732)</option>
                  <option value={3887}>Pokémon Black (#3887)</option>
                  <option value={16211}>Pokémon White (#16211)</option>
                  <option value={5853}>Pokémon Black 2 (#5853)</option>
                  <option value={16197}>Pokémon White 2 (#16197)</option>
                </select>
              </div>

              <div className={isVibrant ? 'sm:col-span-2' : 'sm:col-span-3'}>
                <button
                  type="submit"
                  disabled={isSyncing}
                  className={`w-full inline-flex items-center justify-center gap-2 ${tokens.controls.buttonPrimary}`}
                >
                  {isSyncing ? (
                    <RefreshCw
                      className="h-3.5 w-3.5 animate-spin"
                      aria-hidden="true"
                    />
                  ) : savedFeedback ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {isSyncing
                      ? 'Sincronizando...'
                      : savedFeedback
                      ? 'Salvo'
                      : 'Salvar e sincronizar'}
                  </span>
                </button>
              </div>
            </form>

            {liveData && !liveData.configured && (
              <p className="text-xs text-amber-800">
                Nota: a sincronização automática requer a variável{' '}
                <code className="font-mono font-semibold">
                  RETROACHIEVEMENTS_API_KEY
                </code>{' '}
                configurada nos Secrets do servidor.
              </p>
            )}
            {lastError && <p className="text-xs text-red-700">{lastError}</p>}
          </div>

          <div
            className={`flex flex-wrap items-center justify-between gap-3 ${rowPad}`}
          >
            <div className="min-w-0 flex-1">
              <p className={tokens.typography.rowTitle}>
                Atualização automática em tempo real
              </p>
              <p className={tokens.typography.rowDescription}>
                Consulta novas conquistas a cada 30 segundos enquanto você joga.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleLivePolling}
              aria-pressed={progress.raLivePolling}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                progress.raLivePolling
                  ? tokens.controls.statusActive
                  : tokens.controls.statusInactive
              }`}
            >
              <Clock
                className={`h-3.5 w-3.5 ${
                  progress.raLivePolling
                    ? 'text-emerald-600'
                    : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <span>
                {progress.raLivePolling ? 'Ativada (30s)' : 'Desativada'}
              </span>
            </button>
          </div>
        </div>
      )}
    </section>
  );

  const localAppCard = (
    <section className={`${tokens.surfaces.card} overflow-hidden`}>
      <button
        type="button"
        onClick={() => toggle('local-app')}
        aria-expanded={isOpen('local-app')}
        className={`w-full text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors ${
          isOpen('local-app') ? tokens.surfaces.headerBand : ''
        } ${headerPad}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className={tokens.badges.iconWrapBlue} aria-hidden="true">
            <MonitorSmartphone className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h2 className={tokens.typography.sectionTitle}>
              Aplicativo e Dados Locais
            </h2>
            {!isOpen('local-app') && (
              <p className="mt-0.5 text-xs text-slate-500 truncate">
                Instale o app (PWA) e exporte ou importe seu backup em JSON.
              </p>
            )}
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen('local-app') ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen('local-app') && (
        <div className={`border-t ${tokens.surfaces.divider} divide-y`}>
          {/* Row 1: PWA Install */}
          <div className={rowPad}>
            <PWAInstallButton
              variant="row"
              stacked={isVibrant}
              buttonClassName={tokens.controls.buttonPwa}
            />
          </div>

          {/* Row 2: JSON Backup */}
          <div className={`space-y-4 ${rowPad}`}>
            <div
              className={`flex flex-col gap-4 ${
                isVibrant ? '' : 'sm:flex-row sm:items-center sm:justify-between'
              }`}
            >
              <div className={`min-w-0 ${isVibrant ? '' : 'max-w-lg'}`}>
                <h3 className={tokens.typography.rowTitle}>
                  Backup dos dados (JSON)
                </h3>
                <p className={tokens.typography.rowDescription}>
                  Seus dados ficam salvos localmente neste navegador. Exporte um
                  arquivo JSON para guardar seu progresso ou transferi-lo para
                  outro dispositivo.
                </p>
              </div>

              <div
                className={`flex flex-wrap items-center gap-2.5 ${
                  isVibrant ? '' : 'self-start sm:self-auto shrink-0'
                }`}
              >
                <button
                  type="button"
                  onClick={handleExportBackup}
                  className={`inline-flex items-center gap-2 ${tokens.controls.buttonSecondary}`}
                >
                  {exportSuccess ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {exportSuccess ? 'Backup exportado' : 'Exportar backup'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`inline-flex items-center gap-2 ${tokens.controls.buttonOutline}`}
                >
                  <Upload className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Importar backup</span>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleSelectImportFile}
                  aria-label="Selecionar arquivo de backup JSON"
                  className="hidden"
                />
              </div>
            </div>

            {pendingBackup && (
              <div
                className={`p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${tokens.surfaces.cardMuted}`}
              >
                <div className="text-xs text-slate-700 space-y-1">
                  <p className="font-semibold text-slate-900">
                    Backup pronto para importar: {pendingBackup.fileName}
                  </p>
                  <p className="font-mono tabular-nums text-slate-600">
                    {(() => {
                      const savedEntries = Object.values(
                        pendingBackup.saves
                      ).filter((s) => s.journeyStarted);
                      if (savedEntries.length > 1) {
                        const titles = savedEntries
                          .map(
                            (s) =>
                              POKEMON_GAMES.find((g) => g.id === s.gameId)
                                ?.title ?? s.gameId
                          )
                          .join(', ');
                        return `${savedEntries.length} saves encontrados (${titles})`;
                      }
                      if (pendingBackup.progress.journeyStarted) {
                        return `${
                          POKEMON_GAMES.find(
                            (g) => g.id === pendingBackup.progress.activeGameId
                          )?.title ?? 'Pokémon FireRed'
                        } · Inicial: ${
                          STARTER_META[pendingBackup.progress.starter]?.name ??
                          pendingBackup.progress.starter
                        } · Etapas ${
                          pendingBackup.progress.completedStepIds.length
                        } · Capturas ${
                          pendingBackup.progress.caughtPokemonIds.length
                        } · Conquistas ${
                          pendingBackup.progress.manualAchievementIds.length
                        }`;
                      }
                      return 'Preferências globais (sem save ativo)';
                    })()}
                  </p>
                  {pendingBackup.exportedAt && (
                    <p className="text-[11px] text-slate-500">
                      Exportado em:{' '}
                      {new Date(pendingBackup.exportedAt).toLocaleString(
                        'pt-BR'
                      )}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleApplyImport}
                    className={tokens.controls.buttonDanger}
                  >
                    Aplicar backup
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingBackup(null)}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            {importSuccess && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dados importados e aplicados com sucesso.</span>
              </p>
            )}

            {importError && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                <AlertTriangle
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{importError}</span>
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );

  return (
    <div
      className={`mx-auto ${tokens.layout.settingsContainerWidth} px-4 sm:px-6 ${
        compactMode ? 'py-4 space-y-4' : 'py-6 sm:py-7 space-y-6'
      }`}
    >
      {/* Header & Active Save */}
      {tokens.layout.showIntegratedHeaderSave ? (
        <section
          className={`${tokens.surfaces.card} ${
            compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
          } space-y-4`}
        >
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h1 className={tokens.typography.pageTitle}>{pageTitleText}</h1>
              <p className={tokens.typography.pageSubtitle}>
                {pageSubtitleText}
              </p>
            </div>
            <div className="lg:col-span-7 lg:border-l lg:border-slate-200/80 lg:pl-6">
              {activeSaveControls}
            </div>
          </div>
          {otherSavesBlock}
        </section>
      ) : (
        <>
          <div>
            <h1 className={tokens.typography.pageTitle}>{pageTitleText}</h1>
            <p className={tokens.typography.pageSubtitle}>{pageSubtitleText}</p>
          </div>

          <section
            className={`${tokens.surfaces.card} space-y-4 ${
              compactMode ? 'p-4' : 'p-5 sm:p-6'
            }`}
          >
            {activeSaveControls}
            {otherSavesBlock}
          </section>
        </>
      )}

      {/* Visual Style / Theme Selector */}
      <ThemeSelectorSection
        compactMode={compactMode}
        isOpen={isOpen('theme')}
        onToggle={() => toggle('theme')}
      />

      {/* Main Preferences & Secondary Panels */}
      {isVibrant ? (
        <div
          className={`${tokens.layout.settingsGrid} ${
            compactMode ? 'gap-4' : 'gap-6'
          }`}
        >
          <div className={tokens.layout.settingsLeftCol}>{preferencesCard}</div>
          <div
            className={`${tokens.layout.settingsRightCol} ${
              compactMode ? 'space-y-4' : 'space-y-6'
            }`}
          >
            <CloudSyncCard
              isOpen={isOpen('cloud')}
              onToggle={() => toggle('cloud')}
              compactMode={compactMode}
              headerPad={headerPad}
              rowPad={rowPad}
            />
            {retroAchievementsCard}
            {localAppCard}
          </div>
        </div>
      ) : (
        <>
          {preferencesCard}
          <CloudSyncCard
            isOpen={isOpen('cloud')}
            onToggle={() => toggle('cloud')}
            compactMode={compactMode}
            headerPad={headerPad}
            rowPad={rowPad}
          />
          {retroAchievementsCard}
          {localAppCard}
        </>
      )}

      {/* Discreet Reference Credit */}
      <footer className="pt-2 text-center text-xs text-slate-400">
        Inspirado na ideia de guias do{' '}
        <a
          href={
            progress.journeyStarted && isRedBlueGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-red-blue/'
              : progress.journeyStarted && isYellowGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-yellow/'
              : progress.journeyStarted && isCrystalGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-crystal/'
              : progress.journeyStarted && isGoldSilverGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-gold-silver/'
              : progress.journeyStarted && isHgssGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-heartgold-soulsilver/'
              : progress.journeyStarted && isRubySapphireGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-ruby-sapphire/'
              : progress.journeyStarted && isEmeraldGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-emerald/'
              : progress.journeyStarted && isDiamondPearlGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-diamond-pearl/'
              : progress.journeyStarted && isPlatinumGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-platinum/'
              : progress.journeyStarted && isBlackWhiteGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-black-white/'
              : progress.journeyStarted && isBlackWhite2Game(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-black-2-white-2/'
              : progress.journeyStarted && isXyGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-x-y/'
              : progress.journeyStarted && isOrasGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-omegaruby-alphasapphire/'
              : progress.journeyStarted && isSunMoonGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-sun-moon/'
              : progress.journeyStarted && isUltraSunMoonGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/conteudo/detonados/detonado_usum.htm'
              : progress.journeyStarted && isLetsGoGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-lets-go-pikachu-lets-go-eevee/'
              : progress.journeyStarted && isSwordShieldGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-sword-shield/'
              : progress.journeyStarted && isBdspGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-brilliantdiamond-shiningpearl/'
              : progress.journeyStarted && isLegendsArceusGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-legends-arceus/'
              : progress.journeyStarted && isScarletVioletGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-scarlet-violet/'
              : progress.journeyStarted && isLegendsZaGame(progress.activeGameId)
              ? 'https://www.pokemythology.net/detonados/detonado-legends-z-a/'
              : 'https://www.pokemythology.net/detonados/detonado-firered-leafgreen/'
          }
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 underline underline-offset-2 hover:text-slate-700"
        >
          Pokémon Mythology
        </a>
        . Sprites fornecidos pela{' '}
        <a
          href="https://pokeapi.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 underline underline-offset-2 hover:text-slate-700"
        >
          PokéAPI
        </a>
        .
      </footer>
    </div>
  );
}
