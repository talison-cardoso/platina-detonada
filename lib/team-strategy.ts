import {
  getChaptersForGame,
  getRouteAreasForGame,
} from '@/data/game-registry';
import {
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGen6PlusGame,
  isGoldSilverGame,
  isHgssGame,
  isRbyGame,
  isRubySapphireGame,
  isYellowGame,
} from '@/data/games';
import {
  getNodeExclusivityNote,
  getPokedexFamiliesForGame,
  PokedexFamily,
  PokedexNode,
} from '@/data/pokedex-data';
import {
  getTeamSpeciesCatalogForGame,
} from '@/data/team-catalog';
import {
  GymMatchupAnalysis,
  PokemonType,
  TYPE_LABEL_PT,
  TeamSpeciesEntry,
  analyzeTeamAgainstGym,
  getAvailableTypes,
  getTypeEffectiveness,
  parseSpecialtyTypes,
} from '@/lib/pokemon-types';
import { WalkthroughChapter } from '@/lib/types';

export interface GymCoverageOverviewItem {
  chapterId: string;
  chapterNumber: string;
  leader: string;
  specialty: string;
  acePokemon: string;
  recommendedLevel: number;
  isCompleted: boolean;
  analysis: GymMatchupAnalysis;
}

export interface SlotCandidateRecommendation {
  pokemonId: number;
  name: string;
  types: PokemonType[];
  finalFormName?: string;
  isCaught: boolean;
  isEvolved: boolean;
  coversLeaders: string[];
  coversCount: number;
  resistsWeaknessTypes: PokemonType[];
  hmUtilities: string[];
  reason: string;
}

export interface TeamGapAnalysis {
  missingOffensiveTypes: PokemonType[];
  sharedWeaknesses: PokemonType[];
  uncoveredGyms: {
    chapterId: string;
    leader: string;
    specialty: string;
    uncoveredEnemyCount: number;
  }[];
  recommendedTypes: PokemonType[];
  candidates: SlotCandidateRecommendation[];
  remainingSlots: number;
  totalRemainingGyms: number;
}

export interface HmUtilityEntry {
  id: 'surf' | 'fly' | 'cut' | 'strength' | 'flash_smash' | 'waterfall';
  name: string;
  description: string;
  requiredNote: string;
  coveredBy: string[];
  covered: boolean;
}

// Commonly known Gen 1-5 HM learners / strong heuristic by species ID & type
const FLY_EXTRA_IDS = new Set([6, 149, 150, 249, 250, 329, 330, 373, 445, 468, 623, 635, 643, 644]);
const SURF_EXTRA_IDS = new Set([
  31, 34, 68, 108, 112, 115, 143, 149, 151, 248, 251, 264, 289, 297, 306, 359,
  400, 445, 463, 464, 484, 571, 614, 621, 635, 646,
]);
const CUT_EXTRA_IDS = new Set([
  3, 4, 5, 6, 27, 28, 30, 31, 33, 34, 45, 51, 52, 53, 56, 57, 69, 70, 71, 123,
  127, 149, 154, 157, 160, 212, 214, 215, 217, 227, 248, 254, 264, 286, 306,
  335, 359, 400, 445, 461, 472, 497, 503, 530, 542, 553, 571, 612, 625,
]);
const STRENGTH_EXTRA_IDS = new Set([
  3, 6, 9, 31, 34, 57, 59, 62, 68, 75, 76, 80, 99, 105, 108, 112, 115, 127, 128,
  130, 143, 149, 157, 160, 185, 208, 214, 217, 232, 241, 248, 257, 260, 286,
  289, 297, 306, 330, 373, 376, 389, 392, 400, 445, 448, 460, 464, 473, 500,
  503, 530, 534, 553, 560, 612, 621, 623, 635,
]);
const WATERFALL_EXTRA_IDS = new Set([130, 149, 184, 395, 503, 614]);

function getHmTagsForSpecies(species: TeamSpeciesEntry, gameId: string): string[] {
  const tags: string[] = [];
  const hasType = (t: PokemonType) => species.types.includes(t);

  if (hasType('Water') || SURF_EXTRA_IDS.has(species.pokemonId)) {
    tags.push('Surf');
  }
  if (hasType('Flying') || FLY_EXTRA_IDS.has(species.pokemonId)) {
    tags.push('Fly');
  }
  if (
    hasType('Grass') ||
    hasType('Bug') ||
    CUT_EXTRA_IDS.has(species.pokemonId)
  ) {
    tags.push('Cut');
  }
  if (
    hasType('Fighting') ||
    hasType('Rock') ||
    hasType('Ground') ||
    STRENGTH_EXTRA_IDS.has(species.pokemonId)
  ) {
    tags.push('Strength');
  }
  if (
    !isRbyGame(gameId) &&
    (hasType('Water') || WATERFALL_EXTRA_IDS.has(species.pokemonId))
  ) {
    tags.push('Waterfall');
  }
  return tags;
}

export function analyzeHmUtilities(
  teamSpecies: TeamSpeciesEntry[],
  gameId: string
): HmUtilityEntry[] {
  const isBwFamily = isBlackWhiteGame(gameId) || isBlackWhite2Game(gameId);
  const isRby = isRbyGame(gameId);
  const isGen2 =
    isGoldSilverGame(gameId) || isCrystalGame(gameId) || isHgssGame(gameId);
  const isHoenn = isRubySapphireGame(gameId) || isEmeraldGame(gameId);

  const byHm = (matcher: (m: TeamSpeciesEntry) => boolean) =>
    teamSpecies.filter(matcher).map((m) => m.name);

  const surfUsers = byHm(
    (m) => m.types.includes('Water') || SURF_EXTRA_IDS.has(m.pokemonId)
  );
  const flyUsers = byHm(
    (m) => m.types.includes('Flying') || FLY_EXTRA_IDS.has(m.pokemonId)
  );
  const cutUsers = byHm(
    (m) =>
      m.types.includes('Grass') ||
      m.types.includes('Bug') ||
      CUT_EXTRA_IDS.has(m.pokemonId)
  );
  const strengthUsers = byHm(
    (m) =>
      m.types.includes('Fighting') ||
      m.types.includes('Rock') ||
      m.types.includes('Ground') ||
      STRENGTH_EXTRA_IDS.has(m.pokemonId)
  );
  const flashSmashUsers = byHm((m) =>
    isBwFamily || isHoenn || isDiamondPearlGame(gameId)
      ? m.types.includes('Fighting') ||
        m.types.includes('Rock') ||
        m.types.includes('Ground') ||
        m.types.includes('Steel')
      : m.types.includes('Electric') ||
        m.types.includes('Psychic') ||
        m.types.includes('Normal') ||
        m.types.includes('Grass')
  );
  const waterfallUsers = byHm(
    (m) => m.types.includes('Water') || WATERFALL_EXTRA_IDS.has(m.pokemonId)
  );

  const entries: HmUtilityEntry[] = [
    {
      id: 'surf',
      name: 'Surf',
      description: 'Travessia marítima e golpe especial de Água confiável.',
      requiredNote: isBwFamily
        ? 'Obrigatória em rotas opcionais e Victory Road'
        : 'Essencial na campanha',
      coveredBy: surfUsers,
      covered: surfUsers.length > 0,
    },
    {
      id: 'fly',
      name: 'Fly',
      description: 'Viagem rápida entre cidades já visitadas.',
      requiredNote: 'Alta conveniência',
      coveredBy: flyUsers,
      covered: flyUsers.length > 0,
    },
    {
      id: 'strength',
      name: 'Strength',
      description: 'Empurra rochas em cavernas e na Victory Road.',
      requiredNote: isBwFamily ? 'Útil na Victory Road' : 'Essencial em cavernas',
      coveredBy: strengthUsers,
      covered: strengthUsers.length > 0,
    },
    {
      id: 'cut',
      name: 'Cut',
      description: 'Libera arbustos e atalhos (recomendado em HM user separado).',
      requiredNote: isBwFamily ? 'Atalhos e Dreamyard' : 'Atalhos e Ginásios',
      coveredBy: cutUsers,
      covered: cutUsers.length > 0,
    },
    {
      id: 'flash_smash',
      name: isBwFamily || isHoenn || isDiamondPearlGame(gameId)
        ? 'Rock Smash'
        : 'Flash',
      description:
        isBwFamily || isHoenn || isDiamondPearlGame(gameId)
          ? 'Quebra rochas no caminho e em cavernas.'
          : 'Ilumina cavernas escuras (Rock Tunnel / Mt. Mortar).',
      requiredNote: isRby ? 'Opcional (ajuda no Rock Tunnel)' : 'Cavernas e rotas',
      coveredBy: flashSmashUsers,
      covered: flashSmashUsers.length > 0,
    },
  ];

  if (!isRby) {
    entries.push({
      id: 'waterfall',
      name: 'Waterfall',
      description: 'Sobe cachoeiras no fim da campanha e pós-game.',
      requiredNote: isGen2 || isHoenn ? 'Essencial na Liga / Tohjo Falls' : 'Pós-game / Liga',
      coveredBy: waterfallUsers,
      covered: waterfallUsers.length > 0,
    });
  }

  return entries;
}

export function buildGlobalGymOverview(
  activeGameId: string,
  teamSpecies: TeamSpeciesEntry[],
  completedStepIds: string[]
): GymCoverageOverviewItem[] {
  const gymChapters: WalkthroughChapter[] = getChaptersForGame(
    activeGameId
  ).filter((ch) => Boolean(ch.gymStrategy));

  const matchupOptions = {
    isGen1: isRbyGame(activeGameId),
    isGen6: isGen6PlusGame(activeGameId),
  };

  return gymChapters.map((ch) => {
    const gym = ch.gymStrategy!;
    return {
      chapterId: ch.id,
      chapterNumber: ch.number,
      leader: gym.leader,
      specialty: gym.specialty,
      acePokemon: gym.acePokemon,
      recommendedLevel: gym.recommendedLevel,
      isCompleted:
        ch.steps.length > 0 &&
        ch.steps.every((s) => completedStepIds.includes(s.id)),
      analysis: analyzeTeamAgainstGym(teamSpecies, gym, matchupOptions),
    };
  });
}

// Curated strong non-legendary fallback priority ids (so suggestions feel genuinely smart for playthroughs)
const OBSCURE_OR_SKIP_IDS = new Set([
  132, // Ditto
  201, // Unown
  235, // Smeargle
  292, // Shedinja
  129, // Magikarp
  10, 11, 13, 14, // Caterpie/Weedle line
  265, 266, 268, // Wurmple line
  401, // Kricketot
  349, // Feebas
  370, // Luvdisc
  190, // Aipom
  225, // Delibird
  222, // Corsola
  172, 173, 174, 175, 236, 238, 239, 240, 298, 360, 406, 433, 438, 439, 440, 446, 447, 458, // babies
  // Box / Mythical legendaries avoided in general team gap suggestions
  144, 145, 146, 150, 151,
  243, 244, 245, 249, 250, 251,
  377, 378, 379, 380, 381, 382, 383, 384, 385, 386,
  480, 481, 482, 483, 484, 485, 486, 487, 488, 489, 490, 491, 492, 493,
  494, 638, 639, 640, 641, 642, 643, 644, 645, 646, 647, 648, 649,
  716, 717, 718, 719, 720, 721,
]);

// High-reliability playthrough staples to break ties nicely
const STAPLE_BONUS_IDS = new Set([
  3, 6, 9, 18, 22, 26, 31, 34, 38, 45, 51, 55, 57, 59, 62, 64, 65, 67, 68, 71,
  73, 75, 76, 78, 80, 82, 85, 87, 93, 94, 97, 103, 105, 106, 107, 112, 115, 121,
  122, 123, 124, 125, 126, 130, 131, 134, 135, 136, 142, 143, 149,
  154, 157, 160, 169, 171, 181, 184, 195, 196, 197, 199, 208, 212, 214, 217, 221,
  227, 229, 230, 232, 241, 248,
  254, 257, 260, 272, 275, 277, 282, 286, 289, 297, 306, 310, 319, 323, 330, 334,
  350, 359, 365, 373, 376,
  389, 392, 395, 398, 405, 407, 423, 428, 430, 445, 448, 454, 461, 462, 464, 466,
  467, 468, 472, 473, 475, 479,
  497, 500, 503, 508, 521, 526, 530, 534, 537, 542, 545, 549, 553, 555, 560, 565,
  567, 571, 579, 584, 589, 593, 596, 598, 604, 609, 612, 620, 623, 625, 628, 630,
  635, 637,
]);

function buildFamilyMaps(families: PokedexFamily[]) {
  const pokemonToFamily = new Map<number, string>();
  const nonFinalIds = new Set<number>();
  const oppositeExclusiveIds = new Set<number>();

  for (const fam of families) {
    for (const node of fam.nodes) {
      pokemonToFamily.set(node.pokemonId, fam.familyId);
      if (node.evolvesFrom) {
        nonFinalIds.add(node.evolvesFrom);
      }
    }
  }

  return { pokemonToFamily, nonFinalIds, oppositeExclusiveIds };
}

function isOppositeVersionExclusive(
  fam: PokedexFamily | undefined,
  pokemonId: number,
  gameId: string
): boolean {
  if (!fam) return false;
  const node = fam.nodes.find((n) => n.pokemonId === pokemonId);
  if (!node) return false;
  const note = getNodeExclusivityNote(node, gameId);
  if (!note) return false;
  const lower = note.toLowerCase();
  return (
    lower.includes('apenas em') ||
    lower.includes('exclusivo de') ||
    lower.includes('não aparece em') ||
    lower.includes('troca')
  );
}

const BABY_ONLY_IDS = new Set([
  172, 173, 174, 175, 236, 238, 239, 240, 298, 360, 406, 433, 438, 439, 440,
  446, 447, 458,
]);

const OTHER_STARTER_IDS = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9,
  152, 153, 154, 155, 156, 157, 158, 159, 160,
  252, 253, 254, 255, 256, 257, 258, 259, 260,
  387, 388, 389, 390, 391, 392, 393, 394, 395,
  495, 496, 497, 498, 499, 500, 501, 502, 503,
]);

function resolveEvolutionLineage(
  fam: PokedexFamily | undefined,
  targetId: number
): PokedexNode[] {
  if (!fam || fam.nodes.length === 0) return [];
  const byId = new Map(fam.nodes.map((n) => [n.pokemonId, n]));
  const lineage: PokedexNode[] = [];
  const seen = new Set<number>();
  let curr = byId.get(targetId);

  while (curr && !seen.has(curr.pokemonId)) {
    seen.add(curr.pokemonId);
    lineage.unshift(curr);
    curr = curr.evolvesFrom ? byId.get(curr.evolvesFrom) : undefined;
  }

  return lineage;
}

export function analyzeTeamGaps(
  activeGameId: string,
  teamSpecies: TeamSpeciesEntry[],
  caughtPokemonIds: number[],
  completedStepIds: string[],
  evolvedPokemonIds: number[] = []
): TeamGapAnalysis {
  const matchupOptions = {
    isGen1: isRbyGame(activeGameId),
    isGen6: isGen6PlusGame(activeGameId),
  };
  const availableTypes = getAvailableTypes(matchupOptions);
  const remainingSlots = Math.max(0, 6 - teamSpecies.length);
  const gymOverview = buildGlobalGymOverview(
    activeGameId,
    teamSpecies,
    completedStepIds
  );

  const remainingGyms = gymOverview.filter((g) => !g.isCompleted);
  const activeGyms = remainingGyms.length > 0 ? remainingGyms : gymOverview;

  // Identify uncovered gyms / leaders
  const uncoveredGyms = activeGyms
    .filter((g) => g.analysis.coveredEnemyCount < g.analysis.totalEnemyCount)
    .map((g) => ({
      chapterId: g.chapterId,
      leader: g.leader,
      specialty: g.specialty,
      uncoveredEnemyCount:
        g.analysis.totalEnemyCount - g.analysis.coveredEnemyCount,
    }));

  // Count how strongly each attacking type helps cover currently uncovered enemy Pokemon
  const offensiveNeedScore = new Map<PokemonType, number>();
  for (const g of activeGyms) {
    for (const enemy of g.analysis.enemyMatchups) {
      if (enemy.coveringMembers.length > 0) continue;
      for (const atkType of availableTypes) {
        const mult = getTypeEffectiveness(atkType, enemy.types, matchupOptions);
        if (mult >= 2) {
          offensiveNeedScore.set(
            atkType,
            (offensiveNeedScore.get(atkType) ?? 0) + (mult >= 4 ? 2 : 1)
          );
        }
      }
    }
  }

  // Defensive weaknesses shared by 2+ team members (or any type hitting a solo member weakly)
  const sharedWeaknesses: PokemonType[] = [];
  if (teamSpecies.length > 0) {
    const threshold = teamSpecies.length === 1 ? 1 : 2;
    for (const atkType of availableTypes) {
      let weakCount = 0;
      let resistCount = 0;
      for (const member of teamSpecies) {
        const mult = getTypeEffectiveness(atkType, member.types, matchupOptions);
        if (mult >= 2) weakCount += 1;
        else if (mult < 1) resistCount += 1;
      }
      if (weakCount >= threshold && resistCount === 0) {
        sharedWeaknesses.push(atkType);
      }
    }
  }

  const missingOffensiveTypes = Array.from(offensiveNeedScore.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([type]) => type);

  // Recommend composite priority types (offensive gap + defensive resistances)
  const typePriority = new Map<PokemonType, number>(offensiveNeedScore);
  for (const weakAtk of sharedWeaknesses) {
    for (const defType of availableTypes) {
      if (getTypeEffectiveness(weakAtk, [defType], matchupOptions) < 1) {
        typePriority.set(defType, (typePriority.get(defType) ?? 0) + 1.5);
      }
    }
  }
  const recommendedTypes = Array.from(typePriority.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([t]) => t);

  if (remainingSlots === 0) {
    return {
      missingOffensiveTypes,
      sharedWeaknesses,
      uncoveredGyms,
      recommendedTypes,
      candidates: [],
      remainingSlots: 0,
      totalRemainingGyms: activeGyms.length,
    };
  }

  const families = getPokedexFamiliesForGame(activeGameId);
  const { pokemonToFamily, nonFinalIds } = buildFamilyMaps(families);
  const familyById = new Map(families.map((f) => [f.familyId, f]));

  const usedIds = new Set(teamSpecies.map((m) => m.pokemonId));
  const usedFamilies = new Set<string>();
  for (const m of teamSpecies) {
    const famId = pokemonToFamily.get(m.pokemonId);
    if (famId) usedFamilies.add(famId);
  }
  const existingTypes = new Set<PokemonType>();
  for (const m of teamSpecies) {
    for (const t of m.types) existingTypes.add(t);
  }

  const hms = analyzeHmUtilities(teamSpecies, activeGameId);
  const missingHms = new Set(hms.filter((h) => !h.covered).map((h) => h.name));
  const caughtSet = new Set(caughtPokemonIds);
  const registeredSet = new Set([...caughtPokemonIds, ...evolvedPokemonIds]);
  const routeEncounterIds = new Set(
    getRouteAreasForGame(activeGameId).flatMap((area) =>
      area.encounters.map((enc) => enc.pokemonId)
    )
  );
  const catalog = getTeamSpeciesCatalogForGame(activeGameId);
  const catalogById = new Map(catalog.map((c) => [c.pokemonId, c]));

  const scored: { score: number; rec: SlotCandidateRecommendation }[] = [];

  for (const entry of catalog) {
    if (usedIds.has(entry.pokemonId)) continue;
    if (OBSCURE_OR_SKIP_IDS.has(entry.pokemonId)) continue;

    const famId = pokemonToFamily.get(entry.pokemonId);
    if (famId && usedFamilies.has(famId)) continue;

    // Prefer fully evolved species so the UI suggests end-game viable forms
    if (nonFinalIds.has(entry.pokemonId)) continue;

    const fam = famId ? familyById.get(famId) : undefined;
    const lineage = resolveEvolutionLineage(fam, entry.pokemonId);
    const catchableNode =
      lineage.find((n) => routeEncounterIds.has(n.pokemonId)) ??
      lineage.find((n) => !BABY_ONLY_IDS.has(n.pokemonId)) ??
      lineage[0];

    let ownedStageNode: PokedexNode | undefined;
    for (let idx = lineage.length - 1; idx >= 0; idx -= 1) {
      const candidateNode = lineage[idx];
      if (registeredSet.has(candidateNode.pokemonId)) {
        ownedStageNode = candidateNode;
        break;
      }
    }

    const isCaught = Boolean(ownedStageNode) || caughtSet.has(entry.pokemonId);

    // Skip other unobtainable starters unless already caught or playing Yellow (gift starters)
    if (
      OTHER_STARTER_IDS.has(entry.pokemonId) &&
      !isCaught &&
      !(isYellowGame(activeGameId) && entry.pokemonId <= 9)
    ) {
      continue;
    }

    // Check exclusivity across the target and its catchable base form
    if (
      isOppositeVersionExclusive(fam, entry.pokemonId, activeGameId) ||
      (catchableNode &&
        isOppositeVersionExclusive(fam, catchableNode.pokemonId, activeGameId))
    ) {
      continue;
    }

    // Score offensive gym coverage gained against currently uncovered targets
    const coversLeadersSet = new Set<string>();
    let coversEnemiesCount = 0;
    let score = 0;

    for (let gIdx = 0; gIdx < activeGyms.length; gIdx += 1) {
      const g = activeGyms[gIdx];
      const gymWeight = gIdx === 0 ? 1.4 : gIdx === 1 ? 1.2 : 1.0;
      let coversThisLeader = false;
      for (const enemy of g.analysis.enemyMatchups) {
        if (enemy.coveringMembers.length > 0) continue;
        const bestMult = Math.max(
          ...entry.types.map((t) =>
            getTypeEffectiveness(t, enemy.types, matchupOptions)
          )
        );
        if (bestMult >= 2) {
          coversEnemiesCount += 1;
          score += (bestMult >= 4 ? 3.5 : 2.2) * gymWeight;
          coversThisLeader = true;
        }
      }
      if (coversThisLeader) {
        coversLeadersSet.add(g.leader);
      }
    }

    // Score resistances to the team's shared weaknesses
    const resistsWeaknessTypes: PokemonType[] = [];
    for (const weakAtk of sharedWeaknesses) {
      const mult = getTypeEffectiveness(weakAtk, entry.types, matchupOptions);
      if (mult < 1) {
        resistsWeaknessTypes.push(weakAtk);
        score += mult === 0 ? 3.2 : 2.0;
      }
    }

    // Penalize stacking too many members of the exact same type
    const newTypesCount = entry.types.filter((t) => !existingTypes.has(t)).length;
    if (newTypesCount === 0 && teamSpecies.length > 0) {
      score -= 3;
    } else {
      score += newTypesCount * 1.1;
    }

    const chosenNode = ownedStageNode ?? catchableNode;
    const displaySpecies = chosenNode
      ? catalogById.get(chosenNode.pokemonId) ?? {
          pokemonId: chosenNode.pokemonId,
          name: chosenNode.name,
          types: chosenNode.types,
        }
      : entry;

    const isEvolved = Boolean(
      ownedStageNode &&
        catchableNode &&
        ownedStageNode.pokemonId !== catchableNode.pokemonId
    );
    const finalFormName =
      displaySpecies.pokemonId !== entry.pokemonId ? entry.name : undefined;

    // Bonus if already caught/evolved in player's save so their real roster options surface naturally
    if (isCaught) {
      score += 4.5;
    }

    // Prefer main-story catchable families over post-game Sevii-only species in FireRed/LeafGreen
    if (fam?.primaryEra === 'sevii' && !isCaught) {
      score -= 5;
    }
    if (catchableNode && routeEncounterIds.has(catchableNode.pokemonId)) {
      score += 1.2;
    }

    // Small bonus if covers a missing HM utility
    const hmTags = getHmTagsForSpecies(entry, activeGameId);
    const usefulHms = hmTags.filter((tag) => missingHms.has(tag));
    score += usefulHms.length * 0.8;

    // Slight tie-breaker for reliable campaign staples
    if (STAPLE_BONUS_IDS.has(entry.pokemonId)) {
      score += 1.6;
    }

    // If team is completely empty, prioritize strong coverage against early gyms
    if (teamSpecies.length === 0 && activeGyms[0]) {
      const earlyTypes = parseSpecialtyTypes(activeGyms[0].specialty);
      if (
        earlyTypes.some((def) =>
          entry.types.some(
            (atk) => getTypeEffectiveness(atk, [def], matchupOptions) >= 2
          )
        )
      ) {
        score += 3;
      }
    }

    const coversLeaders = Array.from(coversLeadersSet);
    const reasonParts: string[] = [];
    if (coversLeaders.length > 0) {
      const preview = coversLeaders.slice(0, 2).join(', ');
      reasonParts.push(
        coversLeaders.length > 2
          ? `Cobre ${preview} +${coversLeaders.length - 2}`
          : `Cobre ${preview}`
      );
    }
    if (resistsWeaknessTypes.length > 0) {
      const label = resistsWeaknessTypes
        .slice(0, 2)
        .map((t) => TYPE_LABEL_PT[t])
        .join(', ');
      reasonParts.push(`resiste a ${label}`);
    }
    if (reasonParts.length === 0 && usefulHms.length > 0) {
      reasonParts.push(`ajuda com ${usefulHms[0]}`);
    }
    if (reasonParts.length === 0 && newTypesCount > 0) {
      reasonParts.push('amplia diversidade de tipos');
    }

    scored.push({
      score,
      rec: {
        pokemonId: displaySpecies.pokemonId,
        name: displaySpecies.name,
        types: displaySpecies.types,
        finalFormName,
        isCaught,
        isEvolved,
        coversLeaders,
        coversCount: coversEnemiesCount,
        resistsWeaknessTypes,
        hmUtilities: usefulHms,
        reason: reasonParts.join(' · ') || 'Boa opção para fechar o time',
      },
    });
  }

  scored.sort((a, b) => b.score - a.score || a.rec.pokemonId - b.rec.pokemonId);

  // Ensure the top 3 recommendations have varied primary types
  const candidates: SlotCandidateRecommendation[] = [];
  const pickedPrimaryTypes = new Set<PokemonType>();
  for (const item of scored) {
    if (candidates.length >= 3) break;
    const primary = item.rec.types[0];
    if (candidates.length < 2 && pickedPrimaryTypes.has(primary)) continue;
    pickedPrimaryTypes.add(primary);
    candidates.push(item.rec);
  }
  if (candidates.length < 3) {
    for (const item of scored) {
      if (candidates.length >= 3) break;
      if (!candidates.some((c) => c.pokemonId === item.rec.pokemonId)) {
        candidates.push(item.rec);
      }
    }
  }

  return {
    missingOffensiveTypes,
    sharedWeaknesses,
    uncoveredGyms,
    recommendedTypes,
    candidates,
    remainingSlots,
    totalRemainingGyms: activeGyms.length,
  };
}
