import {
  isBlackWhite2Game,
  isBlackWhiteGame,
  isBdspGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGoldSilverGame,
  isHgssGame,
  isOrasGame,
  isPlatinumGame,
  isRubySapphireGame,
} from '@/data/games';
import { normalizeMapText } from '@/data/kanto-map';
import { HOENN_MAP } from '@/data/region-maps/hoenn';
import { JOHTO_MAP } from '@/data/region-maps/johto';
import { getOtherRegionMap } from '@/data/region-maps/other-regions';
import { SINNOH_MAP } from '@/data/region-maps/sinnoh';
import {
  extractChapterNum,
  type GenericMapNode,
  type RegionMapDefinition,
} from '@/data/region-maps/types';
import { UNOVA_MAP } from '@/data/region-maps/unova';

export type {
  GenericMapEdge,
  GenericMapNode,
  RegionMapDefinition,
  RegionMapId,
} from '@/data/region-maps/types';
export { extractChapterNum };

export function getRegionMapForGame(gameId: string): RegionMapDefinition | null {
  if (isGoldSilverGame(gameId) || isCrystalGame(gameId) || isHgssGame(gameId)) {
    return JOHTO_MAP;
  }
  if (isRubySapphireGame(gameId) || isEmeraldGame(gameId) || isOrasGame(gameId)) {
    return HOENN_MAP;
  }
  if (isDiamondPearlGame(gameId) || isPlatinumGame(gameId) || isBdspGame(gameId)) {
    return SINNOH_MAP;
  }
  if (isBlackWhiteGame(gameId) || isBlackWhite2Game(gameId)) {
    return UNOVA_MAP;
  }
  return getOtherRegionMap(gameId);
}

export function hasInteractiveRegionMap(gameId: string): boolean {
  return getRegionMapForGame(gameId) !== null;
}

export function findRegionMapNodeByQuery(
  regionMap: RegionMapDefinition,
  query: string,
  gameId: string
): GenericMapNode | null {
  const clean = normalizeMapText(query);
  if (clean.length < 2) return null;

  const candidates = regionMap.nodes.filter(
    (node) => !node.onlyForGames || node.onlyForGames.includes(gameId)
  );

  for (const node of candidates) {
    const normName = normalizeMapText(node.name);
    if (
      normName === clean ||
      node.aliases.some((a) => normalizeMapText(a) === clean)
    ) {
      return node;
    }
  }

  const matches = candidates.filter((node) => {
    const normName = normalizeMapText(node.name);
    return (
      normName.includes(clean) ||
      clean.includes(normName) ||
      node.aliases.some((a) => {
        const na = normalizeMapText(a);
        return na.includes(clean) || (na.length >= 4 && clean.includes(na));
      })
    );
  });

  if (matches.length === 0) return null;
  matches.sort((a, b) => a.name.length - b.name.length);
  return matches[0];
}

export function getRegionPathToNode(
  regionMap: RegionMapDefinition,
  targetNodeId: string,
  gameId: string
): { trail: string[]; trailLabel: string } {
  const node = regionMap.nodes.find((n) => n.id === targetNodeId);
  if (!node) return { trail: [], trailLabel: '' };

  const chapterIds = regionMap.getChapterIdsForNode(gameId, node);
  const firstChapterId = chapterIds[0];

  if (firstChapterId) {
    const chapterNum = extractChapterNum(firstChapterId);
    const seq = regionMap.getChapterSequence(gameId, firstChapterId, chapterNum);
    if (seq.trail.includes(targetNodeId)) {
      const visibleIds = new Set(
        regionMap.nodes
          .filter((n) => !n.onlyForGames || n.onlyForGames.includes(gameId))
          .map((n) => n.id)
      );
      return {
        trail: seq.trail.filter((id) => visibleIds.has(id)),
        trailLabel: seq.trailLabel,
      };
    }
  }

  return {
    trail: [targetNodeId],
    trailLabel: node.name,
  };
}
