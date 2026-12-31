import { BuiltinAchievement } from '@/lib/types';

export type TranslationLang = 'pt' | (string & {});

export const DEFAULT_TRANSLATION_LANG: TranslationLang = 'pt';

export interface RaRegistryEntry {
  /** Game ID on RetroAchievements */
  raId: number;
  /** Optional aliases pointing to the same canonical game key */
  aliases?: readonly string[];
  /**
   * Lazy loader for the game's builtin achievements.
   * Accepts an optional language code (currently only 'pt' is shipped);
   * loaders automatically fall back to 'pt' when a language is unavailable.
   */
  load: (lang?: TranslationLang) => Promise<BuiltinAchievement[]>;
}

/**
 * Single declarative registry of all RetroAchievements-supported games.
 * Adding a new game in the future = 1 line here.
 */
export const RA_REGISTRY: Record<string, RaRegistryEntry> = {
  red: { raId: 724, load: async () => (await import('@/data/gen1-rby/achievements')).getRbyBuiltinAchievements('red', 724) },
  blue: { raId: 586, load: async () => (await import('@/data/gen1-rby/achievements')).getRbyBuiltinAchievements('blue', 586) },
  yellow: { raId: 723, load: async () => (await import('@/data/gen1-rby/achievements')).getRbyBuiltinAchievements('yellow', 723) },
  firered: { raId: 515, load: async () => (await import('@/data/gen1-frlg/achievements')).FIRERED_BUILTIN_ACHIEVEMENTS },
  leafgreen: { raId: 788, load: async () => (await import('@/data/gen1-frlg/achievements')).LEAFGREEN_BUILTIN_ACHIEVEMENTS },
  gold: { raId: 576, load: async () => (await import('@/data/gen2-gs/achievements')).getGsBuiltinAchievements('gold', 576) },
  silver: { raId: 722, load: async () => (await import('@/data/gen2-gs/achievements')).getGsBuiltinAchievements('silver', 722) },
  crystal: { raId: 810, load: async () => (await import('@/data/gen2-crystal/achievements')).CRYSTAL_BUILTIN_ACHIEVEMENTS },
  heartgold: { raId: 7212, aliases: ['hgss'], load: async () => (await import('@/data/gen2-hgss/achievements')).HGSS_BUILTIN_ACHIEVEMENTS },
  soulsilver: { raId: 39076, load: async () => (await import('@/data/gen2-hgss/achievements')).getHgssBuiltinAchievements('soulsilver', 39076) },
  ruby: { raId: 790, load: async () => (await import('@/data/gen3-rs/achievements')).RUBY_BUILTIN_ACHIEVEMENTS },
  sapphire: { raId: 791, load: async () => (await import('@/data/gen3-rs/achievements')).SAPPHIRE_BUILTIN_ACHIEVEMENTS },
  emerald: { raId: 668, load: async () => (await import('@/data/gen3-emerald/achievements')).EMERALD_BUILTIN_ACHIEVEMENTS },
  diamond: { raId: 9852, load: async () => (await import('@/data/gen4-dp/achievements')).getDpBuiltinAchievements('diamond') },
  pearl: { raId: 25369, load: async () => (await import('@/data/gen4-dp/achievements')).getDpBuiltinAchievements('pearl') },
  platinum: { raId: 11732, load: async () => (await import('@/data/gen4-platinum/achievements')).PLATINUM_BUILTIN_ACHIEVEMENTS },
  black: { raId: 3887, load: async () => (await import('@/data/gen5-bw/achievements')).getBwBuiltinAchievements('black', 3887) },
  white: { raId: 16211, load: async () => (await import('@/data/gen5-bw/achievements')).getBwBuiltinAchievements('white', 16211) },
  black2: { raId: 5853, load: async () => (await import('@/data/gen5-b2w2/achievements')).getB2w2BuiltinAchievements('black2', 5853) },
  white2: { raId: 16197, load: async () => (await import('@/data/gen5-b2w2/achievements')).getB2w2BuiltinAchievements('white2', 16197) },
};

const RA_KEY_LOOKUP = new Map<string, string>();
for (const [gameKey, entry] of Object.entries(RA_REGISTRY)) {
  RA_KEY_LOOKUP.set(gameKey, gameKey);
  RA_KEY_LOOKUP.set(String(entry.raId), gameKey);
  for (const alias of entry.aliases ?? []) {
    RA_KEY_LOOKUP.set(alias.toLowerCase(), gameKey);
  }
}

/**
 * Resolves a gameId, RA numeric ID, alias, or legacy boolean flag to the
 * canonical key in `RA_REGISTRY`. Returns `null` when unknown.
 */
export function resolveRaGameKey(
  gameOrRaId?: string | number | boolean
): string | null {
  if (gameOrRaId === undefined) return null;
  if (typeof gameOrRaId === 'boolean') {
    return gameOrRaId ? 'heartgold' : 'firered';
  }
  const normalized = String(gameOrRaId).trim().toLowerCase();
  if (!normalized) return null;
  return RA_KEY_LOOKUP.get(normalized) ?? null;
}

/**
 * Normalizes a requested language code; currently falls back to `'pt'`
 * whenever an unsupported/missing language is requested.
 */
export function resolveTranslationLang(
  lang?: TranslationLang
): TranslationLang {
  if (!lang) return DEFAULT_TRANSLATION_LANG;
  const clean = lang.trim().toLowerCase();
  return clean === 'pt' || clean === 'pt-br' ? 'pt' : DEFAULT_TRANSLATION_LANG;
}

/**
 * Lazily loads builtin achievements for a single registered game.
 */
export async function loadGameAchievements(
  gameOrRaId?: string | number | boolean,
  lang?: TranslationLang
): Promise<BuiltinAchievement[]> {
  const key = resolveRaGameKey(gameOrRaId);
  if (!key) return [];
  const entry = RA_REGISTRY[key];
  if (!entry) return [];
  const resolvedLang = resolveTranslationLang(lang);
  try {
    const items = await entry.load(resolvedLang);
    if (items.length > 0 || resolvedLang === DEFAULT_TRANSLATION_LANG) {
      return items;
    }
    return await entry.load(DEFAULT_TRANSLATION_LANG);
  } catch {
    if (resolvedLang !== DEFAULT_TRANSLATION_LANG) {
      return entry.load(DEFAULT_TRANSLATION_LANG);
    }
    return [];
  }
}
