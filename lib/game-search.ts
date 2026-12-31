import { isObjectivesGame } from '@/data/games';
import {
  getBuiltinAchievementsByGame,
  getChaptersForGame,
  getObjectivesForGame,
  getRouteAreasForGame,
} from '@/data/game-registry';
import { getPokedexFamiliesForGame } from '@/data/pokedex-data';
import { normalizeTypeList, TYPE_LABEL_PT } from '@/lib/pokemon-types';
import { adaptEncounterForGame } from '@/lib/version-adapter';
import {
  inferChapterForLiveAchievement,
  preloadGameTranslations,
  resolveAchievementTranslation,
} from '@/lib/ra-translations';
import { LiveRetroAchievementsResponse } from '@/lib/types';

export interface IndexedChapterSection {
  title: string;
  titleNorm: string;
}

export interface IndexedChapterEntry {
  id: string;
  number: string;
  title: string;
  titleNorm: string;
  sections: IndexedChapterSection[];
  /** Short normalized item / TM / HM tokens extracted from chapter text */
  items: string[];
  /** Original short item labels aligned 1:1 with `items` for compact display */
  itemLabels: string[];
}

export interface IndexedAchievementEntry {
  id: string;
  title: string;
  titleNorm: string;
  description: string;
  descriptionNorm: string;
  chapterId?: string;
  kind: 'achievement' | 'objective';
}

export interface GameSearchIndex {
  gameId: string;
  isObjectives: boolean;
  chapters: IndexedChapterEntry[];
  achievements: IndexedAchievementEntry[];
}

export interface ChapterSearchResult {
  id: string;
  number: string;
  title: string;
  matchHint?: string;
}

export interface AchievementSearchResult {
  id: string;
  title: string;
  description: string;
  chapterId?: string;
  kind: 'achievement' | 'objective';
}

export interface RoutePokedexSearchResult {
  id: string;
  label: string;
  subtitle: string;
  query: string;
  targetTab: 'rotas' | 'pokedex';
}

export interface GameSearchResults {
  chapters: ChapterSearchResult[];
  achievements: AchievementSearchResult[];
  routesPokedex: RoutePokedexSearchResult[];
  total: number;
}

export const SEARCH_MAX_RESULTS = 20;
export const SEARCH_MIN_LENGTH = 2;

const MAX_SHORT_DESC_CHARS = 120;
const MAX_ITEMS_PER_CHAPTER = 24;

/** Lowercase, remove diacritics/accents, and collapse whitespace. */
export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateShort(value: string, maxLen = MAX_SHORT_DESC_CHARS): string {
  const clean = value.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

// Matches TM01 / TM 01 / HM03 Surf / TM27 Return / TR12 etc.
const TM_HM_REGEX =
  /\b((?:TM|HM|TR)\s?\d{1,3}(?:\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)?)\b/g;

// Matches well-known Pokémon item names and key items without copying prose.
const ITEM_PHRASE_REGEX =
  /\b((?:[A-Z][a-zA-Z’']{1,16}\s+){0,2}(?:Ball|Balls|Stone|Stones|Plate|Plates|Key|Card|Rod|Flute|Map|Parcel|Share|Pass|Ticket|Charm|Ring|Bracelet|Lens|Berry|Mail|Scope|Fossil|Egg|Bell|Orb|Scroll|Specs|Band|Scarf|Gem|Crystal|Potion|Potions|Elixir|Revive|Candy|Antidote|Antidotes|Repel|Rope|Bike|Bicycle|TV|Teeth|Case|Finder|Seeker|Flute|Horn|Comb|Mask|Saddle|Exp\.?\s*Share|Max\s+Soup|Leftovers|Amulet\s+Coin|Rare\s+Candy|Gold\s+Teeth|Town\s+Map|Oak[’']s\s+Parcel|Poke\s*Flute|Poké\s*Flute|Silph\s+Scope|Lift\s+Key|Card\s+Key|Coin\s+Case|Vs\.?\s*Seeker|Bicycle|Bike|S\.?S\.?\s*Ticket|Itemfinder|Dowsing\s+MCHN|Master\s+Ball|Mega\s+Stone|Mega\s+Ring|Z-Crystal|Z-Power\s+Ring|Beast\s+Ball|Dusk\s+Ball|Ultra\s+Ball|Great\s+Ball|Safari\s+Ball|Quick\s+Ball|Timer\s+Ball|Oval\s+Charm|Shiny\s+Charm|Azure\s+Flute|Eon\s+Flute|Colorful\s+Screw|Colorful\s+Screws|Canari\s+Plush|Canari\s+Plushes|Escape\s+Rope|Full\s+Restore|Hyper\s+Potion|Super\s+Potion|Max\s+Repel))\b/g;

const ITEM_STOPWORDS = new Set([
  'uma',
  'um',
  'para',
  'com',
  'sem',
  'por',
  'que',
  'como',
  'apos',
  'antes',
  'usar',
  'pegue',
  'receba',
  'compre',
  'ganhe',
  'leve',
  'usa',
  'seu',
  'sua',
  'dos',
  'das',
  'nos',
  'nas',
]);

function extractItemsAndTms(
  texts: string[]
): { labels: string[]; norms: string[] } {
  const seen = new Set<string>();
  const labels: string[] = [];
  const norms: string[] = [];

  const pushCandidate = (raw: string) => {
    if (labels.length >= MAX_ITEMS_PER_CHAPTER) return;
    let clean = raw.replace(/\s+/g, ' ').trim();
    if (clean.length < 3 || clean.length > 32) return;

    // Trim leading Portuguese glue words if regex caught them.
    const parts = clean.split(' ');
    while (parts.length > 1 && ITEM_STOPWORDS.has(normalizeSearchText(parts[0]))) {
      parts.shift();
    }
    clean = parts.join(' ').trim();
    if (clean.length < 3) return;

    const norm = normalizeSearchText(clean);
    if (!norm || seen.has(norm)) return;
    seen.add(norm);
    labels.push(clean);
    norms.push(norm);
  };

  for (const text of texts) {
    if (!text || labels.length >= MAX_ITEMS_PER_CHAPTER) continue;

    TM_HM_REGEX.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = TM_HM_REGEX.exec(text)) !== null) {
      pushCandidate(match[1]);
      if (labels.length >= MAX_ITEMS_PER_CHAPTER) return { labels, norms };
    }

    ITEM_PHRASE_REGEX.lastIndex = 0;
    while ((match = ITEM_PHRASE_REGEX.exec(text)) !== null) {
      pushCandidate(match[1]);
      if (labels.length >= MAX_ITEMS_PER_CHAPTER) return { labels, norms };
    }
  }

  return { labels, norms };
}

export interface BuildGameSearchIndexOptions {
  raGameId?: number;
  liveData?: LiveRetroAchievementsResponse | null;
}

/**
 * Lazily builds a compact, accent-insensitive in-memory index for a single game.
 * Only stores short chapter/section titles, extracted item/TM tags, and
 * achievement/objective title + short description.
 */
export function buildGameSearchIndex(
  activeGameId: string,
  options: BuildGameSearchIndexOptions = {}
): GameSearchIndex {
  const { raGameId = 0, liveData = null } = options;
  const isObjectives = isObjectivesGame(activeGameId);

  const rawChapters = getChaptersForGame(activeGameId);
  const chapters: IndexedChapterEntry[] = rawChapters.map((ch) => {
    const sections: IndexedChapterSection[] = ch.steps.map((step) => ({
      title: step.title,
      titleNorm: normalizeSearchText(step.title),
    }));

    if (ch.gymStrategy) {
      const gymLabel = `${ch.gymStrategy.leader} (${ch.gymStrategy.city} · ${ch.gymStrategy.badgeName})`;
      sections.push({
        title: gymLabel,
        titleNorm: normalizeSearchText(gymLabel),
      });
    }

    // Scan prose solely to extract short TM/HM/item names, then discard the prose.
    const itemSourceTexts: string[] = [
      ch.summary,
      ch.beginnerNote,
      ...ch.missableAlerts,
      ...ch.steps.flatMap((s) =>
        s.missableNote ? [s.title, s.description, s.missableNote] : [s.title, s.description]
      ),
    ];
    if (ch.gymStrategy?.tactic) {
      itemSourceTexts.push(ch.gymStrategy.tactic);
    }

    const { labels, norms } = extractItemsAndTms(itemSourceTexts);

    return {
      id: ch.id,
      number: ch.number,
      title: ch.title,
      titleNorm: normalizeSearchText(`${ch.number} ${ch.title} ${ch.regionArea}`),
      sections,
      items: norms,
      itemLabels: labels,
    };
  });

  const achievements: IndexedAchievementEntry[] = [];

  if (isObjectives) {
    const objectives = getObjectivesForGame(activeGameId);
    for (const obj of objectives) {
      const shortDesc = truncateShort(obj.description);
      achievements.push({
        id: obj.id,
        title: obj.title,
        titleNorm: normalizeSearchText(obj.title),
        description: shortDesc,
        descriptionNorm: normalizeSearchText(shortDesc),
        chapterId: obj.chapterId,
        kind: 'objective',
      });
    }
  } else {
    const hasLive =
      raGameId > 0 &&
      Boolean(liveData?.configured) &&
      liveData?.gameId === raGameId &&
      Array.isArray(liveData?.achievements) &&
      (liveData?.achievements?.length ?? 0) > 0;

    if (raGameId > 0) {
      void preloadGameTranslations(raGameId || activeGameId);
    }

    if (hasLive && liveData?.achievements) {
      for (const ach of liveData.achievements) {
        const translated = resolveAchievementTranslation(
          ach.title,
          ach.description,
          raGameId,
          ach.id
        );
        const displayTitle = translated?.titlePt ?? ach.title;
        const displayDesc = truncateShort(
          translated?.descriptionPt ?? ach.description
        );
        const chapterId =
          inferChapterForLiveAchievement(
            ach.title,
            ach.description,
            activeGameId
          ) ?? undefined;

        achievements.push({
          id: `ra-${ach.id}`,
          title: displayTitle,
          titleNorm: normalizeSearchText(`${displayTitle} ${ach.title}`),
          description: displayDesc,
          descriptionNorm: normalizeSearchText(
            `${displayDesc} ${truncateShort(ach.description)}`
          ),
          chapterId,
          kind: 'achievement',
        });
      }
    } else {
      const builtin = getBuiltinAchievementsByGame(activeGameId, raGameId);
      for (const ach of builtin) {
        const shortDesc = truncateShort(ach.descriptionPt);
        achievements.push({
          id: ach.id,
          title: ach.title,
          titleNorm: normalizeSearchText(`${ach.title} ${ach.raTitleEn}`),
          description: shortDesc,
          descriptionNorm: normalizeSearchText(
            `${shortDesc} ${truncateShort(ach.descriptionEn)}`
          ),
          chapterId: ach.chapterId,
          kind: 'achievement',
        });
      }
    }
  }

  return {
    gameId: activeGameId,
    isObjectives,
    chapters,
    achievements,
  };
}

/**
 * Queries the memoized index plus already-filtered route/Pokédex hits,
 * returning at most `maxTotal` (default 20) results grouped by section.
 */
export function queryGameSearchIndex(
  index: GameSearchIndex,
  rawQuery: string,
  routePokedexCandidates: RoutePokedexSearchResult[],
  maxTotal = SEARCH_MAX_RESULTS
): GameSearchResults | null {
  const q = normalizeSearchText(rawQuery);
  if (q.length < SEARCH_MIN_LENGTH) return null;

  const chapterMatches: { score: number; result: ChapterSearchResult }[] = [];
  for (const ch of index.chapters) {
    let score = 0;
    let matchHint: string | undefined;

    if (ch.titleNorm.includes(q)) {
      score = ch.titleNorm.startsWith(q) ? 100 : 80;
    }

    const matchedSection = ch.sections.find((sec) => sec.titleNorm.includes(q));
    if (matchedSection) {
      if (score === 0) score = 60;
      matchHint = matchedSection.title;
    }

    const matchedItemIdx = ch.items.findIndex((item) => item.includes(q));
    if (matchedItemIdx !== -1) {
      if (score === 0) score = 50;
      if (!matchHint) {
        matchHint = `Item/TM: ${ch.itemLabels[matchedItemIdx]}`;
      }
    }

    if (score > 0) {
      chapterMatches.push({
        score,
        result: {
          id: ch.id,
          number: ch.number,
          title: ch.title,
          matchHint,
        },
      });
    }
  }
  chapterMatches.sort((a, b) => b.score - a.score);

  const achMatches: { score: number; result: AchievementSearchResult }[] = [];
  for (const ach of index.achievements) {
    let score = 0;
    if (ach.titleNorm.includes(q)) {
      score = ach.titleNorm.startsWith(q) ? 100 : 80;
    } else if (ach.descriptionNorm.includes(q)) {
      score = 50;
    }
    if (score > 0) {
      achMatches.push({
        score,
        result: {
          id: ach.id,
          title: ach.title,
          description: ach.description,
          chapterId: ach.chapterId,
          kind: ach.kind,
        },
      });
    }
  }
  achMatches.sort((a, b) => b.score - a.score);

  // Allocate slots fairly across the 3 groups up to maxTotal (default 20),
  // then distribute any leftover slots to groups with remaining matches.
  const allChapters = chapterMatches.map((m) => m.result);
  const allAchs = achMatches.map((m) => m.result);
  const allRoutes = routePokedexCandidates;

  let cTake = Math.min(allChapters.length, 7);
  let aTake = Math.min(allAchs.length, 7);
  let rTake = Math.min(allRoutes.length, maxTotal - cTake - aTake);

  let remaining = maxTotal - (cTake + aTake + rTake);
  if (remaining > 0 && cTake < allChapters.length) {
    const add = Math.min(remaining, allChapters.length - cTake);
    cTake += add;
    remaining -= add;
  }
  if (remaining > 0 && aTake < allAchs.length) {
    const add = Math.min(remaining, allAchs.length - aTake);
    aTake += add;
    remaining -= add;
  }
  if (remaining > 0 && rTake < allRoutes.length) {
    const add = Math.min(remaining, allRoutes.length - rTake);
    rTake += add;
    remaining -= add;
  }

  const chapters = allChapters.slice(0, cTake);
  const achievements = allAchs.slice(0, aTake);
  const routesPokedex = allRoutes.slice(0, rTake);

  return {
    chapters,
    achievements,
    routesPokedex,
    total: chapters.length + achievements.length + routesPokedex.length,
  };
}

export interface SearchRoutePokedexOptions {
  mode?: 'all' | 'rotas' | 'pokedex';
  maxResults?: number;
}

/**
 * Computes route & Pokédex candidate matches for a game using the same field rules
 * as RoutesPokedexView so the global top-bar search works from any tab without
 * duplicating index logic.
 */
export function searchRoutePokedexForGame(
  activeGameId: string,
  rawQuery: string,
  options: SearchRoutePokedexOptions = {}
): RoutePokedexSearchResult[] {
  const { mode = 'all', maxResults = SEARCH_MAX_RESULTS } = options;
  const q = normalizeSearchText(rawQuery);
  if (q.length < SEARCH_MIN_LENGTH) return [];

  const candidates: RoutePokedexSearchResult[] = [];
  const seen = new Set<string>();

  if (mode === 'all' || mode === 'rotas') {
    const routeAreas = getRouteAreasForGame(activeGameId);
    for (const area of routeAreas) {
      if (candidates.length >= maxResults) break;

      const areaNameMatch = normalizeSearchText(area.name).includes(q);
      const matchedEncounters = area.encounters
        .map((enc) => adaptEncounterForGame(enc, activeGameId))
        .filter((enc) => {
          if (areaNameMatch) return true;
          const paddedId = String(enc.pokemonId).padStart(3, '0');
          const ptTypes = normalizeTypeList(enc.types).map((t) =>
            normalizeSearchText(TYPE_LABEL_PT[t])
          );
          return (
            normalizeSearchText(enc.name).includes(q) ||
            normalizeSearchText(enc.location).includes(q) ||
            normalizeSearchText(enc.method).includes(q) ||
            enc.types.some((t) => normalizeSearchText(t).includes(q)) ||
            ptTypes.some((t) => t.includes(q)) ||
            String(enc.pokemonId).includes(q) ||
            paddedId.includes(q)
          );
        });

      if (matchedEncounters.length === 0) continue;

      if (areaNameMatch) {
        const areaKey = `area-${area.id}`;
        if (!seen.has(areaKey)) {
          seen.add(areaKey);
          candidates.push({
            id: areaKey,
            label: area.name,
            subtitle: `Rota · ${matchedEncounters.length} ${
              matchedEncounters.length === 1 ? 'encontro' : 'encontros'
            }`,
            query: area.name,
            targetTab: 'rotas',
          });
        }
      }

      for (const enc of matchedEncounters) {
        if (candidates.length >= maxResults) break;
        const encKey = `enc-${enc.pokemonId}`;
        if (seen.has(encKey)) continue;
        seen.add(encKey);
        candidates.push({
          id: encKey,
          label: `${enc.name} (#${String(enc.pokemonId).padStart(3, '0')})`,
          subtitle: `${area.name} · ${enc.method}`,
          query: enc.name,
          targetTab: 'rotas',
        });
      }
    }
  }

  if ((mode === 'all' || mode === 'pokedex') && candidates.length < maxResults) {
    const families = getPokedexFamiliesForGame(activeGameId);
    for (const fam of families) {
      if (candidates.length >= maxResults) break;
      const titleMatch = normalizeSearchText(fam.title).includes(q);
      const matchedNode = fam.nodes.find((node) => {
        if (titleMatch) return true;
        const paddedId = String(node.pokemonId).padStart(3, '0');
        const ptTypes = node.types.map((t) =>
          normalizeSearchText(TYPE_LABEL_PT[t])
        );
        const enTypes = node.types.map((t) => normalizeSearchText(t));
        return (
          normalizeSearchText(node.name).includes(q) ||
          String(node.pokemonId).includes(q) ||
          paddedId.includes(q) ||
          (node.evolutionMethod
            ? normalizeSearchText(node.evolutionMethod).includes(q)
            : false) ||
          ptTypes.some((t) => t.includes(q)) ||
          enTypes.some((t) => t.includes(q))
        );
      });

      if (!matchedNode) continue;

      const firstNode = fam.nodes[0] ?? matchedNode;
      // Avoid repeating the exact same Pokémon if already suggested via route encounter
      if (mode === 'all' && seen.has(`enc-${matchedNode.pokemonId}`)) {
        continue;
      }

      const key = `dex-${fam.familyId}`;
      if (seen.has(key)) continue;
      seen.add(key);
      candidates.push({
        id: key,
        label: fam.title,
        subtitle: `Pokédex · #${String(firstNode.pokemonId).padStart(3, '0')} ${firstNode.name}`,
        query: matchedNode.name,
        targetTab: 'pokedex',
      });
    }
  }

  return candidates;
}

export interface GameSearchSuggestion {
  label: string;
  query: string;
  hint: string;
}

/**
 * Generates 3 short example queries backed by the active game's lazy index
 * so users understand search spans chapters/TMs, achievements/objectives, and routes/Pokédex.
 */
export function getGameSearchSuggestions(
  index: GameSearchIndex | null
): GameSearchSuggestion[] {
  if (!index) {
    return [
      { label: 'Eevee', query: 'Eevee', hint: 'Pokémon / Rota' },
      { label: 'TM28', query: 'TM28', hint: 'Item / Capítulo' },
      { label: 'Liga', query: 'Liga', hint: 'Conquista / Marco' },
    ];
  }

  const hasEevee =
    searchRoutePokedexForGame(index.gameId, 'Eevee', { maxResults: 1 }).length >
    0;
  let pokemonQuery = 'Eevee';
  if (!hasEevee) {
    const firstFamilyNode = getPokedexFamiliesForGame(index.gameId)[0]?.nodes[0];
    if (firstFamilyNode?.name) {
      pokemonQuery = firstFamilyNode.name;
    }
  }

  let tmQuery = 'TM28';
  const hasTm28 = index.chapters.some(
    (ch) =>
      ch.items.some((item) => item.includes('tm28')) ||
      ch.titleNorm.includes('tm28')
  );
  if (!hasTm28) {
    let foundTm: string | null = null;
    for (const ch of index.chapters) {
      const label = ch.itemLabels.find((lbl) => /^(TM|HM|TR)\s?\d+/i.test(lbl));
      if (label) {
        const match = label.match(/^((?:TM|HM|TR)\s?\d{1,3})/i);
        foundTm = match ? match[1] : label;
        break;
      }
    }
    tmQuery = foundTm ?? 'Ginásio';
  }

  const shortAchievement =
    index.achievements.find(
      (ach) => ach.title.length >= 4 && ach.title.length <= 24
    ) ?? index.achievements[0];
  const achievementQuery = shortAchievement
    ? shortAchievement.title.slice(0, 24).trim()
    : index.isObjectives
    ? 'Liga'
    : 'Champion';

  return [
    {
      label: pokemonQuery,
      query: pokemonQuery,
      hint: 'Pokémon / Rota',
    },
    {
      label: tmQuery,
      query: tmQuery,
      hint: 'TM / Capítulo',
    },
    {
      label: achievementQuery,
      query: achievementQuery,
      hint: index.isObjectives ? 'Objetivo' : 'Conquista',
    },
  ];
}

