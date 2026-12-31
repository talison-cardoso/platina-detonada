'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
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
  isObjectivesGame,
} from '@/data/games';
import { getRouteAreasForGame } from '@/data/game-registry';
import {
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
  getAvailableTypes,
  normalizeTypeList,
  PokemonType,
  TYPE_LABEL_PT,
} from '@/lib/pokemon-types';
import { adaptEncounterForGame } from '@/lib/version-adapter';
import {
  buildGameSearchIndex,
  queryGameSearchIndex,
  RoutePokedexSearchResult,
  SEARCH_MIN_LENGTH,
} from '@/lib/game-search';
import {
  NormalizedDiffItem,
  PokedexEraFilter,
  PokedexStatusFilter,
  RoutesPokedexViewProps,
  StatusFilter,
  ViewTab,
} from './routes-pokedex/types';
import {
  getGameShortName,
  parseViewTabParam,
  viewTabToParam,
} from './routes-pokedex/helpers';
import RoutesHeaderFilters from './routes-pokedex/RoutesHeaderFilters';
import RoutesMapStrip from './routes-pokedex/RoutesMapStrip';
import VersionDifferencesTab from './routes-pokedex/VersionDifferencesTab';
import PokedexTab from './routes-pokedex/PokedexTab';
import RoutesTab from './routes-pokedex/RoutesTab';

export default function RoutesPokedexView({
  activeGameId,
  raGameId = 0,
  liveData = null,
  tabParam = null,
  initialSearchQuery = '',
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
  const router = useRouter();
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const viewTab: ViewTab = parseViewTabParam(tabParam) ?? 'rotas';
  const [prevInitialSearch, setPrevInitialSearch] = useState(
    `${viewTab}:${initialSearchQuery}`
  );
  const [searchQuery, setSearchQuery] = useState(
    viewTab === 'pokedex' ? '' : initialSearchQuery
  );
  const [indexedGameId, setIndexedGameId] = useState<string | null>(null);
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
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

  const [dexSearch, setDexSearch] = useState(
    viewTab === 'pokedex' ? initialSearchQuery : ''
  );
  const nextInitialKey = `${viewTab}:${initialSearchQuery}`;
  if (nextInitialKey !== prevInitialSearch) {
    setPrevInitialSearch(nextInitialKey);
    if (initialSearchQuery) {
      if (viewTab === 'pokedex') {
        setDexSearch(initialSearchQuery);
      } else {
        setSearchQuery(initialSearchQuery);
      }
    }
  }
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

  const gameShortName = getGameShortName(activeGameId);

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

  const isObjectives = isObjectivesGame(activeGameId);
  const liveSearchInput = viewTab === 'pokedex' ? dexSearch : searchQuery;

  // Short debounce (150ms) strictly for the unified dropdown results;
  // table filtering right below stays instantaneous.
  useEffect(() => {
    const trimmed = liveSearchInput.trim();
    if (trimmed.length < SEARCH_MIN_LENGTH) {
      const clearTimer = window.setTimeout(() => {
        setDebouncedSearchQuery('');
      }, 0);
      return () => window.clearTimeout(clearTimer);
    }
    const timer = window.setTimeout(() => {
      setDebouncedSearchQuery(trimmed);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [liveSearchInput]);

  // Lazy per-game search index: built ONLY when the user opens/focuses search
  // for the currently active game, never eagerly across all 38 games.
  const gameSearchIndex = useMemo(() => {
    if (indexedGameId !== activeGameId) return null;
    return buildGameSearchIndex(activeGameId, { raGameId, liveData });
  }, [indexedGameId, activeGameId, raGameId, liveData]);

  // Reuse already-filtered route/Pokédex results to avoid duplicate scanning.
  const routePokedexCandidates = useMemo<RoutePokedexSearchResult[]>(() => {
    if (
      !gameSearchIndex ||
      debouncedSearchQuery.trim().length < SEARCH_MIN_LENGTH
    ) {
      return [];
    }

    const candidates: RoutePokedexSearchResult[] = [];
    const seen = new Set<string>();

    if (viewTab === 'pokedex') {
      for (const fam of filteredPokedexFamilies) {
        if (candidates.length >= 20) break;
        const firstNode = fam.nodes[0];
        if (!firstNode) continue;
        const key = `dex-${fam.familyId}`;
        if (seen.has(key)) continue;
        seen.add(key);
        candidates.push({
          id: key,
          label: fam.title,
          subtitle: `Pokédex · #${String(firstNode.pokemonId).padStart(3, '0')} ${firstNode.name}`,
          query: firstNode.name,
          targetTab: 'pokedex',
        });
      }
      return candidates;
    }

    for (const area of filteredAreas) {
      if (candidates.length >= 20) break;
      const areaKey = `area-${area.id}`;
      if (!seen.has(areaKey)) {
        seen.add(areaKey);
        candidates.push({
          id: areaKey,
          label: area.name,
          subtitle: `Rota · ${area.encounters.length} ${
            area.encounters.length === 1 ? 'encontro' : 'encontros'
          }`,
          query: area.name,
          targetTab: 'rotas',
        });
      }
      for (const enc of area.encounters) {
        if (candidates.length >= 20) break;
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

    return candidates;
  }, [
    gameSearchIndex,
    debouncedSearchQuery,
    viewTab,
    filteredAreas,
    filteredPokedexFamilies,
  ]);

  const unifiedSearchResults = useMemo(() => {
    if (
      !gameSearchIndex ||
      debouncedSearchQuery.trim().length < SEARCH_MIN_LENGTH
    ) {
      return null;
    }
    return queryGameSearchIndex(
      gameSearchIndex,
      debouncedSearchQuery,
      routePokedexCandidates
    );
  }, [gameSearchIndex, debouncedSearchQuery, routePokedexCandidates]);

  const handleActivateSearchIndex = () => {
    if (indexedGameId !== activeGameId) {
      setIndexedGameId(activeGameId);
    }
  };

  const handleSelectChapterResult = (chapterId: string) => {
    onNavigateToChapter?.(chapterId);
  };

  const handleSelectAchievementResult = (title: string) => {
    router.push(`/conquistas?busca=${encodeURIComponent(title)}`);
  };

  const handleSelectRoutePokedexResult = (item: RoutePokedexSearchResult) => {
    if (item.targetTab !== viewTab) {
      handleSelectTab(item.targetTab);
    }
    if (item.targetTab === 'pokedex') {
      setDexSearch(item.query);
    } else {
      setSearchQuery(item.query);
    }
  };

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
      <RoutesHeaderFilters
        tokens={tokens}
        isVibrant={isVibrant}
        compactMode={compactMode}
        headerTitle={headerTitle}
        headerSubtitle={headerSubtitle}
        viewTabs={viewTabs}
        viewTab={viewTab}
        handleSelectTab={handleSelectTab}
        diffCategories={diffCategories}
        effectiveDiffCategory={effectiveDiffCategory}
        versionDiffCount={versionDiffList.length}
        setDiffCategoryFilter={setDiffCategoryFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        regions={regions}
        effectiveRegionFilter={effectiveRegionFilter}
        setRegionFilter={setRegionFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        pokedexStats={pokedexStats}
        dexProgressPct={dexProgressPct}
        dexSearch={dexSearch}
        setDexSearch={setDexSearch}
        effectiveDexTypeFilter={effectiveDexTypeFilter}
        setDexTypeFilter={setDexTypeFilter}
        availableTypes={availableTypes}
        eraOptions={eraOptions}
        effectiveDexEraFilter={effectiveDexEraFilter}
        setDexEraFilter={setDexEraFilter}
        dexStatusFilter={dexStatusFilter}
        setDexStatusFilter={setDexStatusFilter}
        isObjectivesGame={isObjectives}
        onActivateSearchIndex={handleActivateSearchIndex}
        activeSearchQuery={debouncedSearchQuery}
        searchResults={unifiedSearchResults}
        onSelectChapterResult={handleSelectChapterResult}
        onSelectAchievementResult={handleSelectAchievementResult}
        onSelectRoutePokedexResult={handleSelectRoutePokedexResult}
      />

      {viewTab === 'rotas' && isMapAvailable && (
        <RoutesMapStrip
          activeGameId={activeGameId}
          activeRegionName={activeRegionName}
          activeSampleQueries={activeSampleQueries}
          matchedMapNode={matchedMapNode}
          activeMapPath={activeMapPath}
          isVibrant={isVibrant}
          isMapOpen={isMapOpen}
          setIsMapOpen={setIsMapOpen}
          mapFocusNonce={mapFocusNonce}
          setMapFocusNonce={setMapFocusNonce}
          isKantoMapAvailable={isKantoMapAvailable}
          regionMap={regionMap}
          caughtPokemonIds={caughtPokemonIds}
          onNavigateToChapter={onNavigateToChapter}
        />
      )}

      {viewTab === 'diferencas' ? (
        <VersionDifferencesTab
          tokens={tokens}
          isVibrant={isVibrant}
          compactMode={compactMode}
          activeGameId={activeGameId}
          showPokemonSprites={showPokemonSprites}
          spriteStyle={spriteStyle}
          isRby={isRby}
          isCrystal={isCrystal}
          isGs={isGs}
          isHgss={isHgss}
          isRs={isRs}
          isEmerald={isEmerald}
          isDp={isDp}
          isPlatinum={isPlatinum}
          isBw={isBw}
          isBw2={isBw2}
          isSilver={isSilver}
          isSoulSilver={isSoulSilver}
          isSapphire={isSapphire}
          isPearl={isPearl}
          isWhite={isWhite}
          isWhite2={isWhite2}
          isLeafGreen={isLeafGreen}
          groupedRbyDiffs={groupedRbyDiffs}
          groupedDiffs={groupedDiffs}
        />
      ) : viewTab === 'pokedex' ? (
        <PokedexTab
          tokens={tokens}
          isVibrant={isVibrant}
          compactMode={compactMode}
          activeGameId={activeGameId}
          showPokemonSprites={showPokemonSprites}
          spriteStyle={spriteStyle}
          isRby={isRby}
          isGen6={isGen6}
          filteredPokedexFamilies={filteredPokedexFamilies}
          openDexFamiliesCount={openDexFamiliesCount}
          pokedexStats={pokedexStats}
          caughtPokemonIds={caughtPokemonIds}
          evolvedPokemonIds={evolvedPokemonIds}
          expandedDexWeaknessIds={expandedDexWeaknessIds}
          toggleDexWeakness={toggleDexWeakness}
          onToggleCaught={onToggleCaught}
          onToggleEvolved={onToggleEvolved}
          onTogglePokedexFamily={onTogglePokedexFamily}
          isOpen={isOpen}
          toggle={toggle}
          setAll={setAll}
          onClearFilters={() => {
            setDexSearch('');
            setDexEraFilter('todas');
            setDexStatusFilter('todos');
            setDexTypeFilter('todos');
          }}
        />
      ) : (
        <RoutesTab
          tokens={tokens}
          isVibrant={isVibrant}
          compactMode={compactMode}
          expertMode={expertMode}
          filteredAreas={filteredAreas}
          openAreasCount={openAreasCount}
          caughtPokemonIds={caughtPokemonIds}
          showPokemonSprites={showPokemonSprites}
          spriteStyle={spriteStyle}
          onToggleCaught={onToggleCaught}
          isOpen={isOpen}
          toggle={toggle}
          setAll={setAll}
          onClearFilters={() => {
            setSearchQuery('');
            setRegionFilter('Todas');
            setStatusFilter('todos');
          }}
        />
      )}
    </div>
  );
}
