import { GymStrategy, WalkthroughChapter } from '@/lib/types';

export type PokemonType =
  | 'Normal'
  | 'Fire'
  | 'Water'
  | 'Grass'
  | 'Electric'
  | 'Ice'
  | 'Fighting'
  | 'Poison'
  | 'Ground'
  | 'Flying'
  | 'Psychic'
  | 'Bug'
  | 'Rock'
  | 'Ghost'
  | 'Dragon'
  | 'Dark'
  | 'Steel'
  | 'Fairy';

export interface TeamSpeciesEntry {
  pokemonId: number;
  name: string;
  types: PokemonType[];
}

export const GEN1_POKEMON_TYPES: PokemonType[] = [
  'Normal',
  'Fire',
  'Water',
  'Grass',
  'Electric',
  'Ice',
  'Fighting',
  'Poison',
  'Ground',
  'Flying',
  'Psychic',
  'Bug',
  'Rock',
  'Ghost',
  'Dragon',
];

export const ALL_POKEMON_TYPES: PokemonType[] = [
  ...GEN1_POKEMON_TYPES,
  'Dark',
  'Steel',
];

export const GEN6_POKEMON_TYPES: PokemonType[] = [
  ...ALL_POKEMON_TYPES,
  'Fairy',
];

export const TYPE_LABEL_PT: Record<PokemonType, string> = {
  Normal: 'Normal',
  Fire: 'Fogo',
  Water: 'Água',
  Grass: 'Planta',
  Electric: 'Elétrico',
  Ice: 'Gelo',
  Fighting: 'Lutador',
  Poison: 'Venenoso',
  Ground: 'Terra',
  Flying: 'Voador',
  Psychic: 'Psíquico',
  Bug: 'Inseto',
  Rock: 'Pedra',
  Ghost: 'Fantasma',
  Dragon: 'Dragão',
  Dark: 'Noturno',
  Steel: 'Metal',
  Fairy: 'Fada',
};

const sortTypesPt = (list: PokemonType[]): PokemonType[] =>
  [...list].sort((a, b) =>
    TYPE_LABEL_PT[a].localeCompare(TYPE_LABEL_PT[b], 'pt-BR')
  );

const SORTED_GEN1_TYPES = sortTypesPt(GEN1_POKEMON_TYPES);
const SORTED_DEFAULT_TYPES = sortTypesPt(ALL_POKEMON_TYPES);
const SORTED_GEN6_TYPES = sortTypesPt(GEN6_POKEMON_TYPES);

export function getAvailableTypes(options?: TypeMatchupOptions): PokemonType[] {
  if (options?.isGen1) return SORTED_GEN1_TYPES;
  if (options?.isGen6) return SORTED_GEN6_TYPES;
  return SORTED_DEFAULT_TYPES;
}

export const TYPE_BADGE_CLASSES: Record<PokemonType, string> = {
  Normal: 'bg-stone-100 text-stone-700 border-stone-200',
  Fire: 'bg-orange-50 text-orange-800 border-orange-200',
  Water: 'bg-sky-50 text-sky-800 border-sky-200',
  Grass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Electric: 'bg-amber-50 text-amber-800 border-amber-200',
  Ice: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  Fighting: 'bg-red-50 text-red-800 border-red-200',
  Poison: 'bg-purple-50 text-purple-800 border-purple-200',
  Ground: 'bg-yellow-50 text-yellow-800 border-yellow-300',
  Flying: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Psychic: 'bg-pink-50 text-pink-800 border-pink-200',
  Bug: 'bg-lime-50 text-lime-800 border-lime-200',
  Rock: 'bg-amber-50 text-stone-700 border-stone-300',
  Ghost: 'bg-violet-50 text-violet-800 border-violet-200',
  Dragon: 'bg-indigo-100 text-indigo-900 border-indigo-200',
  Dark: 'bg-slate-100 text-slate-800 border-slate-300',
  Steel: 'bg-slate-100 text-slate-700 border-slate-300',
  Fairy: 'bg-pink-50 text-pink-800 border-pink-200',
};

// Gen 3 / Gen 4 exact effectiveness chart (Steel resists Ghost & Dark; no Fairy)
const TYPE_CHART: Record<PokemonType, Partial<Record<PokemonType, number>>> = {
  Normal: { Rock: 0.5, Ghost: 0, Steel: 0.5 },
  Fire: {
    Fire: 0.5,
    Water: 0.5,
    Grass: 2,
    Ice: 2,
    Bug: 2,
    Rock: 0.5,
    Dragon: 0.5,
    Steel: 2,
  },
  Water: {
    Fire: 2,
    Water: 0.5,
    Grass: 0.5,
    Ground: 2,
    Rock: 2,
    Dragon: 0.5,
  },
  Grass: {
    Fire: 0.5,
    Water: 2,
    Grass: 0.5,
    Poison: 0.5,
    Ground: 2,
    Flying: 0.5,
    Bug: 0.5,
    Rock: 2,
    Dragon: 0.5,
    Steel: 0.5,
  },
  Electric: {
    Water: 2,
    Grass: 0.5,
    Electric: 0.5,
    Ground: 0,
    Flying: 2,
    Dragon: 0.5,
  },
  Ice: {
    Fire: 0.5,
    Water: 0.5,
    Grass: 2,
    Ice: 0.5,
    Ground: 2,
    Flying: 2,
    Dragon: 2,
    Steel: 0.5,
  },
  Fighting: {
    Normal: 2,
    Ice: 2,
    Poison: 0.5,
    Flying: 0.5,
    Psychic: 0.5,
    Bug: 0.5,
    Rock: 2,
    Ghost: 0,
    Dark: 2,
    Steel: 2,
  },
  Poison: {
    Grass: 2,
    Poison: 0.5,
    Ground: 0.5,
    Rock: 0.5,
    Ghost: 0.5,
    Steel: 0,
  },
  Ground: {
    Fire: 2,
    Grass: 0.5,
    Electric: 2,
    Poison: 2,
    Flying: 0,
    Bug: 0.5,
    Rock: 2,
    Steel: 2,
  },
  Flying: {
    Grass: 2,
    Electric: 0.5,
    Fighting: 2,
    Bug: 2,
    Rock: 0.5,
    Steel: 0.5,
  },
  Psychic: {
    Fighting: 2,
    Poison: 2,
    Psychic: 0.5,
    Dark: 0,
    Steel: 0.5,
  },
  Bug: {
    Fire: 0.5,
    Grass: 2,
    Fighting: 0.5,
    Poison: 0.5,
    Flying: 0.5,
    Psychic: 2,
    Ghost: 0.5,
    Dark: 2,
    Steel: 0.5,
  },
  Rock: {
    Fire: 2,
    Ice: 2,
    Fighting: 0.5,
    Ground: 0.5,
    Flying: 2,
    Bug: 2,
    Steel: 0.5,
  },
  Ghost: {
    Normal: 0,
    Psychic: 2,
    Ghost: 2,
    Dark: 0.5,
    Steel: 0.5,
  },
  Dragon: {
    Dragon: 2,
    Steel: 0.5,
  },
  Dark: {
    Fighting: 0.5,
    Psychic: 2,
    Ghost: 2,
    Dark: 0.5,
    Steel: 0.5,
  },
  Steel: {
    Fire: 0.5,
    Water: 0.5,
    Electric: 0.5,
    Ice: 2,
    Rock: 2,
    Steel: 0.5,
    Fairy: 2,
  },
  Fairy: {
    Fire: 0.5,
    Fighting: 2,
    Poison: 0.5,
    Dragon: 2,
    Dark: 2,
    Steel: 0.5,
  },
};

export function normalizePokemonType(raw: string): PokemonType | null {
  const clean = raw.trim().toLowerCase();
  const map: Record<string, PokemonType> = {
    normal: 'Normal',
    fire: 'Fire',
    fogo: 'Fire',
    water: 'Water',
    agua: 'Water',
    água: 'Water',
    grass: 'Grass',
    planta: 'Grass',
    electric: 'Electric',
    elétrico: 'Electric',
    eletrico: 'Electric',
    ice: 'Ice',
    gelo: 'Ice',
    fighting: 'Fighting',
    lutador: 'Fighting',
    poison: 'Poison',
    veneno: 'Poison',
    venenoso: 'Poison',
    ground: 'Ground',
    terra: 'Ground',
    flying: 'Flying',
    voador: 'Flying',
    psychic: 'Psychic',
    psíquico: 'Psychic',
    psiquico: 'Psychic',
    bug: 'Bug',
    inseto: 'Bug',
    rock: 'Rock',
    pedra: 'Rock',
    ghost: 'Ghost',
    fantasma: 'Ghost',
    dragon: 'Dragon',
    dragão: 'Dragon',
    dragao: 'Dragon',
    dark: 'Dark',
    noturno: 'Dark',
    sombrio: 'Dark',
    steel: 'Steel',
    metal: 'Steel',
    aço: 'Steel',
    fairy: 'Fairy',
    fada: 'Fairy',
  };
  return map[clean] ?? null;
}

export function normalizeTypeList(rawList: string[]): PokemonType[] {
  const seen = new Set<PokemonType>();
  for (const raw of rawList) {
    const parsed = normalizePokemonType(raw);
    if (parsed) seen.add(parsed);
  }
  return Array.from(seen);
}

export function parseSpecialtyTypes(specialty: string): PokemonType[] {
  const tokens = specialty.split(/[/,&+]/g);
  const result: PokemonType[] = [];
  for (const token of tokens) {
    const words = token.trim().split(/\s+/g);
    for (const w of words) {
      const parsed = normalizePokemonType(w);
      if (parsed && !result.includes(parsed)) {
        result.push(parsed);
      }
    }
  }
  return result;
}

export interface TypeMatchupOptions {
  isGen1?: boolean;
  isGen6?: boolean;
}

const GEN1_TYPE_OVERRIDES: Partial<
  Record<PokemonType, Partial<Record<PokemonType, number>>>
> = {
  Ghost: { Psychic: 0 },
  Poison: { Bug: 2 },
  Bug: { Poison: 2 },
  Ice: { Fire: 1 },
};

// Gen 6+ changes: Fairy interactions added; Steel no longer resists Ghost or Dark
const GEN6_TYPE_OVERRIDES: Partial<
  Record<PokemonType, Partial<Record<PokemonType, number>>>
> = {
  Fighting: { Fairy: 0.5 },
  Poison: { Fairy: 2 },
  Bug: { Fairy: 0.5 },
  Ghost: { Steel: 1 },
  Dragon: { Fairy: 0 },
  Dark: { Steel: 1, Fairy: 0.5 },
};

export function getTypeEffectiveness(
  attackType: PokemonType,
  defenderTypes: PokemonType[],
  options?: TypeMatchupOptions
): number {
  const uniqueDefs = Array.from(new Set(defenderTypes));
  let mult = 1;
  const chartRow = TYPE_CHART[attackType] ?? {};
  const overrideRow = options?.isGen1
    ? GEN1_TYPE_OVERRIDES[attackType]
    : options?.isGen6
      ? GEN6_TYPE_OVERRIDES[attackType]
      : undefined;
  for (const def of uniqueDefs) {
    const genMod = overrideRow?.[def];
    const mod = typeof genMod === 'number' ? genMod : chartRow[def];
    if (typeof mod === 'number') {
      mult *= mod;
    }
  }
  return mult;
}

export function formatMultiplier(mult: number): string {
  if (mult === 0) return '0×';
  if (mult === 0.25) return '¼×';
  if (mult === 0.5) return '½×';
  if (mult === 2) return '2×';
  if (mult === 4) return '4×';
  return `${mult}×`;
}

export interface DefensiveMatchupBreakdown {
  quadWeak: PokemonType[];
  weak: PokemonType[];
  neutral: PokemonType[];
  resist: PokemonType[];
  quadResist: PokemonType[];
  immune: PokemonType[];
  multipliers: Record<PokemonType, number>;
}

export function analyzeDefensiveMatchups(
  defenderTypes: PokemonType[],
  options?: TypeMatchupOptions
): DefensiveMatchupBreakdown {
  const cleanDefs = Array.from(new Set(defenderTypes)).slice(0, 2);
  const multipliers = {} as Record<PokemonType, number>;
  const quadWeak: PokemonType[] = [];
  const weak: PokemonType[] = [];
  const neutral: PokemonType[] = [];
  const resist: PokemonType[] = [];
  const quadResist: PokemonType[] = [];
  const immune: PokemonType[] = [];

  for (const atk of getAvailableTypes(options)) {
    if (cleanDefs.length === 0) {
      multipliers[atk] = 1;
      continue;
    }
    const mult = getTypeEffectiveness(atk, cleanDefs, options);
    multipliers[atk] = mult;
    if (mult === 0) {
      immune.push(atk);
    } else if (mult === 0.25) {
      quadResist.push(atk);
    } else if (mult === 0.5) {
      resist.push(atk);
    } else if (mult === 4) {
      quadWeak.push(atk);
    } else if (mult === 2) {
      weak.push(atk);
    } else {
      neutral.push(atk);
    }
  }

  return {
    quadWeak,
    weak,
    neutral,
    resist,
    quadResist,
    immune,
    multipliers,
  };
}

export interface OffensiveCoverageBreakdown {
  superEffective: PokemonType[];
  neutral: PokemonType[];
  notVeryEffective: PokemonType[];
  immune: PokemonType[];
  multipliers: Record<PokemonType, number>;
}

export function analyzeOffensiveCoverage(
  attackTypes: PokemonType[],
  options?: TypeMatchupOptions
): OffensiveCoverageBreakdown {
  const cleanAtks = Array.from(new Set(attackTypes)).slice(0, 2);
  const multipliers = {} as Record<PokemonType, number>;
  const superEffective: PokemonType[] = [];
  const neutral: PokemonType[] = [];
  const notVeryEffective: PokemonType[] = [];
  const immune: PokemonType[] = [];

  for (const def of getAvailableTypes(options)) {
    if (cleanAtks.length === 0) {
      multipliers[def] = 1;
      continue;
    }
    let best = 0;
    for (const atk of cleanAtks) {
      const m = getTypeEffectiveness(atk, [def], options);
      if (m > best) best = m;
    }
    multipliers[def] = best;
    if (best >= 2) {
      superEffective.push(def);
    } else if (best === 1) {
      neutral.push(def);
    } else if (best > 0) {
      notVeryEffective.push(def);
    } else {
      immune.push(def);
    }
  }

  return {
    superEffective,
    neutral,
    notVeryEffective,
    immune,
    multipliers,
  };
}

export interface BossOffensiveTargetMatch {
  chapterId: string;
  chapterNumber: string;
  leader: string;
  badgeName: string;
  recommendedLevel: number;
  hitEnemies: {
    pokemonId: number;
    name: string;
    level: number;
    types: PokemonType[];
    bestMultiplier: number;
    bestAttackType: PokemonType;
  }[];
  totalEnemies: number;
}

export function analyzeOffensiveAgainstBosses(
  attackTypes: PokemonType[],
  gymChapters: WalkthroughChapter[],
  options?: TypeMatchupOptions
): BossOffensiveTargetMatch[] {
  const cleanAtks = Array.from(new Set(attackTypes)).slice(0, 2);
  if (cleanAtks.length === 0) return [];

  const matches: BossOffensiveTargetMatch[] = [];

  for (const ch of gymChapters) {
    const gym = ch.gymStrategy;
    if (!gym) continue;

    const enemies =
      gym.teamPokemon && gym.teamPokemon.length > 0
        ? gym.teamPokemon.map((p) => ({
            pokemonId: p.pokemonId,
            name: p.name,
            level: p.level,
            types: normalizeTypeList(p.types),
          }))
        : [
            {
              pokemonId: 0,
              name: gym.acePokemon,
              level: gym.recommendedLevel,
              types: parseSpecialtyTypes(gym.specialty),
            },
          ];

    const hitEnemies: BossOffensiveTargetMatch['hitEnemies'] = [];

    for (const enemy of enemies) {
      if (enemy.types.length === 0) continue;
      let bestMultiplier = 0;
      let bestAttackType: PokemonType = cleanAtks[0];

      for (const atk of cleanAtks) {
        const mult = getTypeEffectiveness(atk, enemy.types, options);
        if (mult > bestMultiplier) {
          bestMultiplier = mult;
          bestAttackType = atk;
        }
      }

      if (bestMultiplier >= 2) {
        hitEnemies.push({
          pokemonId: enemy.pokemonId,
          name: enemy.name,
          level: enemy.level,
          types: enemy.types,
          bestMultiplier,
          bestAttackType,
        });
      }
    }

    if (hitEnemies.length > 0) {
      matches.push({
        chapterId: ch.id,
        chapterNumber: ch.number,
        leader: gym.leader,
        badgeName: gym.badgeName,
        recommendedLevel: gym.recommendedLevel,
        hitEnemies,
        totalEnemies: enemies.length,
      });
    }
  }

  return matches;
}

export interface EnemyMatchupResult {
  pokemonId: number;
  name: string;
  level: number;
  types: PokemonType[];
  bestMultiplier: number;
  coveringMembers: {
    pokemonId: number;
    name: string;
    attackType: PokemonType;
    multiplier: number;
  }[];
}

export interface DefensiveThreatSummary {
  attackType: PokemonType;
  weakMembers: { pokemonId: number; name: string; multiplier: number }[];
  resistantMembers: { pokemonId: number; name: string; multiplier: number }[];
  maxMultiplier: number;
}

export interface GymMatchupAnalysis {
  readinessStatus: 'empty' | 'strong' | 'balanced' | 'risky';
  coveredEnemyCount: number;
  totalEnemyCount: number;
  enemyMatchups: EnemyMatchupResult[];
  defensiveThreats: DefensiveThreatSummary[];
  criticalWeaknessCount: number;
}

export function analyzeTeamAgainstGym(
  teamSpecies: TeamSpeciesEntry[],
  gym: GymStrategy,
  options?: TypeMatchupOptions
): GymMatchupAnalysis {
  const enemyTargets: {
    pokemonId: number;
    name: string;
    level: number;
    types: PokemonType[];
  }[] =
    gym.teamPokemon && gym.teamPokemon.length > 0
      ? gym.teamPokemon.map((p) => ({
          pokemonId: p.pokemonId,
          name: p.name,
          level: p.level,
          types: normalizeTypeList(p.types),
        }))
      : [
          {
            pokemonId: 0,
            name: gym.acePokemon,
            level: gym.recommendedLevel,
            types: parseSpecialtyTypes(gym.specialty),
          },
        ];

  if (teamSpecies.length === 0) {
    return {
      readinessStatus: 'empty',
      coveredEnemyCount: 0,
      totalEnemyCount: enemyTargets.length,
      enemyMatchups: enemyTargets.map((enemy) => ({
        ...enemy,
        bestMultiplier: 1,
        coveringMembers: [],
      })),
      defensiveThreats: [],
      criticalWeaknessCount: 0,
    };
  }

  const enemyMatchups: EnemyMatchupResult[] = enemyTargets.map((enemy) => {
    const coveringMembers: EnemyMatchupResult['coveringMembers'] = [];
    let bestMultiplier = 1;

    for (const member of teamSpecies) {
      let memberBestType: PokemonType | null = null;
      let memberBestMult = 1;

      for (const atkType of member.types) {
        const mult = getTypeEffectiveness(atkType, enemy.types, options);
        if (mult > memberBestMult) {
          memberBestMult = mult;
          memberBestType = atkType;
        }
      }

      if (memberBestType && memberBestMult >= 2) {
        coveringMembers.push({
          pokemonId: member.pokemonId,
          name: member.name,
          attackType: memberBestType,
          multiplier: memberBestMult,
        });
        if (memberBestMult > bestMultiplier) {
          bestMultiplier = memberBestMult;
        }
      }
    }

    coveringMembers.sort((a, b) => b.multiplier - a.multiplier);

    return {
      ...enemy,
      bestMultiplier,
      coveringMembers,
    };
  });

  const threatTypeSet = new Set<PokemonType>(parseSpecialtyTypes(gym.specialty));
  for (const enemy of enemyTargets) {
    for (const t of enemy.types) {
      threatTypeSet.add(t);
    }
  }

  const defensiveThreats: DefensiveThreatSummary[] = Array.from(threatTypeSet)
    .map((attackType) => {
      const weakMembers: DefensiveThreatSummary['weakMembers'] = [];
      const resistantMembers: DefensiveThreatSummary['resistantMembers'] = [];
      let maxMultiplier = 1;

      for (const member of teamSpecies) {
        const mult = getTypeEffectiveness(attackType, member.types, options);
        if (mult >= 2) {
          weakMembers.push({
            pokemonId: member.pokemonId,
            name: member.name,
            multiplier: mult,
          });
          if (mult > maxMultiplier) maxMultiplier = mult;
        } else if (mult < 1) {
          resistantMembers.push({
            pokemonId: member.pokemonId,
            name: member.name,
            multiplier: mult,
          });
        }
      }

      return {
        attackType,
        weakMembers,
        resistantMembers,
        maxMultiplier,
      };
    })
    .filter((item) => item.weakMembers.length > 0 || item.resistantMembers.length > 0)
    .sort((a, b) => b.weakMembers.length - a.weakMembers.length);

  const coveredEnemyCount = enemyMatchups.filter(
    (m) => m.coveringMembers.length > 0
  ).length;
  const criticalWeaknessCount = defensiveThreats.reduce(
    (sum, threat) =>
      sum +
      (threat.weakMembers.length >= Math.max(2, Math.ceil(teamSpecies.length / 2)) &&
      threat.resistantMembers.length === 0
        ? 1
        : 0),
    0
  );

  let readinessStatus: GymMatchupAnalysis['readinessStatus'] = 'balanced';
  if (
    coveredEnemyCount === enemyTargets.length &&
    criticalWeaknessCount === 0
  ) {
    readinessStatus = 'strong';
  } else if (coveredEnemyCount === 0 || criticalWeaknessCount >= 2) {
    readinessStatus = 'risky';
  }

  return {
    readinessStatus,
    coveredEnemyCount,
    totalEnemyCount: enemyTargets.length,
    enemyMatchups,
    defensiveThreats,
    criticalWeaknessCount,
  };
}
