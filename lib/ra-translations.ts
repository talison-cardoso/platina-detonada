import { inferChapterByRules } from '@/lib/ra-chapter-inference';
import { EXTRA_KNOWN_TRANSLATIONS } from '@/lib/ra-extra-translations';
import {
  loadGameAchievements,
  resolveRaGameKey,
  resolveTranslationLang,
  type TranslationLang,
} from '@/lib/ra-registry';
import {
  AchievementTranslationEntry,
  BuiltinAchievement,
} from '@/lib/types';

export type { TranslationLang } from '@/lib/ra-registry';

interface CachedGameEntry {
  byRaId: Map<number, BuiltinAchievement>;
  byEnTitle: Map<string, BuiltinAchievement>;
}

const GAME_CACHE = new Map<string, CachedGameEntry>();
const IN_FLIGHT = new Map<string, Promise<void>>();
const LISTENERS = new Set<() => void>();
let cacheVersion = 0;

function normalizeKey(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function getNumericRaId(ach: BuiltinAchievement): number | null {
  const candidate = ach as BuiltinAchievement & {
    raAchievementId?: number;
    raId?: number;
  };
  if (typeof candidate.raAchievementId === 'number' && Number.isFinite(candidate.raAchievementId)) {
    return candidate.raAchievementId;
  }
  if (typeof candidate.raId === 'number' && Number.isFinite(candidate.raId)) {
    return candidate.raId;
  }
  if (/^\d+$/.test(ach.id)) {
    const parsed = Number(ach.id);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

function buildCacheEntry(items: BuiltinAchievement[]): CachedGameEntry {
  const byRaId = new Map<number, BuiltinAchievement>();
  const byEnTitle = new Map<string, BuiltinAchievement>();
  for (const ach of items) {
    const numericId = getNumericRaId(ach);
    if (numericId !== null && !byRaId.has(numericId)) {
      byRaId.set(numericId, ach);
    }
    const key = normalizeKey(ach.raTitleEn);
    if (!byEnTitle.has(key)) {
      byEnTitle.set(key, ach);
    }
  }
  return { byRaId, byEnTitle };
}

function notifyListeners(): void {
  cacheVersion += 1;
  for (const listener of LISTENERS) {
    listener();
  }
}

export function subscribeGameTranslations(listener: () => void): () => void {
  LISTENERS.add(listener);
  return () => {
    LISTENERS.delete(listener);
  };
}

export function getTranslationsCacheVersion(): number {
  return cacheVersion;
}

/**
 * Lazily loads and caches a single game's builtin achievement translations.
 * Safe to call repeatedly; concurrent calls for the same game/lang are deduped.
 */
export function preloadGameTranslations(
  gameOrRaId?: string | number | boolean,
  lang?: TranslationLang
): Promise<void> {
  const gameKey = resolveRaGameKey(gameOrRaId);
  if (!gameKey) return Promise.resolve();
  const resolvedLang = resolveTranslationLang(lang);
  const cacheKey = `${gameKey}:${resolvedLang}`;
  if (GAME_CACHE.has(cacheKey)) return Promise.resolve();
  const existing = IN_FLIGHT.get(cacheKey);
  if (existing) return existing;

  const task = loadGameAchievements(gameKey, resolvedLang)
    .then((items) => {
      GAME_CACHE.set(cacheKey, buildCacheEntry(items));
      IN_FLIGHT.delete(cacheKey);
      notifyListeners();
    })
    .catch(() => {
      IN_FLIGHT.delete(cacheKey);
    });

  IN_FLIGHT.set(cacheKey, task);
  return task;
}

function findCachedBuiltin(
  titleKey: string,
  gameOrRaId?: string | number | boolean,
  raAchievementId?: number,
  lang?: TranslationLang
): BuiltinAchievement | undefined {
  const hasValidRaId =
    typeof raAchievementId === 'number' && Number.isFinite(raAchievementId);

  if (gameOrRaId !== undefined) {
    const gameKey = resolveRaGameKey(gameOrRaId);
    if (!gameKey) return undefined;
    const resolvedLang = resolveTranslationLang(lang);
    const entry = GAME_CACHE.get(`${gameKey}:${resolvedLang}`);
    if (!entry) return undefined;
    if (hasValidRaId) {
      const byId = entry.byRaId.get(raAchievementId);
      if (byId) return byId;
    }
    return entry.byEnTitle.get(titleKey);
  }

  if (hasValidRaId) {
    for (const entry of GAME_CACHE.values()) {
      const byId = entry.byRaId.get(raAchievementId);
      if (byId) return byId;
    }
  }
  for (const entry of GAME_CACHE.values()) {
    const byTitle = entry.byEnTitle.get(titleKey);
    if (byTitle) return byTitle;
  }
  return undefined;
}

export function getCuratedAchievementTranslation(
  title: string,
  gameOrRaId?: string | number,
  raAchievementId?: number,
  lang?: TranslationLang
): AchievementTranslationEntry | null {
  const key = normalizeKey(title);
  const builtin = findCachedBuiltin(key, gameOrRaId, raAchievementId, lang);
  if (builtin) {
    return {
      titlePt: builtin.title,
      descriptionPt: builtin.descriptionPt,
      source: 'builtin',
    };
  }

  const extra = EXTRA_KNOWN_TRANSLATIONS[key];
  if (extra) {
    return {
      titlePt: extra.titlePt,
      descriptionPt: extra.descriptionPt,
      source: 'builtin',
    };
  }

  return null;
}

export function translateByPattern(
  title: string,
  description: string,
  gameOrRaId?: string | number,
  raAchievementId?: number,
  lang?: TranslationLang
): AchievementTranslationEntry | null {
  const curated = getCuratedAchievementTranslation(
    title,
    gameOrRaId,
    raAchievementId,
    lang
  );
  if (curated) {
    return curated;
  }

  const cleanDesc = description.trim();

  // Only match clean trade patterns with zero untranslated English clauses
  const tradeMatch = cleanDesc.match(
    /^Trade a ([A-Z][a-zA-Z0-9 .'-]+) for a ([A-Z][a-zA-Z0-9 .'-]+) (?:in|on) ([A-Z][a-zA-Z0-9 .'-]+)\.?$/
  );
  if (tradeMatch) {
    const [, giveMon, getMon, place] = tradeMatch;
    return {
      titlePt: `Troca: ${giveMon} por ${getMon}`,
      descriptionPt: `Troque um ${giveMon} por um ${getMon} em ${place}.`,
      source: 'pattern',
    };
  }

  // Gym Leader badges (e.g. "Defeat Roark in Oreburgh City and earn the Coal Badge.")
  const gymBadgeMatch = cleanDesc.match(
    /^Defeat ([A-Z][a-zA-Z .'-]+) in ([A-Z][a-zA-Z0-9 .'-]+) and earn the ([A-Z][a-zA-Z -]+ Badge)\.?$/
  );
  if (gymBadgeMatch) {
    const [, leader, city, badge] = gymBadgeMatch;
    return {
      titlePt: `${title} (${leader})`,
      descriptionPt: `Derrote ${leader} em ${city} e conquiste a ${badge}.`,
      source: 'pattern',
    };
  }

  // Battle Frontier Silver / Gold Prints
  const goldPrintMatch = cleanDesc.match(
    /^Rematch and defeat (?:[A-Za-z]+ ){0,2}([A-Z][a-zA-Z'-]+) and earn the (Battle [A-Z][a-zA-Z]+) Gold Print\.?$/
  );
  if (goldPrintMatch) {
    const [, brain, facility] = goldPrintMatch;
    return {
      titlePt: `${title} (${facility} — Ouro)`,
      descriptionPt: `Vença a revanche contra ${brain} e conquiste a Gold Print da ${facility}.`,
      source: 'pattern',
    };
  }

  const silverPrintMatch = cleanDesc.match(
    /^Defeat (?:[A-Za-z]+ ){0,2}([A-Z][a-zA-Z'-]+) and earn the (Battle [A-Z][a-zA-Z]+) Silver Print\.?$/
  );
  if (silverPrintMatch) {
    const [, brain, facility] = silverPrintMatch;
    return {
      titlePt: `${title} (${facility} — Prata)`,
      descriptionPt: `Derrote ${brain} e conquiste a Silver Print da ${facility}.`,
      source: 'pattern',
    };
  }

  // Roaming / cave legendary captures
  const trackCaptureMatch = cleanDesc.match(
    /^Capture ([A-Z][a-zA-Z0-9 .'-]+) after tracking it down\.?$/
  );
  if (trackCaptureMatch) {
    const [, pokemon] = trackCaptureMatch;
    return {
      titlePt: title,
      descriptionPt: `Capture ${pokemon} após rastreá-lo pelo mapa.`,
      source: 'pattern',
    };
  }

  const caveCaptureMatch = cleanDesc.match(
    /^Capture ([A-Z][a-zA-Z0-9 .'-]+) in the cave at ([A-Z][a-zA-Z0-9 .'-]+)\.?$/
  );
  if (caveCaptureMatch) {
    const [, pokemon, place] = caveCaptureMatch;
    return {
      titlePt: title,
      descriptionPt: `Capture ${pokemon} na caverna em ${place}.`,
      source: 'pattern',
    };
  }

  // Clean gift Pokémon pattern
  const giftFromMatch = cleanDesc.match(
    /^Obtain (?:a|an) ([A-Z][a-zA-Z0-9 .'-]+) from ([A-Z][a-zA-Z .'-]+) in ([A-Z][a-zA-Z0-9 .'-]+)\.?$/
  );
  if (giftFromMatch) {
    const [, target, person, place] = giftFromMatch;
    return {
      titlePt: title,
      descriptionPt: `Obtenha ${target} com ${person} em ${place}.`,
      source: 'pattern',
    };
  }

  // Clean Ribbon pattern
  const ribbonMatch = cleanDesc.match(
    /^Obtain (?:a|an) ([A-Z][a-zA-Z -]+ Ribbon) from ([A-Z][a-zA-Z0-9 .'-]+)\.?$/
  );
  if (ribbonMatch) {
    const [, ribbon, source] = ribbonMatch;
    return {
      titlePt: title,
      descriptionPt: `Obtenha a ${ribbon} com ${source}.`,
      source: 'pattern',
    };
  }

  // Regi puzzle pattern
  const puzzleMatch = cleanDesc.match(
    /^"?Solve"? ([A-Z][a-zA-Z]+)'s puzzle in a special cave (?:on|in) ([A-Z][a-zA-Z0-9 .'-]+)\.?$/
  );
  if (puzzleMatch) {
    const [, pokemon, place] = puzzleMatch;
    return {
      titlePt: title,
      descriptionPt: `Resolva o enigma de ${pokemon} em uma caverna especial em ${place}.`,
      source: 'pattern',
    };
  }

  if (/^Find and capture a Shiny Pok[eé]mon\.?$/i.test(cleanDesc)) {
    return {
      titlePt: 'Caçador de Shinies',
      descriptionPt: 'Encontre e capture um Pokémon Shiny.',
      source: 'pattern',
    };
  }

  // Unknown achievements return null so the original RetroAchievements text is displayed
  return null;
}

export function resolveAchievementTranslation(
  title: string,
  description: string,
  gameOrRaId?: string | number,
  raAchievementId?: number,
  lang?: TranslationLang
): AchievementTranslationEntry | null {
  const curated = getCuratedAchievementTranslation(
    title,
    gameOrRaId,
    raAchievementId,
    lang
  );
  if (curated) {
    return curated;
  }

  return translateByPattern(title, description, gameOrRaId, raAchievementId, lang);
}

export function inferChapterForLiveAchievement(
  title: string,
  description: string,
  gameModeOrIsHgss: boolean | string | number = false
): string {
  const key = normalizeKey(title);
  const builtin = findCachedBuiltin(key, gameModeOrIsHgss);
  return inferChapterByRules(
    title,
    description,
    gameModeOrIsHgss,
    builtin?.chapterId ?? null
  );
}

export function isChallengeAchievement(
  title: string,
  description: string,
  gameOrRaId?: string | number
): boolean {
  const builtin = findCachedBuiltin(normalizeKey(title), gameOrRaId);
  if (builtin?.isChallenge) return true;
  const text = `${title} ${description}`.toLowerCase();
  return (
    text.includes('set mode') ||
    text.includes('or fewer') ||
    text.includes('at level') ||
    text.includes('only 1') ||
    text.includes('only one') ||
    text.includes('single pok') ||
    text.includes('without')
  );
}
