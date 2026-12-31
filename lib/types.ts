export type GameStatus = 'available' | 'coming_soon';
export type GameProgressType = 'retroachievements' | 'objetivos';

export type GameObjectiveCategory =
  | 'História'
  | 'Pokédex'
  | 'Lendários'
  | 'Lendários e Ultra Beasts'
  | 'Batalha'
  | 'Coleção e extras'
  | 'Conteúdo extra';

export interface GameObjective {
  id: string;
  title: string;
  description: string;
  category: GameObjectiveCategory;
  version?:
    | 'X'
    | 'Y'
    | 'OR'
    | 'AS'
    | 'Sun'
    | 'Moon'
    | 'US'
    | 'UM'
    | 'Pikachu'
    | 'Eevee'
    | 'Sword'
    | 'Shield'
    | 'BD'
    | 'SP'
    | 'Scarlet'
    | 'Violet'
    | 'ambas';
  chapterId?: string;
  tip?: string;
}

export interface PokemonGameModule {
  id: string;
  title: string;
  subtitle: string;
  platform: string;
  type: GameProgressType;
  retroAchievementsId: number;
  status: GameStatus;
  totalAchievements: number;
  targetPokedexCount: number;
}

export type StarterId =
  | 'bulbasaur'
  | 'charmander'
  | 'squirtle'
  | 'pikachu'
  | 'chikorita'
  | 'cyndaquil'
  | 'totodile'
  | 'treecko'
  | 'torchic'
  | 'mudkip'
  | 'turtwig'
  | 'chimchar'
  | 'piplup'
  | 'snivy'
  | 'tepig'
  | 'oshawott'
  | 'chespin'
  | 'fennekin'
  | 'froakie'
  | 'rowlet'
  | 'litten'
  | 'popplio'
  | 'eevee'
  | 'grookey'
  | 'scorbunny'
  | 'sobble'
  | 'sprigatito'
  | 'fuecoco'
  | 'quaxly';

export type EncounterMethod =
  | 'Grama Alta'
  | 'Caverna / Subsolo'
  | 'Interior / Prédio'
  | 'Surf'
  | 'Mergulho (Dive)'
  | 'Old Rod'
  | 'Good Rod'
  | 'Super Rod'
  | 'Headbutt / Árvore'
  | 'Concurso de Insetos'
  | 'Presente / Fóssil'
  | 'Troca no Jogo'
  | 'Estático / Lendário'
  | 'Game Corner'
  | 'Safari Zone'
  | 'Rock Smash'
  | 'Rádio (Swarm / Som)';

export interface RouteEncounter {
  pokemonId: number;
  name: string;
  types: string[];
  location: string;
  method: EncounterMethod;
  levelRange: string;
  rate: string;
  beginnerTip: string;
  priority: 'essencial' | 'recomendado' | 'raro' | 'lendario';
}

export interface WalkthroughStep {
  id: string;
  title: string;
  description: string;
  isMissable?: boolean;
  missableNote?: string;
  achievementIds?: string[];
}

export interface GymTeamPokemon {
  pokemonId: number;
  name: string;
  level: number;
  types: string[];
  moves?: string;
  tip: string;
}

export interface GymStrategy {
  leader: string;
  city: string;
  badgeName: string;
  specialty: string;
  recommendedLevel: number;
  acePokemon: string;
  teamPokemon?: GymTeamPokemon[];
  beginnerCounters: string[];
  tactic: string;
}

export interface WalkthroughChapter {
  id: string;
  number: string;
  title: string;
  regionArea: string;
  recommendedLevelRange: string;
  summary: string;
  beginnerNote: string;
  missableAlerts: string[];
  steps: WalkthroughStep[];
  keyEncounters: RouteEncounter[];
  gymStrategy?: GymStrategy;
  relatedAchievementIds: string[];
}

export interface RouteGuideArea {
  id: string;
  name: string;
  regionGroup: string;
  unlockedAfter: string;
  description: string;
  catchAdvice: string;
  encounters: RouteEncounter[];
}

export type AchievementCategory =
  | 'Progressão'
  | 'Ginásios & Liga'
  | 'Pokédex & Captura'
  | 'Lendários & Pós-Game'
  | 'Perdíveis & Desafios';

export interface BuiltinAchievement {
  id: string;
  raOrder: number;
  raAchievementId?: number;
  raTitleEn: string;
  title: string;
  descriptionEn: string;
  descriptionPt: string;
  category: AchievementCategory;
  points: number;
  isMissable: boolean;
  isChallenge?: boolean;
  chapterId: string;
  beginnerTip: string;
  badgeUrl?: string;
}

export interface LiveRetroAchievement {
  id: number;
  title: string;
  description: string;
  points: number;
  trueRatio: number;
  badgeName: string;
  badgeUrl: string;
  type: string | null;
  displayOrder: number;
  dateEarned: string | null;
  dateEarnedHardcore: string | null;
}

export interface AchievementTranslationEntry {
  titlePt: string;
  descriptionPt: string;
  source: 'builtin' | 'pattern';
}

export interface LiveRetroAchievementsResponse {
  configured: boolean;
  gameOnly?: boolean;
  reason?: string;
  gameId: number;
  gameTitle?: string;
  consoleName?: string;
  imageIconUrl?: string | null;
  username?: string;
  numAchievements?: number;
  numAwardedToUser?: number;
  numAwardedToUserHardcore?: number;
  userCompletion?: string;
  userCompletionHardcore?: string;
  highestAwardKind?: string | null;
  totalPoints?: number;
  earnedPoints?: number;
  achievements?: LiveRetroAchievement[];
  fetchedAt?: string;
  error?: string;
}

export type SpriteStyle = 'gba' | 'artwork';
export type DisplayFontMode = 'modern' | 'retro';
export type AppThemeId = 'minimalist' | 'vibrant';
export type TypeBadgeStyle = 'auto' | 'split' | 'soft' | 'solid';
export type ResolvedTypeBadgeStyle = 'split' | 'soft' | 'solid';
export type TypeBadgeDisplay = 'both' | 'text' | 'icon';

export function resolveTypeBadgeStyle(
  style: TypeBadgeStyle,
  theme: AppThemeId
): ResolvedTypeBadgeStyle {
  if (style === 'auto') {
    return theme === 'vibrant' ? 'solid' : 'soft';
  }
  return style;
}

export interface GlobalPreferencesState {
  activeGameId: string;
  raUsername: string;
  raLivePolling: boolean;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  displayFontMode: DisplayFontMode;
  theme: AppThemeId;
  typeBadgeStyle: TypeBadgeStyle;
  typeBadgeDisplay: TypeBadgeDisplay;
  compactMode: boolean;
  expertMode: boolean;
  soundEffectsEnabled: boolean;
  floatingMapEnabled: boolean;
  favoriteGameIds: string[];
}

export interface GameSaveState {
  gameId: string;
  journeyStarted: boolean;
  starter: StarterId;
  activeChapterId: string;
  completedStepIds: string[];
  caughtPokemonIds: number[];
  evolvedPokemonIds: number[];
  teamPokemonIds: number[];
  manualAchievementIds: string[];
  raGameId: number;
  notes: string;
  updatedAt?: string;
}

export interface UserProgressState {
  activeGameId: string;
  journeyStarted: boolean;
  startedGameIds: string[];
  starter: StarterId;
  completedStepIds: string[];
  caughtPokemonIds: number[];
  evolvedPokemonIds: number[];
  teamPokemonIds: number[];
  manualAchievementIds: string[];
  raUsername: string;
  raGameId: number;
  raLivePolling: boolean;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  displayFontMode: DisplayFontMode;
  theme: AppThemeId;
  typeBadgeStyle: TypeBadgeStyle;
  typeBadgeDisplay: TypeBadgeDisplay;
  compactMode: boolean;
  expertMode: boolean;
  soundEffectsEnabled: boolean;
  floatingMapEnabled: boolean;
  favoriteGameIds: string[];
  notes: string;
}

export interface CloudUserSummary {
  username: string;
}

export interface CloudSyncPayload {
  global: GlobalPreferencesState;
  saves: Record<string, GameSaveState>;
  syncVersion: number;
  updatedAt?: string;
}

export interface CloudSessionInfo {
  id: string;
  deviceLabel: string;
  createdAt: string;
  lastUsedAt: string;
  isCurrent: boolean;
}

export interface CloudAuthResult {
  ok: boolean;
  recoveryCode?: string;
  error?: string;
  retryAfterSeconds?: number;
}

export interface CloudActionResult {
  ok: boolean;
  revokedCount?: number;
  deviceLabel?: string;
  error?: string;
  retryAfterSeconds?: number;
}

export interface CloudRegenerateResult {
  ok: boolean;
  recoveryCode?: string;
  error?: string;
  retryAfterSeconds?: number;
}

export type CloudSyncStatus =
  | 'idle'
  | 'syncing'
  | 'synced'
  | 'conflict'
  | 'error';

export interface CloudRestoreIssue {
  reason: 'missing_cookie' | 'session_invalid' | 'forbidden' | 'transient';
  message: string;
}
