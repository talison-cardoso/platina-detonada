'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Lightbulb,
  Map as MapIcon,
  Search,
  Sparkles,
} from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import KantoMapPanel from '@/components/KantoMapPanel';
import RegionMapPanel from '@/components/RegionMapPanel';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import {
  KANTO_CHAPTER_SEQUENCES,
  findKantoNodeByQuery,
  getPathToNode,
  isKantoMapGame,
} from '@/data/kanto-map';
import {
  findRegionMapNodeByQuery,
  getRegionMapForGame,
  getRegionPathToNode,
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
import { getRouteAreasForGame } from '@/data/game-registry';
import {
  getNodeExclusivityNote,
  getPokedexFamiliesForGame,
  PokedexFamily,
} from '@/data/pokedex-data';
import { FRLG_VERSION_DIFFERENCES } from '@/data/gen1-frlg/version-differences';
import {
  RBY_VERSION_DIFFERENCES,
  RbyVersionDifferenceItem,
} from '@/data/gen1-rby/version-differences';
import { GS_VERSION_DIFFERENCES } from '@/data/gen2-gs/version-differences';
import { CRYSTAL_GS_DIFFERENCES } from '@/data/gen2-crystal/version-differences';
import { HGSS_VERSION_DIFFERENCES } from '@/data/gen2-hgss/version-differences';
import { EMERALD_RS_DIFFERENCES } from '@/data/gen3-emerald/version-differences';
import { RS_VERSION_DIFFERENCES } from '@/data/gen3-rs/version-differences';
import { DP_VERSION_DIFFERENCES } from '@/data/gen4-dp/version-differences';
import { PLATINUM_DP_DIFFERENCES } from '@/data/gen4-platinum/version-differences';
import { BW_VERSION_DIFFERENCES } from '@/data/gen5-bw/version-differences';
import { B2W2_VERSION_DIFFERENCES } from '@/data/gen5-b2w2/version-differences';
import {
  analyzeDefensiveMatchups,
  getAvailableTypes,
  normalizeTypeList,
  PokemonType,
  TYPE_LABEL_PT,
} from '@/lib/pokemon-types';
import PokemonTypeBadge from '@/components/PokemonTypeBadge';
import { adaptEncounterForGame } from '@/lib/version-adapter';
import { SpriteStyle } from '@/lib/types';

interface RoutesPokedexViewProps {
  activeGameId: string;
  tabParam?: string | null;
  caughtPokemonIds: number[];
  evolvedPokemonIds: number[];
  onToggleCaught: (pokemonId: number) => void;
  onToggleEvolved: (pokemonId: number) => void;
  onTogglePokedexFamily: (baseIds: number[], evolvedIds: number[]) => void;
  onNavigateToChapter?: (chapterId: string) => void;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode?: boolean;
  expertMode?: boolean;
}

type StatusFilter = 'todos' | 'faltam' | 'capturados' | 'raros';
type PokedexStatusFilter = 'todos' | 'faltam' | 'para_evoluir' | 'completos';
type PokedexEraFilter =
  | 'todas'
  | 'kanto'
  | 'sevii'
  | 'johto'
  | 'hoenn'
  | 'sinnoh'
  | 'unova'
  | 'kalos-central'
  | 'kalos-coastal'
  | 'kalos-mountain'
  | 'alola-melemele'
  | 'alola-akala'
  | 'alola-ulaula'
  | 'alola-poni'
  | 'galar'
  | 'nacional'
  | 'hisui'
  | 'paldea'
  | 'lumiose';
type ViewTab = 'rotas' | 'pokedex' | 'diferencas';

function parseViewTabParam(raw?: string | null): ViewTab | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'rotas' || normalized === 'capturas' || normalized === 'routes') {
    return 'rotas';
  }
  if (normalized === 'pokedex' || normalized === 'dex') {
    return 'pokedex';
  }
  if (
    normalized === 'comparativo' ||
    normalized === 'comparacoes' ||
    normalized === 'comparacao' ||
    normalized === 'diferencas' ||
    normalized === 'versoes'
  ) {
    return 'diferencas';
  }
  return null;
}

function viewTabToParam(tab: ViewTab): string {
  if (tab === 'pokedex') return 'pokedex';
  if (tab === 'diferencas') return 'comparativo';
  return 'rotas';
}

function getRegionBadgeClasses(regionGroup: string): string {
  const lower = regionGroup.toLowerCase();
  if (lower.includes('oeste') || lower.includes('inicial')) {
    return 'border-red-200/70 bg-red-50 text-red-700';
  }
  if (lower.includes('sevii') || lower.includes('pós') || lower.includes('pos')) {
    return 'border-amber-200/70 bg-amber-50 text-amber-800';
  }
  return 'border-slate-200/80 bg-slate-100 text-slate-700';
}

interface NormalizedDiffItem {
  id: string;
  category: string;
  left: { pokemonId?: number; label: string; detail: string };
  right: { pokemonId?: number; label: string; detail: string };
}

export default function RoutesPokedexView({
  activeGameId,
  tabParam = null,
  caughtPokemonIds,
  evolvedPokemonIds,
  onToggleCaught,
  onToggleEvolved,
  onTogglePokedexFamily,
  onNavigateToChapter,
  showPokemonSprites,
  spriteStyle,
  compactMode = false,
  expertMode = false,
}: RoutesPokedexViewProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const viewTab: ViewTab = parseViewTabParam(tabParam) ?? 'rotas';
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<string>('Todas');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todos');
  const [diffCategoryFilter, setDiffCategoryFilter] = useState<string>('Todas');
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [mapFocusNonce, setMapFocusNonce] = useState(0);

  const isKantoMapAvailable = isKantoMapGame(activeGameId);
  const regionMap = isKantoMapAvailable ? null : getRegionMapForGame(activeGameId);
  const isMapAvailable = isKantoMapAvailable || regionMap !== null;
  const activeRegionName = regionMap ? regionMap.shortName : 'Kanto';
  const activeSampleQueries: [string, string, string] = regionMap
    ? regionMap.sampleQueries
    : ['Rota 3', 'Mt. Moon', 'Cerulean'];

  const matchedMapNode = useMemo(() => {
    if (!isMapAvailable || viewTab !== 'rotas') return null;
    if (isKantoMapAvailable) {
      return findKantoNodeByQuery(searchQuery, activeGameId);
    }
    if (regionMap) {
      return findRegionMapNodeByQuery(regionMap, searchQuery, activeGameId);
    }
    return null;
  }, [isMapAvailable, isKantoMapAvailable, regionMap, viewTab, searchQuery, activeGameId]);

  const activeMapPath = useMemo(() => {
    if (isKantoMapAvailable) {
      if (!matchedMapNode) {
        return {
          nodeId: KANTO_CHAPTER_SEQUENCES['03'].focusNodeId,
          trail: KANTO_CHAPTER_SEQUENCES['03'].trail,
          trailLabel: KANTO_CHAPTER_SEQUENCES['03'].trailLabel,
        };
      }
      const found = getPathToNode(matchedMapNode.id, activeGameId);
      return {
        nodeId: matchedMapNode.id,
        trail: found.trail,
        trailLabel: found.trailLabel,
      };
    }

    if (regionMap) {
      if (!matchedMapNode) {
        const defaultSeq = regionMap.getChapterSequence(activeGameId, '', '01');
        return {
          nodeId: defaultSeq.focusNodeId,
          trail: defaultSeq.trail,
          trailLabel: defaultSeq.trailLabel,
        };
      }
      const found = getRegionPathToNode(regionMap, matchedMapNode.id, activeGameId);
      return {
        nodeId: matchedMapNode.id,
        trail: found.trail,
        trailLabel: found.trailLabel,
      };
    }

    return { nodeId: '', trail: [] as string[], trailLabel: '' };
  }, [isKantoMapAvailable, regionMap, matchedMapNode, activeGameId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (parseViewTabParam(tabParam)) return;
    const url = new URL(window.location.href);
    if (!url.searchParams.get('aba')) {
      url.searchParams.set('aba', 'rotas');
      window.history.replaceState(
        null,
        '',
        `${url.pathname}${url.search}${url.hash}`
      );
    }
  }, [tabParam]);

  const handleSelectTab = (nextTab: ViewTab) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('aba', viewTabToParam(nextTab));
    const nextHref = `${url.pathname}${url.search}${url.hash}`;
    const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextHref !== currentHref) {
      window.history.pushState(null, '', nextHref);
    }
  };

  const [dexSearch, setDexSearch] = useState('');
  const [dexEraFilter, setDexEraFilter] = useState<PokedexEraFilter>('todas');
  const [dexStatusFilter, setDexStatusFilter] =
    useState<PokedexStatusFilter>('todos');
  const [dexTypeFilter, setDexTypeFilter] = useState<PokemonType | 'todos'>(
    'todos'
  );
  const [expandedDexWeaknessIds, setExpandedDexWeaknessIds] = useState<
    number[]
  >([]);

  const toggleDexWeakness = (pokemonId: number) => {
    setExpandedDexWeaknessIds((prev) =>
      prev.includes(pokemonId)
        ? prev.filter((id) => id !== pokemonId)
        : [...prev, pokemonId]
    );
  };

  const { isOpen, toggle, setAll } = useCollapsibleSections(
    !compactMode,
    `pokeplatina:ui-collapse:routes:${activeGameId}`
  );

  const isGs = isGoldSilverGame(activeGameId);
  const isCrystal = isCrystalGame(activeGameId);
  const isHgss = isHgssGame(activeGameId);
  const isEmerald = isEmeraldGame(activeGameId);
  const isRs = isRubySapphireGame(activeGameId);
  const isDp = isDiamondPearlGame(activeGameId);
  const isPlatinum = isPlatinumGame(activeGameId);
  const isBw = isBlackWhiteGame(activeGameId);
  const isBw2 = isBlackWhite2Game(activeGameId);
  const isXy = isXyGame(activeGameId);
  const isOras = isOrasGame(activeGameId);
  const isSm = isSunMoonGame(activeGameId);
  const isUsum = isUltraSunMoonGame(activeGameId);
  const isLetsGo = isLetsGoGame(activeGameId);
  const isSwsh = isSwordShieldGame(activeGameId);
  const isBdsp = isBdspGame(activeGameId);
  const isPla = isLegendsArceusGame(activeGameId);
  const isSv = isScarletVioletGame(activeGameId);
  const isZa = isLegendsZaGame(activeGameId);
  const isRby = isRbyGame(activeGameId);
  const isGen6 = isGen6PlusGame(activeGameId);
  const availableTypes = useMemo(
    () => getAvailableTypes({ isGen1: isRby, isGen6 }),
    [isRby, isGen6]
  );
  const effectiveDexTypeFilter: PokemonType | 'todos' =
    dexTypeFilter === 'todos' || availableTypes.includes(dexTypeFilter)
      ? dexTypeFilter
      : 'todos';
  const isSilver = activeGameId === 'silver';
  const isPearl = activeGameId === 'pearl';
  const isWhite = activeGameId === 'white';
  const isWhite2 = activeGameId === 'white2';
  const isSapphire = activeGameId === 'sapphire';
  const isLeafGreen = activeGameId === 'leafgreen';
  const isSoulSilver = activeGameId === 'soulsilver';

  const gameShortName =
    activeGameId === 'red'
      ? 'Red'
      : activeGameId === 'blue'
      ? 'Blue'
      : activeGameId === 'yellow'
      ? 'Yellow'
      : activeGameId === 'gold'
      ? 'Gold'
      : activeGameId === 'silver'
      ? 'Silver'
      : activeGameId === 'crystal'
      ? 'Crystal'
      : activeGameId === 'heartgold'
      ? 'HeartGold'
      : activeGameId === 'soulsilver'
      ? 'SoulSilver'
      : activeGameId === 'ruby'
      ? 'Ruby'
      : activeGameId === 'sapphire'
      ? 'Sapphire'
      : activeGameId === 'emerald'
      ? 'Emerald'
      : activeGameId === 'diamond'
      ? 'Diamond'
      : activeGameId === 'pearl'
      ? 'Pearl'
      : activeGameId === 'platinum'
      ? 'Platinum'
      : activeGameId === 'black'
      ? 'Black'
      : activeGameId === 'white'
      ? 'White'
      : activeGameId === 'black2'
      ? 'Black 2'
      : activeGameId === 'white2'
      ? 'White 2'
      : activeGameId === 'x'
      ? 'X'
      : activeGameId === 'y'
      ? 'Y'
      : activeGameId === 'omegaruby'
      ? 'Omega Ruby'
      : activeGameId === 'alphasapphire'
      ? 'Alpha Sapphire'
      : activeGameId === 'sun'
      ? 'Sun'
      : activeGameId === 'moon'
      ? 'Moon'
      : activeGameId === 'ultrasun'
      ? 'Ultra Sun'
      : activeGameId === 'ultramoon'
      ? 'Ultra Moon'
      : activeGameId === 'letsgopikachu'
      ? "Let's Go, Pikachu!"
      : activeGameId === 'letsgoeevee'
      ? "Let's Go, Eevee!"
      : activeGameId === 'sword'
      ? 'Sword'
      : activeGameId === 'shield'
      ? 'Shield'
      : activeGameId === 'brilliantdiamond'
      ? 'Brilliant Diamond'
      : activeGameId === 'shiningpearl'
      ? 'Shining Pearl'
      : activeGameId === 'legendsarceus'
      ? 'Legends: Arceus'
      : activeGameId === 'scarlet'
      ? 'Scarlet'
      : activeGameId === 'violet'
      ? 'Violet'
      : activeGameId === 'legendsza'
      ? 'Legends: Z-A'
      : activeGameId === 'leafgreen'
      ? 'LeafGreen'
      : 'FireRed';

  const routeAreas = useMemo(
    () => getRouteAreasForGame(activeGameId),
    [activeGameId]
  );

  const regions = useMemo(
    () => ['Todas', ...Array.from(new Set(routeAreas.map((a) => a.regionGroup)))],
    [routeAreas]
  );

  const effectiveRegionFilter = regions.includes(regionFilter)
    ? regionFilter
    : 'Todas';

  const filteredAreas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const caughtSet = new Set(caughtPokemonIds);

    return routeAreas
      .filter((area) => {
        if (
          effectiveRegionFilter !== 'Todas' &&
          area.regionGroup !== effectiveRegionFilter
        ) {
          return false;
        }
        return true;
      })
      .map((area) => {
        const adaptedEncounters = area.encounters.map((enc) =>
          adaptEncounterForGame(enc, activeGameId)
        );
        const matchingEncounters = adaptedEncounters.filter((enc) => {
          const isCaught = caughtSet.has(enc.pokemonId);
          if (statusFilter === 'faltam' && isCaught) return false;
          if (statusFilter === 'capturados' && !isCaught) return false;
          if (
            statusFilter === 'raros' &&
            enc.priority !== 'raro' &&
            enc.priority !== 'lendario'
          ) {
            return false;
          }

          if (!q) return true;
          const paddedId = String(enc.pokemonId).padStart(3, '0');
          const ptTypes = normalizeTypeList(enc.types).map((t) =>
            TYPE_LABEL_PT[t].toLowerCase()
          );

          return (
            enc.name.toLowerCase().includes(q) ||
            enc.location.toLowerCase().includes(q) ||
            enc.method.toLowerCase().includes(q) ||
            area.name.toLowerCase().includes(q) ||
            enc.types.some((t) => t.toLowerCase().includes(q)) ||
            ptTypes.some((t) => t.includes(q)) ||
            String(enc.pokemonId).includes(q) ||
            paddedId.includes(q)
          );
        });

        return {
          ...area,
          encounters: matchingEncounters,
        };
      })
      .filter((area) => area.encounters.length > 0);
  }, [
    routeAreas,
    activeGameId,
    searchQuery,
    effectiveRegionFilter,
    statusFilter,
    caughtPokemonIds,
  ]);

  const pokedexFamilies = useMemo(
    () => getPokedexFamiliesForGame(activeGameId),
    [activeGameId]
  );

  const eraOptions: { id: PokedexEraFilter; label: string }[] = isGs || isCrystal
    ? [
        { id: 'todas', label: 'Todas (251)' },
        { id: 'johto', label: 'Johto (Gen 2)' },
        { id: 'kanto', label: 'Kanto' },
      ]
    : isHgss
    ? [
        { id: 'todas', label: 'Todas' },
        { id: 'johto', label: 'Johto & Novos' },
        { id: 'kanto', label: 'Kanto' },
        { id: 'hoenn', label: 'Hoenn & Sinnoh' },
      ]
    : isEmerald || isRs
    ? [
        { id: 'todas', label: 'Todas' },
        { id: 'hoenn', label: 'Hoenn (Gen 3)' },
        { id: 'johto', label: isEmerald ? 'Johto & Safari' : 'Johto (Hoenn Dex)' },
        { id: 'kanto', label: 'Kanto (Hoenn Dex)' },
      ]
    : isDp
    ? [
        { id: 'todas', label: 'Todas (151)' },
        { id: 'sinnoh', label: 'Sinnoh (Gen 4)' },
        { id: 'hoenn', label: 'Hoenn (Sinnoh Dex)' },
        { id: 'johto', label: 'Johto (Sinnoh Dex)' },
        { id: 'kanto', label: 'Kanto (Sinnoh Dex)' },
      ]
    : isPlatinum
    ? [
        { id: 'todas', label: 'Todas (210)' },
        { id: 'sinnoh', label: 'Sinnoh (Gen 4)' },
        { id: 'hoenn', label: 'Hoenn (Sinnoh Dex)' },
        { id: 'johto', label: 'Johto (Sinnoh Dex)' },
        { id: 'kanto', label: 'Kanto (Sinnoh Dex)' },
      ]
    : isBw
    ? [
        { id: 'todas', label: 'Todas (156)' },
        { id: 'unova', label: 'Unova (Gen 5)' },
      ]
    : isBw2
    ? [
        { id: 'todas', label: 'Todas (301)' },
        { id: 'unova', label: 'Unova (Gen 5)' },
        { id: 'sinnoh', label: 'Sinnoh (Gen 4)' },
        { id: 'hoenn', label: 'Hoenn (Gen 3)' },
        { id: 'johto', label: 'Johto (Gen 2)' },
        { id: 'kanto', label: 'Kanto (Gen 1)' },
      ]
    : isXy
    ? [
        { id: 'todas', label: 'Todas (457)' },
        { id: 'kalos-central', label: 'Central (153)' },
        { id: 'kalos-coastal', label: 'Costeira (153)' },
        { id: 'kalos-mountain', label: 'Montanha (151)' },
      ]
    : isOras
    ? [
        { id: 'todas', label: 'Todas (211)' },
        { id: 'hoenn', label: 'Hoenn (211)' },
      ]
    : isSm
    ? [
        { id: 'todas', label: 'Todas (302)' },
        { id: 'alola-melemele', label: 'Melemele' },
        { id: 'alola-akala', label: 'Akala' },
        { id: 'alola-ulaula', label: 'Ula’ula' },
        { id: 'alola-poni', label: 'Poni' },
      ]
    : isUsum
    ? [
        { id: 'todas', label: 'Todas (403)' },
        { id: 'alola-melemele', label: 'Melemele' },
        { id: 'alola-akala', label: 'Akala' },
        { id: 'alola-ulaula', label: 'Ula’ula' },
        { id: 'alola-poni', label: 'Poni' },
      ]
    : isLetsGo
    ? [
        { id: 'todas', label: 'Todas (153)' },
        { id: 'kanto', label: 'Kanto (153)' },
      ]
    : isSwsh
    ? [
        { id: 'todas', label: 'Todas (400)' },
        { id: 'galar', label: 'Galar (400)' },
      ]
    : isBdsp
    ? [
        { id: 'todas', label: 'Nacional (493)' },
        { id: 'sinnoh', label: 'Sinnoh Dex (151)' },
        { id: 'nacional', label: 'Pós-Game / Ramanas' },
        { id: 'hoenn', label: 'Hoenn (Nacional)' },
        { id: 'johto', label: 'Johto (Nacional)' },
        { id: 'kanto', label: 'Kanto (Nacional)' },
      ]
    : isPla
    ? [
        { id: 'todas', label: 'Todas (242)' },
        { id: 'hisui', label: 'Hisui (242)' },
      ]
    : isSv
    ? [
        { id: 'todas', label: 'Todas (400)' },
        { id: 'paldea', label: 'Paldea (400)' },
      ]
    : isZa
    ? [
        { id: 'todas', label: 'Todas (232)' },
        { id: 'lumiose', label: 'Lumiose (232)' },
      ]
    : isRby
    ? [
        { id: 'todas', label: 'Todas' },
        { id: 'kanto', label: 'Kanto (151)' },
      ]
    : [
        { id: 'todas', label: 'Todas' },
        { id: 'kanto', label: 'Kanto' },
        { id: 'sevii', label: 'Sevii / Pós-Game' },
      ];

  const effectiveDexEraFilter = eraOptions.some((o) => o.id === dexEraFilter)
    ? dexEraFilter
    : 'todas';

  const pokedexStats = useMemo(() => {
    const caughtSet = new Set(caughtPokemonIds);
    const evolvedSet = new Set(evolvedPokemonIds);
    const nameById = new Map<number, string>();

    let totalNodes = 0;
    let registeredCount = 0;
    let evolvedMarkedCount = 0;
    let familiesReadyToEvolve = 0;

    for (const fam of pokedexFamilies) {
      let anyCaught = false;
      let missingEvolution = false;

      for (const node of fam.nodes) {
        totalNodes += 1;
        nameById.set(node.pokemonId, node.name);

        const isCaught = caughtSet.has(node.pokemonId);
        if (isCaught) {
          registeredCount += 1;
          anyCaught = true;
        } else if (node.evolvesFrom) {
          missingEvolution = true;
        }

        if (evolvedSet.has(node.pokemonId)) {
          evolvedMarkedCount += 1;
        }
      }

      if (anyCaught && missingEvolution) {
        familiesReadyToEvolve += 1;
      }
    }

    return {
      totalNodes,
      registeredCount,
      evolvedMarkedCount,
      familiesReadyToEvolve,
      nameById,
    };
  }, [pokedexFamilies, caughtPokemonIds, evolvedPokemonIds]);

  const filteredPokedexFamilies = useMemo(() => {
    const q = dexSearch.trim().toLowerCase();
    const caughtSet = new Set(caughtPokemonIds);

    return pokedexFamilies.filter((fam: PokedexFamily) => {
      if (effectiveDexEraFilter !== 'todas') {
        if (isHgss) {
          if (effectiveDexEraFilter === 'johto') {
            const hasJohto =
              fam.primaryEra === 'johto' ||
              fam.primaryEra === 'sevii' ||
              fam.nodes.some((n) => n.era === 'johto');
            if (!hasJohto) return false;
          } else if (fam.primaryEra !== effectiveDexEraFilter) {
            return false;
          }
        } else if (isGs || isCrystal || isEmerald || isRs || isDp || isPlatinum || isBw || isBw2 || isXy || isSm || isUsum || isBdsp) {
          const matchesEra =
            fam.primaryEra === effectiveDexEraFilter ||
            fam.nodes.some((n) => n.era === effectiveDexEraFilter);
          if (!matchesEra) return false;
        } else if (fam.primaryEra !== effectiveDexEraFilter) {
          return false;
        }
      }

      const caughtCount = fam.nodes.filter((n) =>
        caughtSet.has(n.pokemonId)
      ).length;
      const allCaught = caughtCount === fam.nodes.length;
      const hasPendingEvolution = fam.nodes.some(
        (n) => Boolean(n.evolvesFrom) && !caughtSet.has(n.pokemonId)
      );

      if (dexStatusFilter === 'faltam' && allCaught) return false;
      if (dexStatusFilter === 'completos' && !allCaught) return false;
      if (
        dexStatusFilter === 'para_evoluir' &&
        !(caughtCount > 0 && hasPendingEvolution)
      ) {
        return false;
      }

      if (
        effectiveDexTypeFilter !== 'todos' &&
        !fam.nodes.some((n) => n.types.includes(effectiveDexTypeFilter))
      ) {
        return false;
      }

      if (!q) return true;

      return (
        fam.title.toLowerCase().includes(q) ||
        fam.nodes.some((node) => {
          const paddedId = String(node.pokemonId).padStart(3, '0');
          const ptTypes = node.types.map((t) => TYPE_LABEL_PT[t].toLowerCase());
          const enTypes = node.types.map((t) => t.toLowerCase());
          return (
            node.name.toLowerCase().includes(q) ||
            String(node.pokemonId).includes(q) ||
            paddedId.includes(q) ||
            (node.evolutionMethod?.toLowerCase().includes(q) ?? false) ||
            ptTypes.some((t) => t.includes(q)) ||
            enTypes.some((t) => t.includes(q))
          );
        })
      );
    });
  }, [
    pokedexFamilies,
    effectiveDexEraFilter,
    dexStatusFilter,
    effectiveDexTypeFilter,
    dexSearch,
    caughtPokemonIds,
    isGs,
    isCrystal,
    isHgss,
    isEmerald,
    isRs,
    isDp,
    isPlatinum,
    isBw,
    isBw2,
    isXy,
    isSm,
    isUsum,
    isBdsp,
  ]);

  const dexProgressPct =
    pokedexStats.totalNodes > 0
      ? Math.round(
          (pokedexStats.registeredCount / pokedexStats.totalNodes) * 100
        )
      : 0;

  const versionDiffList = isRby
    ? RBY_VERSION_DIFFERENCES
    : isCrystal
    ? CRYSTAL_GS_DIFFERENCES
    : isGs
    ? GS_VERSION_DIFFERENCES
    : isHgss
    ? HGSS_VERSION_DIFFERENCES
    : isRs
    ? RS_VERSION_DIFFERENCES
    : isEmerald
    ? EMERALD_RS_DIFFERENCES
    : isDp
    ? DP_VERSION_DIFFERENCES
    : isPlatinum
    ? PLATINUM_DP_DIFFERENCES
    : isBw
    ? BW_VERSION_DIFFERENCES
    : isBw2
    ? B2W2_VERSION_DIFFERENCES
    : FRLG_VERSION_DIFFERENCES;

  const diffCategories = useMemo(
    () => [
      'Todas',
      ...Array.from(new Set(versionDiffList.map((item) => item.category))),
    ],
    [versionDiffList]
  );

  const effectiveDiffCategory = diffCategories.includes(diffCategoryFilter)
    ? diffCategoryFilter
    : 'Todas';

  const groupedRbyDiffs = useMemo(() => {
    if (!isRby) return [];
    const items =
      effectiveDiffCategory === 'Todas'
        ? RBY_VERSION_DIFFERENCES
        : RBY_VERSION_DIFFERENCES.filter(
            (item) => item.category === effectiveDiffCategory
          );
    const byCategory = new Map<string, RbyVersionDifferenceItem[]>();
    for (const item of items) {
      const existing = byCategory.get(item.category);
      if (existing) {
        existing.push(item);
      } else {
        byCategory.set(item.category, [item]);
      }
    }
    return Array.from(byCategory.entries()).map(([category, list]) => ({
      category,
      items: list,
    }));
  }, [isRby, effectiveDiffCategory]);

  const groupedDiffs = useMemo(() => {
    if (isRby) return [];
    const filteredItems: NormalizedDiffItem[] = isCrystal
      ? (effectiveDiffCategory === 'Todas'
          ? CRYSTAL_GS_DIFFERENCES
          : CRYSTAL_GS_DIFFERENCES.filter(
              (item) => item.category === effectiveDiffCategory
            )
        ).map((pair) => ({
          id: pair.id,
          category: pair.category,
          left: pair.crystal,
          right: pair.gs,
        }))
      : isGs
      ? (effectiveDiffCategory === 'Todas'
          ? GS_VERSION_DIFFERENCES
          : GS_VERSION_DIFFERENCES.filter(
              (item) => item.category === effectiveDiffCategory
            )
        ).map((pair) => ({
          id: pair.id,
          category: pair.category,
          left: pair.gold,
          right: pair.silver,
        }))
      : isHgss
      ? (effectiveDiffCategory === 'Todas'
          ? HGSS_VERSION_DIFFERENCES
          : HGSS_VERSION_DIFFERENCES.filter(
              (item) => item.category === effectiveDiffCategory
            )
        ).map((pair) => ({
          id: pair.id,
          category: pair.category,
          left: pair.heartgold,
          right: pair.soulsilver,
        }))
      : isRs
      ? (effectiveDiffCategory === 'Todas'
          ? RS_VERSION_DIFFERENCES
          : RS_VERSION_DIFFERENCES.filter(
              (item) => item.category === effectiveDiffCategory
            )
        ).map((pair) => ({
          id: pair.id,
          category: pair.category,
          left: pair.ruby,
          right: pair.sapphire,
        }))
      : isEmerald
      ? (effectiveDiffCategory === 'Todas'
          ? EMERALD_RS_DIFFERENCES
          : EMERALD_RS_DIFFERENCES.filter(
              (item) => item.category === effectiveDiffCategory
            )
        ).map((pair) => ({
          id: pair.id,
          category: pair.category,
          left: pair.emerald,
          right: pair.rubysapphire,
        }))
      : isDp
      ? (effectiveDiffCategory === 'Todas'
          ? DP_VERSION_DIFFERENCES
          : DP_VERSION_DIFFERENCES.filter(
              (item) => item.category === effectiveDiffCategory
            )
        ).map((pair) => ({
          id: pair.id,
          category: pair.category,
          left: pair.diamond,
          right: pair.pearl,
        }))
      : isPlatinum
      ? (effectiveDiffCategory === 'Todas'
          ? PLATINUM_DP_DIFFERENCES
          : PLATINUM_DP_DIFFERENCES.filter(
              (item) => item.category === effectiveDiffCategory
            )
        ).map((pair) => ({
          id: pair.id,
          category: pair.category,
          left: pair.platinum,
          right: pair.diamondPearl,
        }))
      : isBw
      ? (effectiveDiffCategory === 'Todas'
          ? BW_VERSION_DIFFERENCES
          : BW_VERSION_DIFFERENCES.filter(
              (item) => item.category === effectiveDiffCategory
            )
        ).map((pair) => ({
          id: pair.id,
          category: pair.category,
          left: pair.black,
          right: pair.white,
        }))
      : isBw2
      ? (effectiveDiffCategory === 'Todas'
          ? B2W2_VERSION_DIFFERENCES
          : B2W2_VERSION_DIFFERENCES.filter(
              (item) => item.category === effectiveDiffCategory
            )
        ).map((pair) => ({
          id: pair.id,
          category: pair.category,
          left: pair.black2,
          right: pair.white2,
        }))
      : (effectiveDiffCategory === 'Todas'
          ? FRLG_VERSION_DIFFERENCES
          : FRLG_VERSION_DIFFERENCES.filter(
              (item) => item.category === effectiveDiffCategory
            )
        ).map((pair) => ({
          id: pair.id,
          category: pair.category,
          left: pair.firered,
          right: pair.leafgreen,
        }));

    const byCategory = new Map<string, NormalizedDiffItem[]>();
    for (const item of filteredItems) {
      const existing = byCategory.get(item.category);
      if (existing) {
        existing.push(item);
      } else {
        byCategory.set(item.category, [item]);
      }
    }

    return Array.from(byCategory.entries()).map(([category, items]) => ({
      category,
      items,
    }));
  }, [isRby, isCrystal, isGs, isHgss, isRs, isEmerald, isDp, isPlatinum, isBw, isBw2, effectiveDiffCategory]);

  const openAreasCount = filteredAreas.filter((area) =>
    isOpen(`area-${area.id}`)
  ).length;

  const openDexFamiliesCount = filteredPokedexFamilies.filter((fam) =>
    isOpen(`dex-${fam.familyId}`)
  ).length;

  const versionPairTitle = isRby
    ? 'Red × Blue × Yellow'
    : isCrystal
    ? 'Crystal × Gold & Silver'
    : isGs
    ? 'Gold × Silver'
    : isHgss
    ? 'HeartGold × SoulSilver'
    : isRs
    ? 'Ruby × Sapphire'
    : isEmerald
    ? 'Emerald × Ruby/Sapphire'
    : isDp
    ? 'Diamond × Pearl'
    : isPlatinum
    ? 'Platinum × Diamond/Pearl'
    : isBw
    ? 'Black × White'
    : isBw2
    ? 'Black 2 × White 2'
    : 'FireRed × LeafGreen';

  const headerTitle =
    viewTab === 'pokedex'
      ? `Pokédex · ${gameShortName}`
      : viewTab === 'diferencas'
      ? versionPairTitle
      : `Rotas · ${gameShortName}`;

  const headerSubtitle =
    viewTab === 'pokedex'
      ? `Acompanhe capturas e evoluções das ${pokedexStats.totalNodes} espécies disponíveis em ${gameShortName}.`
      : viewTab === 'diferencas'
      ? isRby
        ? 'Red e Blue compartilham a mesma campanha e 9 trocas internas mudando os exclusivos. Yellow segue o anime (Pikachu inicial, 3 iniciais de presente, Jessie & James e 7 trocas próprias).'
        : isCrystal
        ? 'Crystal expande Gold & Silver com enredo focado em Suicune, protagonista feminina (Kris), Odd Egg (14% Shiny), Dratini com ExtremeSpeed, Move Tutor e Battle Tower.'
        : isGs
        ? 'Ambas permitem capturar Ho-Oh e Lugia (trocando a ordem e o nível), com exclusivos clássicos em Johto e Kanto e as mecânicas originais da Geração 2 (Game Boy Color).'
        : isHgss
        ? 'Ambas as versões permitem capturar Ho-Oh e Lugia (mudando a ordem e o nível), mas possuem exclusivos selvagens em Johto, Kanto, Safari Zone e lendários distintos.'
        : isRs
        ? 'Ruby enfrenta Team Magma (Groudon + Latios) e Sapphire enfrenta Team Aqua (Kyogre + Latias). Ambas compartilham Wallace como 8º Líder e Steven Stone como Campeão.'
        : isEmerald
        ? 'A história une Team Magma e Aqua com Rayquaza, troca Wallace por Steven como Campeão e adiciona Battle Frontier e rematch com líderes.'
        : isDp
        ? 'Diamond traz Dialga, Cranidos, Murkrow e Stunky; Pearl traz Palkia, Shieldon, Misdreavus e Glameow. Ambas compartilham a Sinnoh Dex original (151 espécies) e a ordem Maylene → Wake → Fantina.'
        : isPlatinum
        ? 'Platinum expande a Sinnoh Dex para 210 espécies, adiciona o Distortion World (Giratina), Battle Frontier, Aves de Kanto e Dialga/Palkia no mesmo save.'
        : isBw
        ? 'Black traz Reshiram, Black City, Drayden, Cottonee, Gothita, Vullaby e Tornadus; White traz Zekrom, White Forest, Iris, Petilil, Solosis, Rufflet e Thundurus.'
        : isBw2
        ? 'Black 2 traz Zekrom/Black Kyurem, Challenge Mode, Iron Key (Registeel), Latios, Black Tower (Gible Shiny), Magby e Heracross; White 2 traz Reshiram/White Kyurem, Easy Mode, Iceberg Key (Regice), Latias, White Treehollow (Dratini Shiny), Elekid e Pinsir.'
        : 'A história, ginásios, mapas e Ilhas Sevii são idênticos. O que muda são os exclusivos abaixo, taxas de Nidoran e preços no cassino de Celadon.'
      : isCrystal || isGs || isHgss
      ? 'Explore encontros por área em Johto e Kanto e marque suas capturas.'
      : isRs || isEmerald
      ? 'Explore encontros por área em Hoenn e marque suas capturas.'
      : isDp || isPlatinum
      ? 'Explore encontros por área em Sinnoh e marque suas capturas.'
      : isBw || isBw2
      ? 'Explore encontros por área em Unova e marque suas capturas.'
      : isLetsGo
      ? 'Explore encontros por área em Kanto (Switch) e marque suas capturas na Pokédex de 153 espécies.'
      : isSwsh
      ? 'Explore rotas, Wild Area, Isle of Armor e Crown Tundra em Galar e marque suas capturas na Pokédex de 400 espécies.'
      : isBdsp
      ? 'Explore rotas de Sinnoh, Grand Underground e Ramanas Park e marque suas capturas até completar as 493 espécies.'
      : isPla
      ? 'Explore as áreas abertas de Hisui, Space-Time Distortions e santuários lendários para completar os 242 registros.'
      : isSv
      ? 'Explore as províncias de Paldea, Área Zero e DLCs e marque suas capturas na Pokédex de 400 espécies.'
      : isZa
      ? 'Explore os setores e Wild Zones de Lumiose City e a DLC Mega Dimension para completar os 232 registros.'
      : isRby
      ? 'Explore encontros por área na Kanto clássica e marque suas capturas.'
      : 'Explore encontros por área em Kanto e nas Ilhas Sevii e marque suas capturas.';

  const viewTabs: { id: ViewTab; label: string }[] = [
    { id: 'rotas', label: 'Rotas' },
    { id: 'pokedex', label: 'Pokédex' },
    { id: 'diferencas', label: 'Comparativo' },
  ];

  return (
    <div
      className={`mx-auto max-w-[1360px] px-4 sm:px-6 ${
        compactMode ? 'py-4 space-y-3.5' : 'py-5 lg:py-7 space-y-5'
      }`}
    >
      {/* Unified Header & Filter Card */}
      <div
        className={`${tokens.surfaces.card} space-y-4 ${
          compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
        }`}
      >
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <h1 className={tokens.typography.pageTitle}>{headerTitle}</h1>
            <p className={tokens.typography.pageSubtitle}>{headerSubtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label="Alternar entre Rotas, Pokédex e Comparativo"
            className={
              isVibrant
                ? 'grid grid-cols-3 sm:inline-flex items-center gap-1 w-full sm:w-auto rounded-full border-2 border-slate-900 bg-slate-100 p-1 self-start'
                : 'grid grid-cols-3 sm:inline-flex items-center gap-1 w-full sm:w-auto rounded-full border border-slate-200/90 bg-slate-50/90 p-1 self-start'
            }
          >
            {viewTabs.map((tab) => {
              const active = viewTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectTab(tab.id)}
                  className={
                    isVibrant
                      ? `rounded-full border border-transparent px-2.5 py-1.5 sm:px-4 text-xs font-bold text-center transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? tokens.controls.segmentedActive
                            : tokens.controls.segmentedInactive
                        }`
                      : `rounded-full border px-2.5 py-1.5 sm:px-4 text-xs font-semibold text-center transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                            : 'border-transparent text-slate-600 hover:text-slate-900'
                        }`
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {viewTab === 'diferencas' && (
          <div
            role="group"
            aria-label="Filtrar diferenças por categoria"
            className="flex flex-wrap items-center gap-1.5 pt-0.5"
          >
            {diffCategories.map((cat) => {
              const active = effectiveDiffCategory === cat;
              const label =
                cat === 'Todas' ? `Todas (${versionDiffList.length})` : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDiffCategoryFilter(cat)}
                  className={`rounded-full px-3 py-1 text-xs transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                    isVibrant
                      ? active
                        ? 'border-2 border-slate-900 bg-red-700 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                        : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                      : active
                      ? 'border border-red-200 bg-red-50 font-semibold text-red-700'
                      : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {viewTab === 'rotas' &&
          (isVibrant ? (
            <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between">
              <div className="relative w-full xl:w-72 2xl:w-80 shrink-0">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar Pokémon, rota ou método..."
                  aria-label="Buscar Pokémon, rota ou método"
                  className="w-full rounded-full border-2 border-slate-900 bg-white py-1.5 pl-4 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-colors"
                />
                <span
                  className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-red-700 text-white"
                  aria-hidden="true"
                >
                  <Search className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <div
                  role="group"
                  aria-label="Filtrar por região"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {regions.map((region) => {
                    const active = effectiveRegionFilter === region;
                    return (
                      <button
                        key={region}
                        type="button"
                        onClick={() => setRegionFilter(region)}
                        className={`rounded-full px-3 py-1.5 text-xs transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? 'border-2 border-slate-900 bg-slate-900 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                            : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                        }`}
                      >
                        {region}
                      </button>
                    );
                  })}
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:block h-5 w-px bg-slate-200 mx-0.5"
                />

                <div
                  role="group"
                  aria-label="Filtrar por status de captura"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {(
                    [
                      { id: 'todos', label: 'Todos' },
                      { id: 'faltam', label: 'Faltam' },
                      { id: 'capturados', label: 'Capturados' },
                      { id: 'raros', label: 'Raros' },
                    ] as const
                  ).map((st) => {
                    const active = statusFilter === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setStatusFilter(st.id)}
                        className={`rounded-full px-3 py-1.5 text-xs transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? 'border-2 border-slate-900 bg-red-700 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                            : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                        }`}
                      >
                        {st.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="relative w-full sm:max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar Pokémon, rota ou método..."
                  aria-label="Buscar Pokémon, rota ou método"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:ring-2 focus:ring-red-600/10 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div
                  role="group"
                  aria-label="Filtrar por região"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {regions.map((region) => {
                    const active = effectiveRegionFilter === region;
                    return (
                      <button
                        key={region}
                        type="button"
                        onClick={() => setRegionFilter(region)}
                        className={`rounded-full px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? 'bg-slate-900 font-semibold text-white'
                            : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {region}
                      </button>
                    );
                  })}
                </div>

                <div
                  role="group"
                  aria-label="Filtrar por status de captura"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {(
                    [
                      { id: 'todos', label: 'Todos' },
                      { id: 'faltam', label: 'Faltam' },
                      { id: 'capturados', label: 'Capturados' },
                      { id: 'raros', label: 'Raros & Lendários' },
                    ] as const
                  ).map((st) => {
                    const active = statusFilter === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setStatusFilter(st.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? 'border border-red-200 bg-red-50 font-semibold text-red-700'
                            : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {st.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}

        {viewTab === 'pokedex' && (
          <div className="space-y-3">
            {/* Pokédex Completion Strip */}
            <div
              className={
                isVibrant
                  ? `${tokens.achievements.statsBox} px-4 py-3 space-y-2`
                  : 'rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 space-y-2'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2 text-slate-700">
                  <span className="font-mono font-bold tabular-nums text-slate-900">
                    {pokedexStats.registeredCount}/{pokedexStats.totalNodes}
                  </span>
                  <span>
                    registrados na Pokédex ({dexProgressPct}%)
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="font-semibold text-blue-700 tabular-nums">
                    {pokedexStats.evolvedMarkedCount} evoluções marcadas
                  </span>
                  {pokedexStats.familiesReadyToEvolve > 0 && (
                    <>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="font-semibold text-amber-700 tabular-nums">
                        {pokedexStats.familiesReadyToEvolve}{' '}
                        {pokedexStats.familiesReadyToEvolve === 1
                          ? 'família para evoluir'
                          : 'famílias para evoluir'}
                      </span>
                    </>
                  )}
                </div>
                <span className="text-[11px] text-slate-500">
                  Capturas nas rotas e evoluções marcadas aqui somam no mesmo
                  progresso.
                </span>
              </div>
              <div
                className={
                  isVibrant
                    ? `h-2.5 w-full overflow-hidden rounded-full ${tokens.achievements.progressTrack}`
                    : 'h-1.5 w-full overflow-hidden rounded-full bg-slate-200'
                }
              >
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${dexProgressPct}%` }}
                />
              </div>
            </div>

            {isVibrant ? (
              <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex flex-col sm:flex-row gap-2 w-full xl:w-auto shrink-0">
                  <div className="relative w-full sm:w-64 xl:w-72 shrink-0">
                    <input
                      type="search"
                      value={dexSearch}
                      onChange={(e) => setDexSearch(e.target.value)}
                      placeholder="Buscar #ID, Pokémon, tipo ou método..."
                      aria-label="Buscar na Pokédex por número, nome, tipo ou evolução"
                      className="w-full rounded-full border-2 border-slate-900 bg-white py-1.5 pl-4 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-colors"
                    />
                    <span
                      className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-red-700 text-white"
                      aria-hidden="true"
                    >
                      <Search className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <select
                    value={effectiveDexTypeFilter}
                    onChange={(e) =>
                      setDexTypeFilter(e.target.value as PokemonType | 'todos')
                    }
                    aria-label="Filtrar Pokédex por tipo"
                    className="rounded-full border-2 border-slate-900 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900 focus:border-blue-600 focus:outline-none shrink-0"
                  >
                    <option value="todos">Tipo: Todos</option>
                    {availableTypes.map((t) => (
                      <option key={`dex-type-${t}`} value={t}>
                        Tipo: {TYPE_LABEL_PT[t]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <div
                    role="group"
                    aria-label="Filtrar Pokédex por região"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {eraOptions.map((opt) => {
                      const active = effectiveDexEraFilter === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDexEraFilter(opt.id)}
                          className={`rounded-full px-3 py-1.5 text-xs transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                            active
                              ? 'border-2 border-slate-900 bg-slate-900 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                              : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden sm:block h-5 w-px bg-slate-200 mx-0.5"
                  />

                  <div
                    role="group"
                    aria-label="Filtrar Pokédex por status evolutivo"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {(
                      [
                        { id: 'todos', label: 'Todos' },
                        { id: 'faltam', label: 'Faltam' },
                        { id: 'para_evoluir', label: 'Para evoluir' },
                        { id: 'completos', label: 'Completos' },
                      ] as const
                    ).map((st) => {
                      const active = dexStatusFilter === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setDexStatusFilter(st.id)}
                          className={`rounded-full px-3 py-1.5 text-xs transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                            active
                              ? 'border-2 border-slate-900 bg-red-700 font-bold text-white shadow-[0_2px_0_0_#0F172A]'
                              : 'border border-slate-300 bg-white font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                          }`}
                        >
                          {st.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <div className="relative w-full sm:max-w-md">
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={dexSearch}
                      onChange={(e) => setDexSearch(e.target.value)}
                      placeholder="Buscar #ID, Pokémon, tipo ou método de evolução..."
                      aria-label="Buscar na Pokédex por número, nome, tipo ou evolução"
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:ring-2 focus:ring-red-600/10 focus:outline-none transition-colors"
                    />
                  </div>

                  <select
                    value={effectiveDexTypeFilter}
                    onChange={(e) =>
                      setDexTypeFilter(e.target.value as PokemonType | 'todos')
                    }
                    aria-label="Filtrar Pokédex por tipo"
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:border-red-600 focus:outline-none shrink-0"
                  >
                    <option value="todos">Todos os tipos</option>
                    {availableTypes.map((t) => (
                      <option key={`dex-type-min-${t}`} value={t}>
                        Tipo: {TYPE_LABEL_PT[t]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div
                    role="group"
                    aria-label="Filtrar Pokédex por região"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {eraOptions.map((opt) => {
                      const active = effectiveDexEraFilter === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDexEraFilter(opt.id)}
                          className={`rounded-full px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                            active
                              ? 'bg-slate-900 font-semibold text-white'
                              : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    role="group"
                    aria-label="Filtrar Pokédex por status evolutivo"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {(
                      [
                        { id: 'todos', label: 'Todos' },
                        { id: 'faltam', label: 'Faltam' },
                        { id: 'para_evoluir', label: 'Para evoluir' },
                        { id: 'completos', label: 'Completos' },
                      ] as const
                    ).map((st) => {
                      const active = dexStatusFilter === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setDexStatusFilter(st.id)}
                          className={`rounded-full px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                            active
                              ? 'border border-red-200 bg-red-50 font-semibold text-red-700'
                              : 'border border-slate-200/90 bg-slate-50/80 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          {st.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {viewTab === 'rotas' && isMapAvailable && (
        <div className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between px-1">
            {matchedMapNode ? (
              <p className="text-xs text-slate-600 min-w-0">
                Local encontrado em {activeRegionName}:{' '}
                <strong className="font-semibold text-slate-900">
                  {matchedMapNode.name}
                </strong>{' '}
                <span className="hidden sm:inline text-slate-500">
                  · {activeMapPath.trailLabel}
                </span>
              </p>
            ) : (
              <p className="text-xs text-slate-500">
                Busque um local (ex.:{' '}
                <span className="font-medium text-slate-700">{activeSampleQueries[0]}</span>,{' '}
                <span className="font-medium text-slate-700">{activeSampleQueries[1]}</span> ou{' '}
                <span className="font-medium text-slate-700">{activeSampleQueries[2]}</span>) para ver o rumo no mapa.
              </p>
            )}

            <button
              type="button"
              onClick={() => {
                setMapFocusNonce((n) => n + 1);
                setIsMapOpen((prev) => (matchedMapNode ? true : !prev));
              }}
              aria-expanded={isMapOpen}
              className={
                isVibrant
                  ? `inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-slate-900 px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      isMapOpen || matchedMapNode
                        ? 'bg-red-700 text-white shadow-[0_2px_0_0_#0F172A]'
                        : 'bg-white text-slate-900 hover:bg-slate-50'
                    }`
                  : `inline-flex items-center justify-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isMapOpen
                        ? 'border-red-200 bg-red-50 text-red-700'
                        : matchedMapNode
                          ? 'border-red-300 bg-red-600 text-white hover:bg-red-700'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`
              }
            >
              <MapIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {matchedMapNode
                  ? `Mostrar ${matchedMapNode.name} no mapa`
                  : isMapOpen
                    ? `Ocultar mapa de ${activeRegionName}`
                    : `Abrir mapa de ${activeRegionName}`}
              </span>
            </button>
          </div>

          {isMapOpen && isKantoMapAvailable && (
            <KantoMapPanel
              activeGameId={activeGameId}
              caughtPokemonIds={caughtPokemonIds}
              trailNodeIds={activeMapPath.trail}
              trailLabel={activeMapPath.trailLabel}
              initialSelectedNodeId={activeMapPath.nodeId}
              focusKey={`routes-${activeGameId}-${activeMapPath.nodeId}-${mapFocusNonce}`}
              onClose={() => setIsMapOpen(false)}
              onNavigateToChapter={onNavigateToChapter}
            />
          )}

          {isMapOpen && regionMap && (
            <RegionMapPanel
              regionMap={regionMap}
              activeGameId={activeGameId}
              caughtPokemonIds={caughtPokemonIds}
              trailNodeIds={activeMapPath.trail}
              trailLabel={activeMapPath.trailLabel}
              initialSelectedNodeId={activeMapPath.nodeId}
              focusKey={`routes-${activeGameId}-${activeMapPath.nodeId}-${mapFocusNonce}`}
              onClose={() => setIsMapOpen(false)}
              onNavigateToChapter={onNavigateToChapter}
            />
          )}
        </div>
      )}

      {viewTab === 'diferencas' ? (
        isRby ? (
          <div className={compactMode ? 'space-y-3' : 'space-y-4'}>
            {!isVibrant && (
              <div className="px-1">
                <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                  Diferenças entre Pokémon Red, Blue e Yellow
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Red e Blue compartilham campanha e trocas internas mudando os
                  exclusivos. Yellow adapta eventos do anime, entrega os 3
                  iniciais de presente e muda o time dos líderes.
                </p>
              </div>
            )}

            {groupedRbyDiffs.map((group) => (
              <section
                key={group.category}
                className={
                  isVibrant
                    ? `${tokens.surfaces.card} overflow-hidden`
                    : 'rounded-2xl border border-slate-200/90 bg-white overflow-hidden'
                }
              >
                <div
                  className={`flex items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/80 ${
                    compactMode ? 'px-3.5 py-2' : 'px-4 py-2.5 sm:px-5'
                  }`}
                >
                  <h3 className="font-display text-sm sm:text-base font-bold tracking-tight text-slate-900">
                    {group.category}
                  </h3>
                  <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-500 whitespace-nowrap">
                    {group.items.length}{' '}
                    {group.items.length === 1 ? 'item' : 'itens'}
                  </span>
                </div>

                <div className="hidden lg:grid lg:grid-cols-3 items-center gap-3 px-4 sm:px-5 pt-2.5 pb-1 text-xs font-bold">
                  <div className="flex items-center gap-1.5 px-1">
                    <span className="text-red-700">Pokémon Red</span>
                    {activeGameId === 'red' && (
                      <span className="text-[11px] font-semibold text-slate-500">
                        · Seu jogo
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 px-1">
                    <span className="text-blue-700">Pokémon Blue</span>
                    {activeGameId === 'blue' && (
                      <span className="text-[11px] font-semibold text-slate-500">
                        · Seu jogo
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 px-1">
                    <span className="text-amber-700">Pokémon Yellow</span>
                    {activeGameId === 'yellow' && (
                      <span className="text-[11px] font-semibold text-slate-500">
                        · Seu jogo
                      </span>
                    )}
                  </div>
                </div>

                <div className="divide-y divide-slate-100 px-3 sm:px-5 py-1.5">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      className={compactMode ? 'py-1.5' : 'py-2'}
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch gap-1.5 lg:gap-2.5">
                        {(
                          [
                            {
                              key: 'red',
                              title: 'Red',
                              color: 'text-red-700',
                              activeBg: isVibrant
                                ? 'bg-red-50/75 ring-1 ring-red-200/80'
                                : 'bg-red-50/50 ring-1 ring-red-200/70',
                              inactiveBg: isVibrant
                                ? 'bg-red-50/35'
                                : 'bg-slate-50/70',
                              data: item.red,
                            },
                            {
                              key: 'blue',
                              title: 'Blue',
                              color: 'text-blue-700',
                              activeBg: isVibrant
                                ? 'bg-blue-50/75 ring-1 ring-blue-200/80'
                                : 'bg-blue-50/50 ring-1 ring-blue-200/70',
                              inactiveBg: isVibrant
                                ? 'bg-blue-50/35'
                                : 'bg-slate-50/70',
                              data: item.blue,
                            },
                            {
                              key: 'yellow',
                              title: 'Yellow',
                              color: 'text-amber-700',
                              activeBg: isVibrant
                                ? 'bg-amber-50/80 ring-1 ring-amber-200/80'
                                : 'bg-amber-50/55 ring-1 ring-amber-200/70',
                              inactiveBg: isVibrant
                                ? 'bg-amber-50/35'
                                : 'bg-slate-50/70',
                              data: item.yellow,
                            },
                          ] as const
                        ).map((side) => (
                          <div
                            key={side.key}
                            className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${
                              activeGameId === side.key
                                ? side.activeBg
                                : side.inactiveBg
                            }`}
                          >
                            {side.data.pokemonId && (
                              <PokemonSprite
                                pokemonId={side.data.pokemonId}
                                name={side.data.label}
                                enabled={showPokemonSprites}
                                styleMode={spriteStyle}
                                size="sm"
                                frameClassName="border border-slate-900/10 bg-white shrink-0"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                                <span
                                  className={`lg:hidden text-[10px] font-bold uppercase tracking-wide shrink-0 ${side.color}`}
                                >
                                  {side.title}
                                  {activeGameId === side.key ? ' ★' : ''}
                                </span>
                                <p className="font-display text-sm font-bold text-slate-900 leading-tight">
                                  {side.data.label}
                                </p>
                              </div>
                              <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">
                                {side.data.detail}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          (() => {
            const diffMeta = isCrystal
              ? {
                  heading: 'Diferenças entre Pokémon Crystal & Gold / Silver',
                  subtitle:
                    'Crystal traz a história focada em Suicune, Kris, Odd Egg (14% Shiny), Dratini com ExtremeSpeed, Move Tutor e Battle Tower — mas remove alguns selvagens como Mareep, Girafarig e Remoraid.',
                  leftTitle: 'Pokémon Crystal',
                  leftShort: 'Crystal',
                  leftActive: true,
                  leftColor: 'text-cyan-800',
                  leftBg: 'bg-cyan-50/70 ring-1 ring-cyan-200/70',
                  rightTitle: 'Gold & Silver',
                  rightShort: 'G/S',
                  rightActive: false,
                  rightColor: 'text-slate-700',
                  rightBg: 'bg-slate-50/70',
                }
              : isGs
              ? {
                  heading: 'Diferenças entre Pokémon Gold & Silver',
                  subtitle:
                    'Ambas permitem capturar Ho-Oh e Lugia (trocando a ordem e o nível), além dos exclusivos de Johto e Kanto e as diferenças em relação aos remakes HeartGold e SoulSilver.',
                  leftTitle: 'Pokémon Gold',
                  leftShort: 'Gold',
                  leftActive: !isSilver,
                  leftColor: 'text-amber-800',
                  leftBg: !isSilver
                    ? 'bg-amber-50/70 ring-1 ring-amber-200/70'
                    : isVibrant
                    ? 'bg-amber-50/30'
                    : 'bg-slate-50/70',
                  rightTitle: 'Pokémon Silver',
                  rightShort: 'Silver',
                  rightActive: isSilver,
                  rightColor: 'text-slate-800',
                  rightBg: isSilver
                    ? 'bg-slate-100/85 ring-1 ring-slate-300/80'
                    : 'bg-slate-50/70',
                }
              : isHgss
              ? {
                  heading: 'Diferenças entre Pokémon HeartGold & SoulSilver',
                  subtitle:
                    'Ambas as versões permitem capturar Ho-Oh e Lugia (mudando a ordem e o nível), mas possuem exclusivos selvagens em Johto, Kanto, Safari Zone e lendários de Hoenn distintos.',
                  leftTitle: 'Pokémon HeartGold',
                  leftShort: 'HG',
                  leftActive: !isSoulSilver,
                  leftColor: 'text-amber-800',
                  leftBg: !isSoulSilver
                    ? 'bg-amber-50/70 ring-1 ring-amber-200/70'
                    : isVibrant
                    ? 'bg-amber-50/30'
                    : 'bg-slate-50/70',
                  rightTitle: 'Pokémon SoulSilver',
                  rightShort: 'SS',
                  rightActive: isSoulSilver,
                  rightColor: 'text-indigo-800',
                  rightBg: isSoulSilver
                    ? 'bg-indigo-50/70 ring-1 ring-indigo-200/70'
                    : isVibrant
                    ? 'bg-indigo-50/30'
                    : 'bg-slate-50/70',
                }
              : isRs
              ? {
                  heading: 'Diferenças entre Pokémon Ruby & Sapphire',
                  subtitle:
                    'Ruby enfrenta Team Magma (Groudon e Latios) e Sapphire enfrenta Team Aqua (Kyogre e Latias). Ambas compartilham Wallace como 8º Líder e Steven Stone como Campeão.',
                  leftTitle: 'Pokémon Ruby',
                  leftShort: 'Ruby',
                  leftActive: !isSapphire,
                  leftColor: 'text-red-700',
                  leftBg: !isSapphire
                    ? 'bg-red-50/60 ring-1 ring-red-200/70'
                    : isVibrant
                    ? 'bg-red-50/30'
                    : 'bg-slate-50/70',
                  rightTitle: 'Pokémon Sapphire',
                  rightShort: 'Sapphire',
                  rightActive: isSapphire,
                  rightColor: 'text-sky-800',
                  rightBg: isSapphire
                    ? 'bg-sky-50/65 ring-1 ring-sky-200/70'
                    : isVibrant
                    ? 'bg-sky-50/35'
                    : 'bg-slate-50/70',
                }
              : isEmerald
              ? {
                  heading: 'Diferenças de Pokémon Emerald × Ruby & Sapphire',
                  subtitle:
                    'Emerald reúne Groudon, Kyogre, Rayquaza e os dois fósseis em um único save, inclui a Battle Frontier e áreas de Johto na Safari Zone, além de mudar os enigmas dos Regis e o Campeão da Liga.',
                  leftTitle: 'Pokémon Emerald',
                  leftShort: 'Emerald',
                  leftActive: true,
                  leftColor: 'text-emerald-800',
                  leftBg: 'bg-emerald-50/65 ring-1 ring-emerald-200/70',
                  rightTitle: 'Ruby & Sapphire',
                  rightShort: 'R/S',
                  rightActive: false,
                  rightColor: 'text-red-700',
                  rightBg: 'bg-slate-50/70',
                }
              : isDp
              ? {
                  heading: 'Diferenças entre Pokémon Diamond & Pearl',
                  subtitle:
                    'Diamond e Pearl compartilham a mesma Sinnoh Dex original (151 espécies) e ordem de ginásios (Maylene → Wake → Fantina), mas possuem mascotes, fósseis fixos e exclusivos próprios.',
                  leftTitle: 'Pokémon Diamond',
                  leftShort: 'Diamond',
                  leftActive: !isPearl,
                  leftColor: 'text-sky-800',
                  leftBg: !isPearl
                    ? 'bg-sky-50/70 ring-1 ring-sky-200/70'
                    : isVibrant
                    ? 'bg-sky-50/35'
                    : 'bg-slate-50/70',
                  rightTitle: 'Pokémon Pearl',
                  rightShort: 'Pearl',
                  rightActive: isPearl,
                  rightColor: 'text-pink-800',
                  rightBg: isPearl
                    ? 'bg-pink-50/70 ring-1 ring-pink-200/70'
                    : isVibrant
                    ? 'bg-pink-50/35'
                    : 'bg-slate-50/70',
                }
              : isPlatinum
              ? {
                  heading: 'Diferenças de Pokémon Platinum × Diamond & Pearl',
                  subtitle:
                    'Platinum traz a Sinnoh Dex expandida (210 espécies), Distortion World com Giratina Origin, Dialga/Palkia no mesmo save, Battle Frontier, Aves de Kanto e ordem/equipes de ginásio reformuladas.',
                  leftTitle: 'Pokémon Platinum',
                  leftShort: 'Platinum',
                  leftActive: true,
                  leftColor: 'text-slate-900',
                  leftBg: 'bg-slate-100/80 ring-1 ring-slate-300/80',
                  rightTitle: 'Diamond & Pearl',
                  rightShort: 'D/P',
                  rightActive: false,
                  rightColor: 'text-indigo-700',
                  rightBg: isVibrant ? 'bg-indigo-50/40' : 'bg-slate-50/70',
                }
              : isBw
              ? {
                  heading: 'Diferenças entre Pokémon Black & White',
                  subtitle:
                    'As duas versões compartilham os 156 Pokémon inéditos e a campanha de Unova, alternando o dragão lendário, Opelucid City, o 8º Líder, a área pós-game e exclusivos selvagens.',
                  leftTitle: 'Pokémon Black',
                  leftShort: 'Black',
                  leftActive: !isWhite,
                  leftColor: 'text-slate-900',
                  leftBg: !isWhite
                    ? 'bg-slate-200/75 ring-1 ring-slate-400/60'
                    : isVibrant
                    ? 'bg-slate-100/40'
                    : 'bg-slate-50/70',
                  rightTitle: 'Pokémon White',
                  rightShort: 'White',
                  rightActive: isWhite,
                  rightColor: 'text-sky-800',
                  rightBg: isWhite
                    ? 'bg-sky-50/80 ring-1 ring-sky-200/80'
                    : 'bg-slate-50/70',
                }
              : isBw2
              ? {
                  heading: 'Diferenças entre Pokémon Black 2 & White 2',
                  subtitle:
                    'As duas sequências compartilham os 301 Pokémon da Nova Unova Dex, os novos ginásios e a Campeã Iris, alternando a fusão de Kyurem, as Keys do Unova Link, a instalação pós-game e exclusivos.',
                  leftTitle: 'Pokémon Black 2',
                  leftShort: 'B2',
                  leftActive: !isWhite2,
                  leftColor: 'text-cyan-950',
                  leftBg: !isWhite2
                    ? 'bg-cyan-50/80 ring-1 ring-cyan-300/70'
                    : isVibrant
                    ? 'bg-slate-100/40'
                    : 'bg-slate-50/70',
                  rightTitle: 'Pokémon White 2',
                  rightShort: 'W2',
                  rightActive: isWhite2,
                  rightColor: 'text-orange-900',
                  rightBg: isWhite2
                    ? 'bg-orange-50/80 ring-1 ring-orange-200/80'
                    : 'bg-slate-50/70',
                }
              : {
                  heading: 'Diferenças entre Pokémon FireRed & LeafGreen',
                  subtitle:
                    'A história, ginásios, mapas e Ilhas Sevii são idênticos entre as duas versões. O que muda são os Pokémon exclusivos abaixo, taxas de Nidoran e preços no cassino de Celadon.',
                  leftTitle: 'Pokémon FireRed',
                  leftShort: 'FR',
                  leftActive: !isLeafGreen,
                  leftColor: 'text-red-700',
                  leftBg: !isLeafGreen
                    ? 'bg-red-50/60 ring-1 ring-red-200/70'
                    : isVibrant
                    ? 'bg-red-50/30'
                    : 'bg-slate-50/70',
                  rightTitle: 'Pokémon LeafGreen',
                  rightShort: 'LG',
                  rightActive: isLeafGreen,
                  rightColor: 'text-emerald-800',
                  rightBg: isLeafGreen
                    ? 'bg-emerald-50/60 ring-1 ring-emerald-200/70'
                    : isVibrant
                    ? 'bg-emerald-50/35'
                    : 'bg-slate-50/70',
                };

            return (
              <div className={compactMode ? 'space-y-3' : 'space-y-4'}>
                {!isVibrant && (
                  <div className="px-1">
                    <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      {diffMeta.heading}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {diffMeta.subtitle}
                    </p>
                  </div>
                )}

                {groupedDiffs.map((group) => (
                  <section
                    key={group.category}
                    className={
                      isVibrant
                        ? `${tokens.surfaces.card} overflow-hidden`
                        : 'rounded-2xl border border-slate-200/90 bg-white overflow-hidden'
                    }
                  >
                    <div
                      className={`flex items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/80 ${
                        compactMode ? 'px-3.5 py-2' : 'px-4 py-2.5 sm:px-5'
                      }`}
                    >
                      <h3 className="font-display text-sm sm:text-base font-bold tracking-tight text-slate-900">
                        {group.category}
                      </h3>
                      <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-500 whitespace-nowrap">
                        {group.items.length}{' '}
                        {group.items.length === 1 ? 'item' : 'itens'}
                      </span>
                    </div>

                    <div
                      className={`hidden md:grid items-center gap-3 px-4 sm:px-5 pt-2.5 pb-1 text-xs font-bold ${
                        isVibrant
                          ? 'md:grid-cols-[1fr_28px_1fr]'
                          : 'md:grid-cols-2'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 px-1">
                        <span className={diffMeta.leftColor}>
                          {diffMeta.leftTitle}
                        </span>
                        {diffMeta.leftActive && (
                          <span className="text-[11px] font-semibold text-slate-500">
                            · Seu jogo
                          </span>
                        )}
                      </div>
                      {isVibrant && <span aria-hidden="true" />}
                      <div className="flex items-center gap-1.5 px-1">
                        <span className={diffMeta.rightColor}>
                          {diffMeta.rightTitle}
                        </span>
                        {diffMeta.rightActive && (
                          <span className="text-[11px] font-semibold text-slate-500">
                            · Seu jogo
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="divide-y divide-slate-100 px-3 sm:px-5 py-1.5">
                      {group.items.map((pair) => (
                        <div
                          key={pair.id}
                          className={compactMode ? 'py-1.5' : 'py-2'}
                        >
                          <div
                            className={`grid grid-cols-1 items-stretch gap-1.5 md:gap-2.5 ${
                              isVibrant
                                ? 'md:grid-cols-[1fr_auto_1fr]'
                                : 'md:grid-cols-2'
                            }`}
                          >
                            {/* Left Version Side */}
                            <div
                              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${diffMeta.leftBg}`}
                            >
                              {pair.left.pokemonId && (
                                <PokemonSprite
                                  pokemonId={pair.left.pokemonId}
                                  name={pair.left.label}
                                  enabled={showPokemonSprites}
                                  styleMode={spriteStyle}
                                  size="sm"
                                  frameClassName="border border-slate-900/10 bg-white shrink-0"
                                />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                                  <span
                                    className={`md:hidden text-[10px] font-bold uppercase tracking-wide shrink-0 ${diffMeta.leftColor}`}
                                  >
                                    {diffMeta.leftShort}
                                    {diffMeta.leftActive ? ' ★' : ''}
                                  </span>
                                  <p className="font-display text-sm font-bold text-slate-900 leading-tight">
                                    {pair.left.label}
                                  </p>
                                </div>
                                <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">
                                  {pair.left.detail}
                                </p>
                              </div>
                            </div>

                            {/* Center VS Medallion (desktop Vibrant only so mobile stays compact) */}
                            {isVibrant && (
                              <div className="hidden md:flex items-center justify-center">
                                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-amber-400 font-display text-[10px] font-black text-slate-950 shadow-[0_2px_0_0_#0F172A]">
                                  VS
                                </span>
                              </div>
                            )}

                            {/* Right Version Side */}
                            <div
                              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${diffMeta.rightBg}`}
                            >
                              {pair.right.pokemonId && (
                                <PokemonSprite
                                  pokemonId={pair.right.pokemonId}
                                  name={pair.right.label}
                                  enabled={showPokemonSprites}
                                  styleMode={spriteStyle}
                                  size="sm"
                                  frameClassName="border border-slate-900/10 bg-white shrink-0"
                                />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                                  <span
                                    className={`md:hidden text-[10px] font-bold uppercase tracking-wide shrink-0 ${diffMeta.rightColor}`}
                                  >
                                    {diffMeta.rightShort}
                                    {diffMeta.rightActive ? ' ★' : ''}
                                  </span>
                                  <p className="font-display text-sm font-bold text-slate-900 leading-tight">
                                    {pair.right.label}
                                  </p>
                                </div>
                                <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">
                                  {pair.right.detail}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            );
          })()
        )
      ) : viewTab === 'pokedex' ? (
        filteredPokedexFamilies.length === 0 ? (
          <div className={`${tokens.surfaces.card} p-8 text-center`}>
            <p className="font-display text-base font-semibold text-slate-900">
              Nenhuma linha evolutiva encontrada
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Ajuste os filtros ou limpe o campo de busca para ver toda a
              Pokédex.
            </p>
            <button
              type="button"
              onClick={() => {
                setDexSearch('');
                setDexEraFilter('todas');
                setDexStatusFilter('todos');
                setDexTypeFilter('todos');
              }}
              className={
                isVibrant
                  ? `mt-4 ${tokens.controls.buttonPwa}`
                  : 'mt-4 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors'
              }
            >
              Limpar filtros
            </button>
          </div>
        ) : isVibrant ? (
          <div className={compactMode ? 'space-y-3' : 'space-y-3.5'}>
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
              <span className="font-semibold text-slate-700 tabular-nums">
                {filteredPokedexFamilies.length}{' '}
                {filteredPokedexFamilies.length === 1
                  ? 'família evolutiva exibida'
                  : 'famílias evolutivas exibidas'}{' '}
                · {openDexFamiliesCount}{' '}
                {openDexFamiliesCount === 1 ? 'expandida' : 'expandidas'}
              </span>
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setAll(
                      filteredPokedexFamilies.map((f) => `dex-${f.familyId}`),
                      true
                    )
                  }
                  className="font-bold text-slate-700 hover:text-slate-950 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 rounded"
                >
                  Expandir todas
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setAll(
                      filteredPokedexFamilies.map((f) => `dex-${f.familyId}`),
                      false
                    )
                  }
                  className="font-semibold text-slate-500 hover:text-slate-950 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 rounded"
                >
                  Minimizar todas
                </button>
              </div>
            </div>

            <div
              className={`grid grid-cols-1 xl:grid-cols-2 ${
                compactMode ? 'gap-3' : 'gap-4'
              }`}
            >
              {filteredPokedexFamilies.map((fam) => {
                const baseIds = fam.nodes
                  .filter((n) => !n.evolvesFrom)
                  .map((n) => n.pokemonId);
                const evolvedIds = fam.nodes
                  .filter((n) => Boolean(n.evolvesFrom))
                  .map((n) => n.pokemonId);
                const caughtInFam = fam.nodes.filter((n) =>
                  caughtPokemonIds.includes(n.pokemonId)
                ).length;
                const allFamCaught = caughtInFam === fam.nodes.length;
                const allFamEvolvedMarked = evolvedIds.every((id) =>
                  evolvedPokemonIds.includes(id)
                );
                const isFamComplete = allFamCaught && allFamEvolvedMarked;
                const hasPendingEvolution =
                  caughtInFam > 0 &&
                  evolvedIds.some((id) => !caughtPokemonIds.includes(id));

                const famSectionId = `dex-${fam.familyId}`;
                const open = isOpen(famSectionId);
                const isWideFamily = fam.nodes.length > 3;
                const stageGridCols =
                  fam.nodes.length === 1
                    ? 'grid-cols-1'
                    : fam.nodes.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : isWideFamily
                    ? 'grid-cols-1 sm:grid-cols-3 lg:grid-cols-4'
                    : 'grid-cols-1 sm:grid-cols-3';

                const leadNode = fam.nodes[0];

                return (
                  <section
                    key={fam.familyId}
                    className={`${tokens.surfaces.card} ${
                      open && isWideFamily ? 'xl:col-span-2' : ''
                    } ${compactMode ? 'p-3.5' : 'p-4'}`}
                  >
                    <div
                      className={`flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between ${
                        open ? 'mb-3' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggle(famSectionId)}
                        aria-expanded={open}
                        className="flex flex-1 items-center justify-between sm:justify-start gap-2 min-w-0 text-left rounded-lg -m-1 p-1 hover:bg-slate-50/80 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {!open && showPokemonSprites && leadNode && (
                            <PokemonSprite
                              pokemonId={leadNode.pokemonId}
                              name={leadNode.name}
                              enabled={showPokemonSprites}
                              styleMode={spriteStyle}
                              size="xs"
                              frameClassName={
                                isFamComplete
                                  ? 'border-emerald-200 bg-emerald-50'
                                  : caughtInFam > 0
                                  ? 'border-red-200 bg-red-50/50'
                                  : 'border-slate-200/90 bg-slate-50'
                              }
                            />
                          )}
                          <h2 className="font-display text-base font-bold text-slate-900 truncate">
                            {fam.title}
                          </h2>
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                              isFamComplete
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                                : caughtInFam > 0
                                ? 'border-red-200 bg-red-50 text-red-700'
                                : 'border-slate-200 bg-slate-100 text-slate-600'
                            }`}
                          >
                            {open
                              ? `${caughtInFam}/${fam.nodes.length} na família`
                              : `${caughtInFam}/${fam.nodes.length}`}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                            open ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {fam.nodes.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            onTogglePokedexFamily(baseIds, evolvedIds)
                          }
                          className={`self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-[11px] font-bold transition-all whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                            isFamComplete
                              ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                              : hasPendingEvolution
                              ? 'border-blue-700 bg-blue-600 text-white hover:bg-blue-700'
                              : 'border-slate-900 bg-white text-slate-900 hover:bg-slate-100'
                          }`}
                        >
                          {isFamComplete ? (
                            <>
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span>Família completa</span>
                            </>
                          ) : hasPendingEvolution ? (
                            <>
                              <Sparkles
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              <span>Evoluir pendentes</span>
                            </>
                          ) : (
                            <span>Marcar família</span>
                          )}
                        </button>
                      )}
                    </div>

                    {open && (
                    <div
                      className={`grid ${stageGridCols} ${
                        compactMode ? 'gap-2' : 'gap-2.5'
                      }`}
                    >
                      {fam.nodes.map((node) => {
                        const isEvolvedStage = Boolean(node.evolvesFrom);
                        const isCaught = caughtPokemonIds.includes(
                          node.pokemonId
                        );
                        const isEvolvedMarked = evolvedPokemonIds.includes(
                          node.pokemonId
                        );
                        const prevName = node.evolvesFrom
                          ? pokedexStats.nameById.get(node.evolvesFrom)
                          : undefined;
                        const exclusivityNote = getNodeExclusivityNote(
                          node,
                          activeGameId
                        );
                        const isSingleRowCard = fam.nodes.length === 1;
                        const weaknessExpanded = expandedDexWeaknessIds.includes(
                          node.pokemonId
                        );
                        const defBreakdown = weaknessExpanded
                          ? analyzeDefensiveMatchups(node.types, {
                              isGen1: isRby,
                              isGen6,
                            })
                          : null;

                        const renderActionButton = (fullWidthDesktop: boolean) => {
                          const widthCls = fullWidthDesktop
                            ? 'w-auto sm:w-full'
                            : 'w-auto';
                          if (isEvolvedStage) {
                            if (isEvolvedMarked) {
                              return (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onToggleEvolved(node.pokemonId)
                                  }
                                  className={`inline-flex ${widthCls} items-center justify-center gap-1 rounded-full border-2 border-indigo-800 bg-indigo-700 px-3 py-1 text-[11px] font-bold text-white hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1`}
                                >
                                  <Check
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                  <span>Evoluído</span>
                                </button>
                              );
                            }
                            if (isCaught) {
                              return (
                                <button
                                  type="button"
                                  onClick={() => onToggleCaught(node.pokemonId)}
                                  className={`inline-flex ${widthCls} items-center justify-center gap-1 rounded-full border-2 border-emerald-800 bg-emerald-700 px-3 py-1 text-[11px] font-bold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1`}
                                >
                                  <Check
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                  <span>Capturado</span>
                                </button>
                              );
                            }
                            return (
                              <button
                                type="button"
                                onClick={() => onToggleEvolved(node.pokemonId)}
                                className={`inline-flex ${widthCls} items-center justify-center gap-1 rounded-full border-2 border-slate-900 bg-blue-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1`}
                              >
                                <Sparkles
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                                <span>Marcar evolução</span>
                              </button>
                            );
                          }

                          return (
                            <button
                              type="button"
                              onClick={() => onToggleCaught(node.pokemonId)}
                              className={`inline-flex ${widthCls} items-center justify-center gap-1 rounded-full border-2 px-3 py-1 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                isCaught
                                  ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                                  : 'border-slate-900 bg-red-700 text-white hover:bg-red-800'
                              }`}
                            >
                              {isCaught && (
                                <Check
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{isCaught ? 'Capturado' : 'Capturar'}</span>
                            </button>
                          );
                        };

                        return (
                          <div
                            key={node.pokemonId}
                            className={`rounded-xl transition-colors ${
                              compactMode ? 'p-2.5' : 'p-3'
                            } ${
                              isEvolvedMarked
                                ? 'border-2 border-indigo-700 bg-indigo-50/45'
                                : isCaught
                                ? 'border-2 border-emerald-700 bg-emerald-50/45'
                                : 'border border-slate-200 bg-slate-50/55'
                            } flex flex-col justify-between gap-2.5`}
                          >
                            {isSingleRowCard ? (
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                  <PokemonSprite
                                    pokemonId={node.pokemonId}
                                    name={node.name}
                                    enabled={showPokemonSprites}
                                    styleMode={spriteStyle}
                                    size="sm"
                                  />
                                  <div className="min-w-0">
                                    <div className="flex items-baseline gap-1.5">
                                      <span className="font-mono tabular-nums text-[11px] text-slate-400">
                                        #{String(node.pokemonId).padStart(3, '0')}
                                      </span>
                                      <span className="font-display font-bold text-sm text-slate-900 truncate">
                                        {node.name}
                                      </span>
                                    </div>
                                    <div className="mt-1 flex flex-wrap items-center gap-1">
                                      {node.types.map((t) => (
                                        <PokemonTypeBadge
                                          key={t}
                                          type={t}
                                          size="xs"
                                        />
                                      ))}
                                      <button
                                        type="button"
                                        aria-expanded={weaknessExpanded}
                                        onClick={() =>
                                          toggleDexWeakness(node.pokemonId)
                                        }
                                        className="rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-700 transition-colors whitespace-nowrap"
                                      >
                                        {weaknessExpanded
                                          ? 'Ocultar fraquezas'
                                          : 'Fraquezas'}
                                      </button>
                                      {exclusivityNote && (
                                        <span className="text-[11px] font-medium text-amber-700">
                                          · {exclusivityNote}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                {renderActionButton(false)}
                              </div>
                            ) : (
                              <>
                                <div className="flex items-center justify-between gap-2.5 sm:flex-col sm:items-stretch sm:justify-between flex-1">
                                  {/* Mobile row / Desktop centered top */}
                                  <div className="flex items-center gap-2.5 min-w-0 sm:flex-col sm:items-center sm:text-center sm:gap-1.5">
                                    <div className="hidden sm:flex w-full items-center justify-between text-[11px]">
                                      <span className="font-mono tabular-nums text-slate-400">
                                        #{String(node.pokemonId).padStart(3, '0')}
                                      </span>
                                      {isEvolvedMarked ? (
                                        <span
                                          className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-white"
                                          aria-label="Evoluído"
                                        >
                                          <Sparkles
                                            className="h-2.5 w-2.5"
                                            aria-hidden="true"
                                          />
                                        </span>
                                      ) : isCaught ? (
                                        <span
                                          className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white"
                                          aria-label="Capturado"
                                        >
                                          <Check
                                            className="h-2.5 w-2.5"
                                            aria-hidden="true"
                                          />
                                        </span>
                                      ) : (
                                        <span className="h-4" aria-hidden="true" />
                                      )}
                                    </div>

                                    <PokemonSprite
                                      pokemonId={node.pokemonId}
                                      name={node.name}
                                      enabled={showPokemonSprites}
                                      styleMode={spriteStyle}
                                      size="sm"
                                    />

                                    <div className="min-w-0 sm:w-full">
                                      <div className="flex items-baseline gap-1.5 sm:justify-center">
                                        <span className="font-mono tabular-nums text-[11px] text-slate-400 sm:hidden">
                                          #{String(node.pokemonId).padStart(3, '0')}
                                        </span>
                                        <span className="font-display font-bold text-sm text-slate-900 truncate">
                                          {node.name}
                                        </span>
                                      </div>

                                      <div className="mt-1 flex flex-wrap items-center gap-1 sm:justify-center">
                                        {node.types.map((t) => (
                                          <PokemonTypeBadge
                                            key={t}
                                            type={t}
                                            size="xs"
                                          />
                                        ))}
                                      </div>

                                      {isEvolvedStage && node.evolutionMethod ? (
                                        <p
                                          className="mt-1 text-[11px] font-semibold text-blue-700 truncate"
                                          title={`${
                                            prevName ? `De ${prevName} · ` : ''
                                          }${node.evolutionMethod}`}
                                        >
                                          → {node.evolutionMethod}
                                        </p>
                                      ) : exclusivityNote ? (
                                        <p
                                          className="mt-1 text-[11px] font-medium text-amber-700 truncate"
                                          title={exclusivityNote}
                                        >
                                          {exclusivityNote}
                                        </p>
                                      ) : (
                                        <p className="hidden sm:block mt-1 text-[11px] text-slate-500 truncate">
                                          Estágio inicial
                                        </p>
                                      )}

                                      {isEvolvedStage && exclusivityNote && (
                                        <p
                                          className="text-[10px] font-medium text-amber-700 truncate"
                                          title={exclusivityNote}
                                        >
                                          {exclusivityNote}
                                        </p>
                                      )}
                                    </div>
                                  </div>

                                  <div className="shrink-0 sm:pt-1 space-y-1.5">
                                    {renderActionButton(true)}
                                    <button
                                      type="button"
                                      aria-expanded={weaknessExpanded}
                                      onClick={() =>
                                        toggleDexWeakness(node.pokemonId)
                                      }
                                      className="w-full rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-700 transition-colors whitespace-nowrap text-center block"
                                    >
                                      {weaknessExpanded
                                        ? 'Ocultar fraquezas'
                                        : 'Fraquezas'}
                                    </button>
                                  </div>
                                </div>
                              </>
                            )}

                            {weaknessExpanded && defBreakdown && (
                              <div className="rounded-lg border border-slate-200/80 bg-white p-2 text-[10px] space-y-1 leading-relaxed">
                                {defBreakdown.quadWeak.length > 0 && (
                                  <p className="font-mono font-bold text-red-700">
                                    4×:{' '}
                                    {defBreakdown.quadWeak
                                      .map((t) => TYPE_LABEL_PT[t])
                                      .join(', ')}
                                  </p>
                                )}
                                {defBreakdown.weak.length > 0 && (
                                  <p className="font-mono font-semibold text-orange-800">
                                    2×:{' '}
                                    {defBreakdown.weak
                                      .map((t) => TYPE_LABEL_PT[t])
                                      .join(', ')}
                                  </p>
                                )}
                                {defBreakdown.immune.length > 0 && (
                                  <p className="font-mono text-slate-600">
                                    0×:{' '}
                                    {defBreakdown.immune
                                      .map((t) => TYPE_LABEL_PT[t])
                                      .join(', ')}
                                  </p>
                                )}
                                {(defBreakdown.resist.length > 0 ||
                                  defBreakdown.quadResist.length > 0) && (
                                  <p className="font-mono text-emerald-700">
                                    Resiste:{' '}
                                    {[
                                      ...defBreakdown.quadResist.map(
                                        (t) => `${TYPE_LABEL_PT[t]} (¼×)`
                                      ),
                                      ...defBreakdown.resist.map(
                                        (t) => `${TYPE_LABEL_PT[t]} (½×)`
                                      ),
                                    ].join(', ')}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    )}
                  </section>
                );
              })}
            </div>
          </div>
        ) : (
          <div className={compactMode ? 'space-y-3' : 'space-y-4'}>
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
              <span className="tabular-nums">
                {filteredPokedexFamilies.length}{' '}
                {filteredPokedexFamilies.length === 1
                  ? 'família evolutiva exibida'
                  : 'famílias evolutivas exibidas'}{' '}
                · {openDexFamiliesCount}{' '}
                {openDexFamiliesCount === 1 ? 'expandida' : 'expandidas'}
              </span>
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setAll(
                      filteredPokedexFamilies.map((f) => `dex-${f.familyId}`),
                      true
                    )
                  }
                  className="font-semibold text-slate-700 hover:text-slate-900 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 rounded"
                >
                  Expandir todas
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setAll(
                      filteredPokedexFamilies.map((f) => `dex-${f.familyId}`),
                      false
                    )
                  }
                  className="font-medium text-slate-500 hover:text-slate-900 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 rounded"
                >
                  Minimizar todas
                </button>
              </div>
            </div>

            {filteredPokedexFamilies.map((fam) => {
              const baseIds = fam.nodes
                .filter((n) => !n.evolvesFrom)
                .map((n) => n.pokemonId);
              const evolvedIds = fam.nodes
                .filter((n) => Boolean(n.evolvesFrom))
                .map((n) => n.pokemonId);
              const caughtInFam = fam.nodes.filter((n) =>
                caughtPokemonIds.includes(n.pokemonId)
              ).length;
              const allFamCaught = caughtInFam === fam.nodes.length;
              const allFamEvolvedMarked = evolvedIds.every((id) =>
                evolvedPokemonIds.includes(id)
              );
              const isFamComplete = allFamCaught && allFamEvolvedMarked;
              const hasPendingEvolution =
                caughtInFam > 0 &&
                evolvedIds.some((id) => !caughtPokemonIds.includes(id));

              const famSectionId = `dex-${fam.familyId}`;
              const open = isOpen(famSectionId);
              const leadNode = fam.nodes[0];

              return (
                <section
                  key={fam.familyId}
                  className={`${tokens.surfaces.card} overflow-hidden`}
                >
                  <div
                    className={`flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-between ${
                      open ? tokens.surfaces.headerBand : ''
                    } ${compactMode ? 'px-4 py-3' : 'px-5 py-3.5 sm:px-6'}`}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(famSectionId)}
                      aria-expanded={open}
                      className="flex flex-1 items-center justify-between sm:justify-start gap-2.5 min-w-0 text-left rounded-lg -m-1 p-1 hover:bg-slate-50/80 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {!open && showPokemonSprites && leadNode && (
                          <PokemonSprite
                            pokemonId={leadNode.pokemonId}
                            name={leadNode.name}
                            enabled={showPokemonSprites}
                            styleMode={spriteStyle}
                            size="xs"
                            frameClassName={
                              isFamComplete
                                ? 'border-emerald-200 bg-emerald-50'
                                : caughtInFam > 0
                                ? 'border-red-200 bg-red-50/50'
                                : 'border-slate-200/90 bg-slate-50'
                            }
                          />
                        )}
                        <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 truncate">
                          {fam.title}
                        </h2>
                        <span
                          className={`font-mono tabular-nums text-xs shrink-0 ${
                            isFamComplete
                              ? 'font-semibold text-emerald-700'
                              : caughtInFam > 0
                              ? 'font-medium text-red-700'
                              : 'text-slate-500'
                          }`}
                        >
                          {open
                            ? `${caughtInFam}/${fam.nodes.length} na família`
                            : `${caughtInFam}/${fam.nodes.length}`}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                          open ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {fam.nodes.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onTogglePokedexFamily(baseIds, evolvedIds)}
                        className={`self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          isFamComplete
                            ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            : hasPendingEvolution
                            ? 'border border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {isFamComplete ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Família completa</span>
                          </>
                        ) : hasPendingEvolution ? (
                          <>
                            <Sparkles
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Evoluir pendentes</span>
                          </>
                        ) : (
                          <span>Marcar família</span>
                        )}
                      </button>
                    )}
                  </div>

                  {open && (
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${
                      compactMode ? 'gap-2.5 p-3.5' : 'gap-3.5 p-5 sm:px-6'
                    }`}
                  >
                    {fam.nodes.map((node) => {
                      const isEvolvedStage = Boolean(node.evolvesFrom);
                      const isCaught = caughtPokemonIds.includes(node.pokemonId);
                      const isEvolvedMarked = evolvedPokemonIds.includes(
                        node.pokemonId
                      );
                      const prevName = node.evolvesFrom
                        ? pokedexStats.nameById.get(node.evolvesFrom)
                        : undefined;
                      const exclusivityNote = getNodeExclusivityNote(
                        node,
                        activeGameId
                      );
                      const weaknessExpanded = expandedDexWeaknessIds.includes(
                        node.pokemonId
                      );
                      const defBreakdown = weaknessExpanded
                        ? analyzeDefensiveMatchups(node.types, {
                            isGen1: isRby,
                            isGen6,
                          })
                        : null;

                      return (
                        <div
                          key={node.pokemonId}
                          className={`flex flex-col justify-between gap-3 rounded-xl transition-colors ${
                            compactMode ? 'p-3' : 'p-3.5'
                          } ${
                            isEvolvedMarked
                              ? 'border border-indigo-200 bg-indigo-50/35'
                              : isCaught
                              ? 'border border-emerald-200 bg-emerald-50/35'
                              : 'border border-slate-200/90 bg-white'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <PokemonSprite
                              pokemonId={node.pokemonId}
                              name={node.name}
                              enabled={showPokemonSprites}
                              styleMode={spriteStyle}
                              size={compactMode ? 'sm' : 'md'}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-mono tabular-nums text-xs text-slate-400">
                                  #{String(node.pokemonId).padStart(3, '0')}
                                </span>
                                <span className="font-semibold text-sm text-slate-900 truncate">
                                  {node.name}
                                </span>
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-1">
                                {node.types.map((t) => (
                                  <PokemonTypeBadge
                                    key={t}
                                    type={t}
                                    size="xs"
                                  />
                                ))}
                              </div>

                              {isEvolvedStage && node.evolutionMethod && (
                                <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-indigo-700">
                                  <ArrowRight
                                    className="h-3 w-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">
                                    {prevName ? `De ${prevName} · ` : ''}
                                    {node.evolutionMethod}
                                  </span>
                                </p>
                              )}

                              {exclusivityNote && (
                                <p className="mt-0.5 text-[11px] font-medium text-amber-700">
                                  {exclusivityNote}
                                </p>
                              )}
                            </div>
                          </div>

                          {weaknessExpanded && defBreakdown && (
                            <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-2 text-[11px] space-y-1 leading-relaxed">
                              {defBreakdown.quadWeak.length > 0 && (
                                <p className="font-mono font-bold text-red-700">
                                  4×:{' '}
                                  {defBreakdown.quadWeak
                                    .map((t) => TYPE_LABEL_PT[t])
                                    .join(', ')}
                                </p>
                              )}
                              {defBreakdown.weak.length > 0 && (
                                <p className="font-mono font-semibold text-orange-800">
                                  2×:{' '}
                                  {defBreakdown.weak
                                    .map((t) => TYPE_LABEL_PT[t])
                                    .join(', ')}
                                </p>
                              )}
                              {defBreakdown.immune.length > 0 && (
                                <p className="font-mono text-slate-600">
                                  0×:{' '}
                                  {defBreakdown.immune
                                    .map((t) => TYPE_LABEL_PT[t])
                                    .join(', ')}
                                </p>
                              )}
                              {(defBreakdown.resist.length > 0 ||
                                defBreakdown.quadResist.length > 0) && (
                                <p className="font-mono text-emerald-700">
                                  Resiste:{' '}
                                  {[
                                    ...defBreakdown.quadResist.map(
                                      (t) => `${TYPE_LABEL_PT[t]} (¼×)`
                                    ),
                                    ...defBreakdown.resist.map(
                                      (t) => `${TYPE_LABEL_PT[t]} (½×)`
                                    ),
                                  ].join(', ')}
                                </p>
                              )}
                            </div>
                          )}

                          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                            <button
                              type="button"
                              aria-expanded={weaknessExpanded}
                              onClick={() => toggleDexWeakness(node.pokemonId)}
                              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
                            >
                              {weaknessExpanded ? 'Ocultar' : 'Fraquezas'}
                            </button>

                            <div className="flex-1">
                              {isEvolvedStage ? (
                                isEvolvedMarked ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onToggleEvolved(node.pokemonId)
                                    }
                                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 transition-colors"
                                  >
                                    <Sparkles
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>Evoluído</span>
                                  </button>
                                ) : isCaught ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onToggleCaught(node.pokemonId)
                                    }
                                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                                  >
                                    <Check
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>Capturado</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onToggleEvolved(node.pokemonId)
                                    }
                                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                                  >
                                    <Sparkles
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>Marcar evolução</span>
                                  </button>
                                )
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => onToggleCaught(node.pokemonId)}
                                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                    isCaught
                                      ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                      : 'bg-slate-900 text-white hover:bg-slate-800'
                                  }`}
                                >
                                  {isCaught && (
                                    <Check
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span>
                                    {isCaught ? 'Capturado' : 'Capturar'}
                                  </span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  )}
                </section>
              );
            })}
          </div>
        )
      ) : filteredAreas.length === 0 ? (
        <div className={`${tokens.surfaces.card} p-8 text-center`}>
          <p className="font-display text-base font-semibold text-slate-900">
            Nenhum resultado encontrado
          </p>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Ajuste os filtros ou limpe o campo de busca para ver todas as rotas.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setRegionFilter('Todas');
              setStatusFilter('todos');
            }}
            className={
              isVibrant
                ? `mt-4 ${tokens.controls.buttonPwa}`
                : 'mt-4 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors'
            }
          >
            Limpar filtros
          </button>
        </div>
      ) : isVibrant ? (
        <div className={compactMode ? 'space-y-3' : 'space-y-3.5'}>
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
            <span className="font-semibold text-slate-700 tabular-nums">
              {filteredAreas.length}{' '}
              {filteredAreas.length === 1 ? 'área exibida' : 'áreas exibidas'} ·{' '}
              {openAreasCount}{' '}
              {openAreasCount === 1 ? 'expandida' : 'expandidas'}
            </span>
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setAll(
                    filteredAreas.map((a) => `area-${a.id}`),
                    true
                  )
                }
                className="font-bold text-slate-700 hover:text-slate-950 transition-colors"
              >
                Expandir todas
              </button>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <button
                type="button"
                onClick={() =>
                  setAll(
                    filteredAreas.map((a) => `area-${a.id}`),
                    false
                  )
                }
                className="font-semibold text-slate-500 hover:text-slate-950 transition-colors"
              >
                Minimizar todas
              </button>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 lg:grid-cols-2 ${
              compactMode ? 'gap-3' : 'gap-3.5'
            }`}
          >
            {filteredAreas.map((area) => {
              const areaSectionId = `area-${area.id}`;
              const open = isOpen(areaSectionId);
              const caughtInArea = area.encounters.filter((enc) =>
                caughtPokemonIds.includes(enc.pokemonId)
              ).length;
              const allInAreaCaught =
                area.encounters.length > 0 &&
                caughtInArea === area.encounters.length;

              return (
                <section
                  key={area.id}
                  className={`${tokens.surfaces.card} overflow-hidden ${
                    open ? 'lg:col-span-2' : 'lg:col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(areaSectionId)}
                    aria-expanded={open}
                    className={`w-full text-left flex flex-col gap-1.5 hover:bg-slate-50/70 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600/70 ${
                      open
                        ? compactMode
                          ? 'px-4 py-3'
                          : 'px-4 py-3.5 sm:px-5'
                        : 'px-4 py-3'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold shrink-0 ${getRegionBadgeClasses(
                            area.regionGroup
                          )}`}
                        >
                          {area.regionGroup}
                        </span>
                        <span className="hidden sm:inline text-xs text-slate-500 truncate">
                          {area.unlockedAfter}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono tabular-nums text-[11px] font-bold whitespace-nowrap ${
                            allInAreaCaught
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                              : caughtInArea > 0
                              ? 'border-red-200 bg-red-50 text-red-700'
                              : 'border-slate-200 bg-slate-50 text-slate-600'
                          }`}
                        >
                          {open
                            ? `${caughtInArea}/${area.encounters.length} capturados`
                            : `${caughtInArea}/${area.encounters.length}`}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                            open ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div className="w-full min-w-0">
                      <h2
                        className={`font-display font-bold tracking-tight text-slate-900 ${
                          open
                            ? 'text-base sm:text-lg leading-snug'
                            : 'text-sm sm:text-base sm:truncate leading-snug'
                        }`}
                      >
                        {area.name}
                      </h2>
                      <p className="sm:hidden mt-0.5 text-xs text-slate-500 leading-snug">
                        {area.unlockedAfter}
                      </p>
                    </div>
                  </button>

                  {open && (
                    <div className="border-t border-slate-100">
                      {!expertMode && (
                        <div className="flex items-start gap-2 border-b border-slate-100 bg-blue-50/60 px-4 py-2.5 sm:px-5">
                          <Lightbulb
                            className="h-4 w-4 text-blue-600 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <p className="text-xs text-slate-700 leading-snug">
                            {area.catchAdvice}
                          </p>
                        </div>
                      )}

                      <div
                        className={`grid grid-cols-1 lg:grid-cols-2 ${
                          compactMode
                            ? 'gap-2.5 p-3.5'
                            : 'gap-3 p-3.5 sm:p-4 sm:px-5'
                        }`}
                      >
                        {area.encounters.map((enc) => {
                          const isCaught = caughtPokemonIds.includes(
                            enc.pokemonId
                          );
                          const parsedTypes = normalizeTypeList(enc.types);
                          const isHighlightPriority =
                            enc.priority === 'lendario' ||
                            enc.priority === 'raro';

                          return (
                            <div
                              key={`${area.id}-${enc.pokemonId}-${enc.location}`}
                              className={`flex flex-col justify-between gap-2 rounded-xl p-3 transition-colors ${
                                isCaught
                                  ? 'border-2 border-emerald-700 bg-emerald-50/35'
                                  : isHighlightPriority
                                  ? 'border-2 border-amber-400 bg-amber-50/45'
                                  : 'border border-slate-200 bg-white'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2.5">
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <PokemonSprite
                                    pokemonId={enc.pokemonId}
                                    name={enc.name}
                                    enabled={showPokemonSprites}
                                    styleMode={spriteStyle}
                                    size="sm"
                                  />
                                  <div className="min-w-0">
                                    <div className="flex items-baseline gap-1.5">
                                      <span className="font-mono tabular-nums text-[11px] text-slate-400">
                                        #{String(enc.pokemonId).padStart(3, '0')}
                                      </span>
                                      <span className="font-display font-bold text-sm text-slate-900 truncate">
                                        {enc.name}
                                      </span>
                                    </div>
                                    <div className="mt-1 flex flex-wrap items-center gap-1">
                                      {parsedTypes.length > 0
                                        ? parsedTypes.map((t) => (
                                            <PokemonTypeBadge
                                              key={t}
                                              type={t}
                                              size="xs"
                                            />
                                          ))
                                        : enc.types.map((t) => (
                                            <span
                                              key={t}
                                              className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                                            >
                                              {t}
                                            </span>
                                          ))}
                                      {enc.priority === 'lendario' && (
                                        <span className="rounded-md border border-amber-300 bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                                          Lendário
                                        </span>
                                      )}
                                      {enc.priority === 'raro' && (
                                        <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                                          Raro
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => onToggleCaught(enc.pokemonId)}
                                  className={`inline-flex items-center gap-1 rounded-full border-2 px-3.5 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                    isCaught
                                      ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                                      : 'border-slate-900 bg-red-700 text-white hover:bg-red-800'
                                  }`}
                                >
                                  {isCaught && (
                                    <Check
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span>
                                    {isCaught ? 'Capturado' : 'Capturar'}
                                  </span>
                                </button>
                              </div>

                              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 rounded-lg border border-slate-200/80 bg-slate-50/90 px-2.5 py-1.5 text-[11px]">
                                <span className="font-medium text-slate-700 sm:truncate">
                                  {enc.location} · {enc.method}
                                </span>
                                <span className="font-mono tabular-nums font-bold text-blue-700 whitespace-nowrap shrink-0">
                                  {enc.levelRange} · {enc.rate}
                                </span>
                              </div>

                              {!expertMode && (
                                <p className="text-xs text-slate-600 leading-snug">
                                  {enc.beginnerTip}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      ) : (
        <div className={compactMode ? 'space-y-3' : 'space-y-4'}>
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
            <span className="tabular-nums">
              {filteredAreas.length}{' '}
              {filteredAreas.length === 1 ? 'área exibida' : 'áreas exibidas'} ·{' '}
              {openAreasCount}{' '}
              {openAreasCount === 1 ? 'expandida' : 'expandidas'}
            </span>
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setAll(
                    filteredAreas.map((a) => `area-${a.id}`),
                    true
                  )
                }
                className="font-semibold text-slate-700 hover:text-slate-900 transition-colors"
              >
                Expandir todas
              </button>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <button
                type="button"
                onClick={() =>
                  setAll(
                    filteredAreas.map((a) => `area-${a.id}`),
                    false
                  )
                }
                className="font-medium text-slate-500 hover:text-slate-900 transition-colors"
              >
                Minimizar todas
              </button>
            </div>
          </div>

          {filteredAreas.map((area) => {
            const areaSectionId = `area-${area.id}`;
            const open = isOpen(areaSectionId);
            const caughtInArea = area.encounters.filter((enc) =>
              caughtPokemonIds.includes(enc.pokemonId)
            ).length;
            const allInAreaCaught =
              area.encounters.length > 0 &&
              caughtInArea === area.encounters.length;

            return (
              <section
                key={area.id}
                className={`${tokens.surfaces.card} overflow-hidden`}
              >
                <button
                  type="button"
                  onClick={() => toggle(areaSectionId)}
                  aria-expanded={open}
                  className={`w-full text-left flex flex-col gap-1.5 hover:bg-slate-50/70 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600/70 ${
                    compactMode ? 'px-4 py-3.5' : 'px-5 py-4 sm:px-6'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold shrink-0 ${getRegionBadgeClasses(
                          area.regionGroup
                        )}`}
                      >
                        {area.regionGroup}
                      </span>
                      <span className="hidden sm:inline text-xs text-slate-500 truncate">
                        {area.unlockedAfter}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`font-mono tabular-nums text-xs whitespace-nowrap ${
                          allInAreaCaught
                            ? 'font-semibold text-emerald-700'
                            : caughtInArea > 0
                            ? 'font-semibold text-red-600'
                            : 'text-slate-500'
                        }`}
                      >
                        {caughtInArea}/{area.encounters.length} capturados
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                          open ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="w-full min-w-0">
                    <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 leading-snug">
                      {area.name}
                    </h2>
                    <p className="sm:hidden mt-0.5 text-xs text-slate-500 leading-snug">
                      {area.unlockedAfter}
                    </p>
                  </div>
                </button>

                {open && (
                  <div className="border-t border-slate-100">
                    {!expertMode && (
                      <div
                        className={`flex items-start gap-2.5 ${tokens.surfaces.headerBand} ${
                          compactMode
                            ? 'px-4 py-2.5'
                            : 'px-5 py-3 sm:px-6'
                        }`}
                      >
                        <Lightbulb
                          className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {area.catchAdvice}
                        </p>
                      </div>
                    )}

                    {/* Mobile View */}
                    <div className="divide-y divide-slate-100 md:hidden">
                      {area.encounters.map((enc) => {
                        const isCaught = caughtPokemonIds.includes(enc.pokemonId);
                        const parsedTypes = normalizeTypeList(enc.types);

                        return (
                          <div
                            key={`mob-${area.id}-${enc.pokemonId}-${enc.location}`}
                            className={
                              compactMode ? 'p-3.5 space-y-2' : 'p-4 space-y-2.5'
                            }
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-3 min-w-0">
                                <PokemonSprite
                                  pokemonId={enc.pokemonId}
                                  name={enc.name}
                                  enabled={showPokemonSprites}
                                  styleMode={spriteStyle}
                                  size={compactMode ? 'sm' : 'md'}
                                />
                                <div className="min-w-0">
                                  <div className="flex items-baseline gap-1.5">
                                    <span className="font-mono tabular-nums text-xs text-slate-400">
                                      #{String(enc.pokemonId).padStart(3, '0')}
                                    </span>
                                    <span className="font-semibold text-sm text-slate-900 truncate">
                                      {enc.name}
                                    </span>
                                  </div>
                                  <div className="mt-1 flex flex-wrap items-center gap-1">
                                    {parsedTypes.length > 0
                                      ? parsedTypes.map((t) => (
                                          <PokemonTypeBadge
                                            key={t}
                                            type={t}
                                            size="xs"
                                          />
                                        ))
                                      : enc.types.map((t) => (
                                          <span
                                            key={t}
                                            className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                                          >
                                            {t}
                                          </span>
                                        ))}
                                    {enc.priority === 'lendario' && (
                                      <span className="rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                                        Lendário
                                      </span>
                                    )}
                                    {enc.priority === 'raro' && (
                                      <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
                                        Raro
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => onToggleCaught(enc.pokemonId)}
                                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                  isCaught
                                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                    : 'bg-slate-900 text-white hover:bg-slate-800'
                                }`}
                              >
                                {isCaught && (
                                  <Check
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>
                                  {isCaught ? 'Capturado' : 'Capturar'}
                                </span>
                              </button>
                            </div>
                            <p className="text-xs text-slate-500 leading-snug">
                              {enc.location} · {enc.method} ·{' '}
                              <span className="font-mono tabular-nums text-slate-700">
                                {enc.levelRange}
                              </span>{' '}
                              ({enc.rate})
                            </p>
                            {!expertMode && (
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {enc.beginnerTip}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Desktop Table View */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-100 bg-white text-xs font-medium text-slate-400">
                            <th className="py-2.5 pl-6 pr-3 font-medium">
                              Pokémon
                            </th>
                            <th className="py-2.5 px-3 font-medium">
                              Localização
                            </th>
                            <th className="py-2.5 px-3 font-medium">Método</th>
                            <th className="py-2.5 px-3 font-medium">
                              Nível / Taxa
                            </th>
                            {!expertMode && (
                              <th className="py-2.5 px-3 font-medium">
                                Dica para iniciantes
                              </th>
                            )}
                            <th className="py-2.5 pl-3 pr-6 text-right font-medium">
                              Registro
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {area.encounters.map((enc) => {
                            const isCaught = caughtPokemonIds.includes(
                              enc.pokemonId
                            );
                            const parsedTypes = normalizeTypeList(enc.types);
                            const cellPad = compactMode ? 'py-2.5' : 'py-3.5';

                            return (
                              <tr
                                key={`${area.id}-${enc.pokemonId}-${enc.location}`}
                                className="hover:bg-slate-50/60 transition-colors"
                              >
                                <td className={`${cellPad} pl-6 pr-3 align-middle`}>
                                  <div className="flex items-center gap-3">
                                    <PokemonSprite
                                      pokemonId={enc.pokemonId}
                                      name={enc.name}
                                      enabled={showPokemonSprites}
                                      styleMode={spriteStyle}
                                      size={compactMode ? 'sm' : 'md'}
                                    />
                                    <div>
                                      <div className="flex items-baseline gap-1.5">
                                        <span className="font-mono tabular-nums text-xs text-slate-400">
                                          #{String(enc.pokemonId).padStart(3, '0')}
                                        </span>
                                        <span className="font-semibold text-sm text-slate-900">
                                          {enc.name}
                                        </span>
                                      </div>
                                      <div className="mt-1 flex flex-wrap items-center gap-1">
                                        {parsedTypes.length > 0
                                          ? parsedTypes.map((t) => (
                                              <PokemonTypeBadge
                                                key={t}
                                                type={t}
                                                size="xs"
                                              />
                                            ))
                                          : enc.types.map((t) => (
                                              <span
                                                key={t}
                                                className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                                              >
                                                {t}
                                              </span>
                                            ))}
                                        {enc.priority === 'lendario' && (
                                          <span className="rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                                            Lendário
                                          </span>
                                        )}
                                        {enc.priority === 'raro' && (
                                          <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
                                            Raro
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td
                                  className={`${cellPad} px-3 align-middle text-slate-700 font-medium text-xs sm:text-sm`}
                                >
                                  {enc.location}
                                </td>
                                <td
                                  className={`${cellPad} px-3 align-middle text-xs text-slate-600 whitespace-nowrap`}
                                >
                                  {enc.method}
                                </td>
                                <td
                                  className={`${cellPad} px-3 align-middle font-mono tabular-nums text-xs whitespace-nowrap`}
                                >
                                  <p className="font-semibold text-slate-800">
                                    {enc.levelRange}
                                  </p>
                                  <p className="text-slate-500">{enc.rate}</p>
                                </td>
                                {!expertMode && (
                                  <td
                                    className={`${cellPad} px-3 align-middle text-xs leading-relaxed text-slate-600 max-w-xs`}
                                  >
                                    {enc.beginnerTip}
                                  </td>
                                )}
                                <td
                                  className={`${cellPad} pl-3 pr-6 align-middle text-right`}
                                >
                                  <button
                                    type="button"
                                    onClick={() => onToggleCaught(enc.pokemonId)}
                                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                      isCaught
                                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                        : 'bg-slate-900 text-white hover:bg-slate-800'
                                    }`}
                                  >
                                    {isCaught && (
                                      <Check
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    )}
                                    <span>
                                      {isCaught ? 'Capturado' : 'Capturar'}
                                    </span>
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
