'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Map as MapIcon,
  MapPin,
  Shield,
  X,
} from 'lucide-react';
// Piloto da planta local clean ("Ver planta do local" / LocalMapView / data/local-maps):
// liberado por enquanto apenas para Celadon City enquanto as demais cidades são revisadas.
import { useAppTheme } from '@/hooks/useAppTheme';
import LocalMapView from '@/components/LocalMapView';
import MapZoomViewport from '@/components/MapZoomViewport';
import { isFrlgGame } from '@/data/games';
import { getLocalBlueprint } from '@/data/local-maps';
import {
  getChaptersForGame,
  getRouteAreasForGame,
} from '@/data/game-registry';
import {
  KANTO_CHAPTER_SEQUENCES,
  KANTO_MAP_EDGES,
  KANTO_MAP_NODES,
  KANTO_MAP_VIEWBOX,
  MapNodeKind,
  RegionMapEdge,
  RegionMapNode,
  getKantoChapterIdFromNumber,
  normalizeMapText,
} from '@/data/kanto-map';

interface KantoMapPanelProps {
  activeGameId: string;
  caughtPokemonIds: number[];
  /** Ordered node IDs forming the active trail (e.g. ['pewter','route-3','mt-moon','route-4','cerulean']) */
  trailNodeIds: string[];
  /** Human-readable trail summary shown in the header */
  trailLabel?: string;
  /** Default selected node when opening or changing context */
  initialSelectedNodeId?: string;
  /** Optional chapter currently being viewed so the inspector can show context */
  activeChapterId?: string;
  /** Unique trigger key so changing search/chapter smoothly re-focuses the inspector without useEffect setState */
  focusKey?: string;
  /** Renders only the interactive map canvas with a compact header and legend */
  minimal?: boolean;
  onClose: () => void;
  onNavigateToChapter?: (chapterId: string) => void;
}

const NODE_KIND_LABEL: Record<MapNodeKind, string> = {
  city: 'Cidade',
  gym: 'Ginásio',
  route: 'Rota',
  landmark: 'Ponto especial',
  league: 'Liga Pokémon',
  island: 'Ilha Sevii',
};

function buildPolylinePoints(
  from: RegionMapNode,
  to: RegionMapNode,
  via?: [number, number][]
): string {
  const pts: [number, number][] = [[from.x, from.y]];
  if (via && via.length > 0) {
    for (const p of via) pts.push(p);
  }
  pts.push([to.x, to.y]);
  return pts.map(([x, y]) => `${x},${y}`).join(' ');
}

function getEdgeMidpoint(
  from: RegionMapNode,
  to: RegionMapNode,
  via?: [number, number][]
): [number, number] {
  if (via && via.length > 0) {
    const mid = via[Math.floor(via.length / 2)];
    return mid;
  }
  return [(from.x + to.x) / 2, (from.y + to.y) / 2];
}

function getLabelAnchorProps(node: RegionMapNode, isSevii?: boolean) {
  const offset = node.kind === 'gym' || node.kind === 'league' ? 16 : 13;
  switch (node.labelPos) {
    case 'top':
      return { x: node.x, y: node.y - offset, textAnchor: 'middle' as const };
    case 'bottom':
      return {
        x: node.x,
        y: node.y + (isSevii ? 17 : offset + 6),
        textAnchor: 'middle' as const,
      };
    case 'left':
      return {
        x: node.x - offset - 1,
        y: node.y + 4,
        textAnchor: 'end' as const,
      };
    case 'right':
    default:
      return {
        x: node.x + offset + 1,
        y: node.y + 4,
        textAnchor: 'start' as const,
      };
  }
}

export default function KantoMapPanel({
  activeGameId,
  caughtPokemonIds,
  trailNodeIds,
  trailLabel,
  initialSelectedNodeId,
  activeChapterId,
  focusKey = 'default',
  minimal = false,
  onClose,
  onNavigateToChapter,
}: KantoMapPanelProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const isFrlg = isFrlgGame(activeGameId);
  const arrowMarkerId = minimal ? 'kanto-trail-arrow-float' : 'kanto-trail-arrow';

  const [focusTrailOnly, setFocusTrailOnly] = useState(false);
  const [showLocalMap, setShowLocalMap] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    initialSelectedNodeId || trailNodeIds[trailNodeIds.length - 1] || 'pallet'
  );
  const [prevFocusKey, setPrevFocusKey] = useState(focusKey);

  if (focusKey !== prevFocusKey) {
    setPrevFocusKey(focusKey);
    const nextNode =
      initialSelectedNodeId || trailNodeIds[trailNodeIds.length - 1] || 'pallet';
    setSelectedNodeId(nextNode);
    setShowLocalMap(false);
  }

  const handleSelectNode = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setShowLocalMap(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const visibleNodes = useMemo(
    () => KANTO_MAP_NODES.filter((n) => isFrlg || !n.seviiOnly),
    [isFrlg]
  );

  const nodeMap = useMemo(() => {
    const map = new Map<string, RegionMapNode>();
    for (const node of visibleNodes) {
      map.set(node.id, node);
    }
    return map;
  }, [visibleNodes]);

  const visibleEdges = useMemo(
    () => KANTO_MAP_EDGES.filter((e) => isFrlg || !e.seviiOnly),
    [isFrlg]
  );

  const trailNodeSet = useMemo(() => new Set(trailNodeIds), [trailNodeIds]);

  // Compute directed trail segments so arrows point along the chapter's progression
  const trailSegments = useMemo(() => {
    const segs: {
      key: string;
      edge: RegionMapEdge;
      from: RegionMapNode;
      to: RegionMapNode;
    }[] = [];
    const seen = new Set<string>();

    for (let i = 0; i < trailNodeIds.length - 1; i++) {
      const a = trailNodeIds[i];
      const b = trailNodeIds[i + 1];
      if (!a || !b || a === b) continue;
      const edge = visibleEdges.find(
        (e) => (e.from === a && e.to === b) || (e.from === b && e.to === a)
      );
      const from = nodeMap.get(a);
      const to = nodeMap.get(b);
      if (!from || !to) continue;
      const key = `${a}->${b}`;
      if (seen.has(key)) continue;
      seen.add(key);

      if (edge) {
        const directedVia =
          edge.from === a
            ? edge.via
            : edge.via
              ? [...edge.via].reverse()
              : undefined;
        segs.push({
          key,
          edge: { ...edge, via: directedVia },
          from,
          to,
        });
      } else {
        // Fallback direct dashed connector when a trail jumps across a non-adjacent shortcut
        segs.push({
          key,
          edge: {
            id: `jump-${key}`,
            from: a,
            to: b,
            kind: 'ferry',
          },
          from,
          to,
        });
      }
    }
    return segs;
  }, [trailNodeIds, visibleEdges, nodeMap]);

  const activeEdgeIdSet = useMemo(() => {
    const ids = new Set<string>();
    for (const seg of trailSegments) {
      ids.add(seg.edge.id);
    }
    return ids;
  }, [trailSegments]);

  const selectedNode =
    nodeMap.get(selectedNodeId) ||
    nodeMap.get(initialSelectedNodeId ?? '') ||
    visibleNodes[0];

  const chapters = useMemo(
    () => (minimal ? [] : getChaptersForGame(activeGameId)),
    [minimal, activeGameId]
  );

  const routeAreas = useMemo(
    () => (minimal ? [] : getRouteAreasForGame(activeGameId)),
    [minimal, activeGameId]
  );

  const caughtSet = useMemo(
    () => (minimal ? new Set<number>() : new Set(caughtPokemonIds)),
    [minimal, caughtPokemonIds]
  );

  const selectedChapters = useMemo(() => {
    if (minimal || !selectedNode) return [];
    const nums = isFrlg
      ? selectedNode.chapterNumbers.frlg
      : selectedNode.chapterNumbers.rby;
    return nums
      .map((num) => getKantoChapterIdFromNumber(activeGameId, num))
      .filter((id): id is string => Boolean(id))
      .map((id) => chapters.find((ch) => ch.id === id))
      .filter((ch): ch is NonNullable<typeof ch> => Boolean(ch));
  }, [minimal, selectedNode, isFrlg, activeGameId, chapters]);

  const selectedCatches = useMemo(() => {
    if (minimal || !selectedNode) return [];
    const keywords = (selectedNode.locationKeywords ?? [selectedNode.name]).map(
      normalizeMapText
    );
    const seenIds = new Set<number>();
    const results: {
      pokemonId: number;
      name: string;
      method: string;
      caught: boolean;
    }[] = [];

    for (const area of routeAreas) {
      const areaNameNorm = normalizeMapText(area.name);
      const areaMatches = keywords.some(
        (kw) => kw.length >= 4 && areaNameNorm.includes(kw)
      );
      for (const enc of area.encounters) {
        if (seenIds.has(enc.pokemonId)) continue;
        const locNorm = normalizeMapText(enc.location ?? '');
        const nameNorm = normalizeMapText(enc.name);
        const match =
          keywords.some(
            (kw) =>
              kw.length >= 3 && (locNorm.includes(kw) || nameNorm === kw)
          ) ||
          (areaMatches &&
            keywords.some((kw) => kw.length >= 5 && areaNameNorm.includes(kw)) &&
            selectedNode.kind === 'island');
        if (match) {
          seenIds.add(enc.pokemonId);
          results.push({
            pokemonId: enc.pokemonId,
            name: enc.name,
            method: enc.method,
            caught: caughtSet.has(enc.pokemonId),
          });
        }
      }
    }

    // Fallback: pull encounters from the primary linked chapter whose location matches
    if (results.length === 0 && selectedChapters.length > 0) {
      for (const ch of selectedChapters) {
        for (const enc of ch.keyEncounters ?? []) {
          if (seenIds.has(enc.pokemonId)) continue;
          const locNorm = normalizeMapText(enc.location ?? '');
          if (
            keywords.some((kw) => kw.length >= 3 && locNorm.includes(kw)) ||
            selectedNode.kind === 'gym' ||
            selectedNode.kind === 'city'
          ) {
            seenIds.add(enc.pokemonId);
            results.push({
              pokemonId: enc.pokemonId,
              name: enc.name,
              method: enc.method,
              caught: caughtSet.has(enc.pokemonId),
            });
          }
        }
      }
    }

    return results.slice(0, 8);
  }, [minimal, selectedNode, routeAreas, selectedChapters, caughtSet]);

  const primaryChapter = selectedChapters[0] ?? null;
  const gymInfo = primaryChapter?.gymStrategy ?? null;
  const caughtMatchCount = selectedCatches.filter((c) => c.caught).length;

  const trailSummaryText =
    trailLabel ||
    (trailNodeIds.length > 0
      ? trailNodeIds
          .map((id) => nodeMap.get(id)?.shortLabel)
          .filter(Boolean)
          .join(' → ')
      : KANTO_CHAPTER_SEQUENCES['01'].trailLabel);

  const viewBox = isFrlg ? KANTO_MAP_VIEWBOX.frlg : KANTO_MAP_VIEWBOX.rby;
  const localBlueprint =
    selectedNode && ['pallet', 'viridian', 'celadon'].includes(selectedNode.id)
      ? getLocalBlueprint(selectedNode.id)
      : null;
  const isShowingLocalMap = !minimal && showLocalMap && localBlueprint !== null;

  return (
    <section
      aria-label="Mapa esquemático interativo de Kanto"
      className={`${tokens.surfaces.card} overflow-hidden`}
    >
      {/* Header */}
      <div
        className={`flex ${
          minimal
            ? 'items-center justify-between gap-2 px-3.5 py-2.5'
            : 'flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-4 py-3.5 sm:px-5'
        } ${tokens.surfaces.headerBand}`}
      >
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2 min-w-0">
            <Compass
              className="h-4 w-4 text-red-600 shrink-0"
              aria-hidden="true"
            />
            <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 truncate">
              {minimal
                ? `Kanto${isFrlg ? ' + Sevii' : ''}`
                : `Mapa Esquemático de Kanto${isFrlg ? ' + Sevii' : ''}`}
            </h2>
          </div>
          {!minimal && (
            <p className="text-xs text-slate-600 leading-snug">
              <span className="font-semibold text-slate-800">Rumo em foco:</span>{' '}
              {trailSummaryText}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
          {!isShowingLocalMap && trailNodeIds.length > 0 && (
            <div
              role="group"
              aria-label="Modo de exibição do mapa"
              className={tokens.controls.segmentedTrack}
            >
              <button
                type="button"
                onClick={() => setFocusTrailOnly(false)}
                aria-pressed={!focusTrailOnly}
                className={`rounded-full border border-transparent ${
                  minimal ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1 text-xs'
                } font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  !focusTrailOnly
                    ? tokens.controls.segmentedActive
                    : tokens.controls.segmentedInactive
                }`}
              >
                {minimal ? 'Todos' : 'Região toda'}
              </button>
              <button
                type="button"
                onClick={() => setFocusTrailOnly(true)}
                aria-pressed={focusTrailOnly}
                className={`rounded-full border border-transparent ${
                  minimal ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1 text-xs'
                } font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  focusTrailOnly
                    ? tokens.controls.segmentedActive
                    : tokens.controls.segmentedInactive
                }`}
              >
                Só trajeto
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={minimal ? 'Fechar mapa' : 'Ocultar mapa'}
            className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white ${
              minimal ? 'p-1.5' : 'px-3 py-1.5'
            } text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0`}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            {!minimal && <span>Ocultar mapa</span>}
          </button>
        </div>
      </div>

      {/* Two-zone layout in full mode; full-width SVG canvas in minimal mode */}
      <div className={minimal ? '' : 'grid grid-cols-1 lg:grid-cols-12 items-stretch'}>
        {/* Interactive SVG Stage */}
        <div
          className={
            minimal
              ? 'bg-slate-50/75 p-2.5 sm:p-3 flex flex-col gap-2'
              : 'lg:col-span-8 bg-slate-50/75 p-3 sm:p-4 flex flex-col gap-2.5 lg:border-r lg:border-slate-200/80 border-b lg:border-b-0 border-slate-200/80'
          }
        >
          {isShowingLocalMap && localBlueprint ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowLocalMap(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Voltar ao mapa de Kanto</span>
                </button>
              </div>
              <LocalMapView
                blueprint={localBlueprint}
                activeGameId={activeGameId}
              />
            </>
          ) : (
          <>
          <MapZoomViewport
            resetKey={focusKey}
            compact={minimal}
            ariaLabel={`Mapa interativo de Kanto com zoom`}
          >
            <svg
              viewBox={viewBox}
              className={`block w-full ${
                minimal ? 'max-h-[68vh]' : ''
              } h-auto select-none`}
              role="img"
              aria-label={`Diagrama esquemático de rotas da região de Kanto destacando ${trailSummaryText}`}
            >
              <defs>
                <marker
                  id={arrowMarkerId}
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 1.5 L 8.5 5 L 0 8.5 z"
                    fill={isVibrant ? '#B91C1C' : '#DC2626'}
                  />
                </marker>
              </defs>

              {/* Abstract original landmass backdrop (pure geometric silhouette, zero copyrighted map art) */}
              <rect
                x="18"
                y="22"
                width="710"
                height="552"
                rx="22"
                fill="#EFF6FF"
                fillOpacity="0.55"
                stroke="#DBEAFE"
                strokeWidth="1"
              />
              <path
                d="M 54 38 L 690 38 Q 716 38 716 64 L 716 492 Q 716 516 690 516 L 542 516 L 542 508 L 418 508 L 418 486 L 260 486 L 260 508 L 196 508 L 196 420 L 54 420 Q 44 420 44 396 L 44 64 Q 44 38 54 38 Z"
                fill={isVibrant ? '#F1F5F9' : '#F8FAFC'}
                stroke={isVibrant ? '#CBD5E1' : '#E2E8F0'}
                strokeWidth={isVibrant ? '1.5' : '1'}
              />
              {/* Southern Seafoam & Cinnabar abstract islands */}
              <rect
                x="196"
                y="526"
                width="52"
                height="38"
                rx="12"
                fill="#F8FAFC"
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              <rect
                x="324"
                y="526"
                width="52"
                height="38"
                rx="12"
                fill="#F8FAFC"
                stroke="#CBD5E1"
                strokeWidth="1"
              />

              {/* Subtle geographic watermark-free region caption */}
              <text
                x="48"
                y="558"
                fontSize="10"
                fontWeight="600"
                fill="#64748B"
              >
                Kanto · Esquemático
              </text>

              {/* 4-direction cardinal edge labels (N, S, L, O) */}
              <text
                x="373"
                y="15"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                letterSpacing="0.08em"
                fill="#B91C1C"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                paintOrder="stroke"
              >
                N · NORTE
              </text>
              <text
                x="373"
                y="589"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                letterSpacing="0.08em"
                fill="#475569"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                paintOrder="stroke"
              >
                S · SUL
              </text>
              <text
                x="10"
                y="298"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                letterSpacing="0.08em"
                fill="#475569"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                paintOrder="stroke"
                transform="rotate(-90 10 298)"
              >
                O · OESTE
              </text>
              <text
                x="738"
                y="298"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                letterSpacing="0.08em"
                fill="#475569"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                paintOrder="stroke"
                transform="rotate(90 738 298)"
              >
                L · LESTE
              </text>

              {/* Sevii Islands inset (FRLG only) */}
              {isFrlg && (
                <g>
                  <rect
                    x="754"
                    y="22"
                    width="186"
                    height="552"
                    rx="18"
                    fill="#EFF6FF"
                    fillOpacity="0.65"
                    stroke={isVibrant ? '#94A3B8' : '#CBD5E1'}
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <text
                    x="847"
                    y="48"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#1E3A8A"
                  >
                    Ilhas Sevii (1–7)
                  </text>
                  <text
                    x="847"
                    y="63"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#475569"
                  >
                    Balsa a partir de Vermilion
                  </text>
                </g>
              )}

              {/* Base edges */}
              <g>
                {visibleEdges.map((edge) => {
                  const from = nodeMap.get(edge.from);
                  const to = nodeMap.get(edge.to);
                  if (!from || !to) return null;
                  const onTrail = activeEdgeIdSet.has(edge.id);
                  const dimmed = focusTrailOnly && !onTrail;
                  const points = buildPolylinePoints(from, to, edge.via);

                  const strokeColor =
                    edge.kind === 'water'
                      ? '#3B82F6'
                      : edge.kind === 'ferry'
                        ? '#6366F1'
                        : edge.kind === 'cave'
                          ? '#64748B'
                          : isVibrant
                            ? '#94A3B8'
                            : '#CBD5E1';

                  const dash =
                    edge.kind === 'water'
                      ? '5 4'
                      : edge.kind === 'ferry'
                        ? '4 4'
                        : edge.kind === 'cave'
                          ? '2 3'
                          : undefined;

                  const mid = edge.label
                    ? getEdgeMidpoint(from, to, edge.via)
                    : null;

                  return (
                    <g
                      key={edge.id}
                      style={{ opacity: dimmed ? 0.2 : 1 }}
                    >
                      <polyline
                        points={points}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={edge.kind === 'land' ? 3 : 2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray={dash}
                      />
                      {edge.label && mid && (
                        <text
                          x={mid[0] - 10}
                          y={mid[1] + 3}
                          textAnchor="end"
                          fontSize="9.5"
                          fontWeight="600"
                          fill="#1D4ED8"
                        >
                          {edge.label}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Highlighted active trail with directional arrows */}
              <g>
                {trailSegments.map((seg) => {
                  const points = buildPolylinePoints(
                    seg.from,
                    seg.to,
                    seg.edge.via
                  );
                  return (
                    <g key={`trail-${seg.key}`}>
                      <polyline
                        points={points}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <polyline
                        points={points}
                        fill="none"
                        stroke={isVibrant ? '#B91C1C' : '#DC2626'}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        markerMid={`url(#${arrowMarkerId})`}
                        markerEnd={`url(#${arrowMarkerId})`}
                      />
                    </g>
                  );
                })}
              </g>

              {/* Clickable nodes */}
              <g>
                {visibleNodes.map((node) => {
                  const isSelected = selectedNode?.id === node.id;
                  const onTrail = trailNodeSet.has(node.id);
                  const dimmed = focusTrailOnly && !onTrail && !isSelected;
                  const labelProps = getLabelAnchorProps(node, node.seviiOnly);

                  const strokeCol = isSelected
                    ? '#0F172A'
                    : onTrail
                      ? isVibrant
                        ? '#B91C1C'
                        : '#DC2626'
                      : node.kind === 'gym'
                        ? '#B45309'
                        : node.kind === 'league'
                          ? '#7C2D12'
                          : node.kind === 'island'
                            ? '#1D4ED8'
                            : '#475569';

                  const fillCol = isSelected
                    ? isVibrant
                      ? '#B91C1C'
                      : '#DC2626'
                    : onTrail
                      ? '#FEE2E2'
                      : node.kind === 'gym'
                        ? '#FEF3C7'
                        : node.kind === 'league'
                          ? '#FDE68A'
                          : node.kind === 'island'
                            ? '#DBEAFE'
                            : '#FFFFFF';

                  const labelColor = isSelected
                    ? '#0F172A'
                    : onTrail
                      ? '#991B1B'
                      : '#334155';

                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.name} (${NODE_KIND_LABEL[node.kind]})${onTrail ? ', no trajeto atual' : ''}`}
                      onClick={() => handleSelectNode(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectNode(node.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none focus-visible:opacity-100"
                      style={{ opacity: dimmed ? 0.25 : 1 }}
                    >
                      {/* Accessible touch target */}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="18"
                        fill="transparent"
                      />

                      {/* Selection halo */}
                      {isSelected && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="14"
                          fill="none"
                          stroke="#DC2626"
                          strokeWidth="2"
                          strokeDasharray="3 2"
                        />
                      )}

                      {/* Distinct shape per location kind */}
                      {node.kind === 'gym' ? (
                        <rect
                          x={node.x - 8}
                          y={node.y - 8}
                          width="16"
                          height="16"
                          rx="3.5"
                          fill={fillCol}
                          stroke={strokeCol}
                          strokeWidth={isSelected || onTrail ? 2.5 : 1.8}
                        />
                      ) : node.kind === 'landmark' || node.kind === 'league' ? (
                        <polygon
                          points={`${node.x},${node.y - (node.kind === 'league' ? 11 : 8.5)} ${node.x + (node.kind === 'league' ? 11 : 8.5)},${node.y} ${node.x},${node.y + (node.kind === 'league' ? 11 : 8.5)} ${node.x - (node.kind === 'league' ? 11 : 8.5)},${node.y}`}
                          fill={fillCol}
                          stroke={strokeCol}
                          strokeWidth={isSelected || onTrail ? 2.5 : 1.8}
                        />
                      ) : node.kind === 'city' ? (
                        <>
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="8"
                            fill={fillCol}
                            stroke={strokeCol}
                            strokeWidth={isSelected || onTrail ? 2.5 : 2}
                          />
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="2.8"
                            fill={isSelected ? '#FFFFFF' : strokeCol}
                          />
                        </>
                      ) : node.kind === 'island' ? (
                        <rect
                          x={node.x - 10}
                          y={node.y - 7}
                          width="20"
                          height="14"
                          rx="7"
                          fill={fillCol}
                          stroke={strokeCol}
                          strokeWidth={isSelected || onTrail ? 2.3 : 1.6}
                        />
                      ) : (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={onTrail || isSelected ? 6.5 : 5}
                          fill={fillCol}
                          stroke={strokeCol}
                          strokeWidth={isSelected || onTrail ? 2.2 : 1.6}
                        />
                      )}

                      {/* Crisp readable label with subtle white halo */}
                      <text
                        x={labelProps.x}
                        y={labelProps.y}
                        textAnchor={labelProps.textAnchor}
                        fontSize={
                          node.kind === 'gym' ||
                          node.kind === 'league' ||
                          isSelected
                            ? '10.5'
                            : '9.5'
                        }
                        fontWeight={
                          isSelected || onTrail || node.kind === 'gym' || node.kind === 'league'
                            ? '700'
                            : '500'
                        }
                        fill={labelColor}
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        paintOrder="stroke"
                      >
                        {node.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </MapZoomViewport>

          {minimal ? (
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-slate-600">
              {selectedNode ? (
                <span className="inline-flex items-center gap-1.5 min-w-0 truncate font-medium text-slate-800">
                  <MapPin className="h-3 w-3 text-red-600 shrink-0" aria-hidden="true" />
                  <span className="truncate">{selectedNode.name}</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-500 shrink-0">
                    {NODE_KIND_LABEL[selectedNode.kind]}
                  </span>
                </span>
              ) : (
                <span />
              )}
              <span className="inline-flex items-center gap-3 shrink-0 text-[10px] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <span className="inline-block h-0.5 w-3 bg-red-600" aria-hidden="true" />
                  Trajeto
                </span>
                <span className="font-semibold">N · S · L · O</span>
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-xs border border-amber-700 bg-amber-100" aria-hidden="true" />
                Ginásio
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rotate-45 border border-slate-600 bg-white" aria-hidden="true" />
                Caverna / Especial
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-slate-600 bg-white" aria-hidden="true" />
                Cidade / Rota
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-red-600" aria-hidden="true" />
                Trajeto em foco
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0 w-4 border-t-2 border-dashed border-blue-500" aria-hidden="true" />
                Água / Surf
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
                N Norte · S Sul · L Leste · O Oeste
              </span>
            </div>
          )}
          </>
          )}
        </div>

        {/* Inspector Deck */}
        {!minimal && selectedNode && (
          <aside
            aria-label={`Detalhes de ${selectedNode.name}`}
            className="lg:col-span-4 p-4 sm:p-5 bg-white flex flex-col justify-between gap-4"
          >
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                  <MapPin
                    className="h-3.5 w-3.5 text-red-600 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-slate-700">
                    {NODE_KIND_LABEL[selectedNode.kind]}
                  </span>
                  {trailNodeSet.has(selectedNode.id) && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-red-700">
                        No trajeto atual
                      </span>
                    </>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {selectedNode.name}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {selectedNode.description}
                </p>
                {localBlueprint && (
                  <div className="pt-1.5">
                    <button
                      type="button"
                      onClick={() => setShowLocalMap((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isShowingLocalMap
                          ? 'border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200/70'
                          : 'border-red-200 bg-red-50/70 text-red-700 hover:border-red-300 hover:bg-red-100/70'
                      }`}
                    >
                      {isShowingLocalMap ? (
                        <>
                          <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Voltar ao mapa de Kanto</span>
                        </>
                      ) : (
                        <>
                          <MapIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Ver planta do local</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {(selectedNode.highlights?.frlg || selectedNode.highlights?.rby) && (
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/75 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                  <span className="font-semibold text-slate-900">
                    Destaque ({isFrlg ? 'FRLG' : 'RBY'}):{' '}
                  </span>
                  {isFrlg
                    ? selectedNode.highlights?.frlg || selectedNode.highlights?.rby
                    : selectedNode.highlights?.rby || selectedNode.highlights?.frlg}
                </div>
              )}

              {gymInfo && (
                <div className="rounded-xl border border-amber-200/90 bg-amber-50/55 px-3.5 py-2.5 space-y-1 text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-amber-950">
                    <Shield className="h-3.5 w-3.5 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>
                      {gymInfo.leader} · {gymInfo.badgeName}
                    </span>
                  </div>
                  <p className="text-amber-900 font-mono tabular-nums text-[11px]">
                    Tipo: {gymInfo.specialty} · Cap Nv. {gymInfo.recommendedLevel} · Ás: {gymInfo.acePokemon}
                  </p>
                </div>
              )}

              {selectedCatches.length > 0 && (
                <div className="space-y-2 pt-1 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-900">
                      Capturas relacionadas
                    </span>
                    <span className="font-mono tabular-nums text-[11px] text-slate-500">
                      {caughtMatchCount}/{selectedCatches.length} capturados
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    {selectedCatches.map((mon) => (
                      <li
                        key={`${selectedNode.id}-${mon.pokemonId}`}
                        className="flex items-center justify-between gap-2 text-slate-700"
                      >
                        <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                          {mon.caught && (
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                              aria-label="Capturado"
                            />
                          )}
                          <span className={mon.caught ? 'font-semibold text-slate-900' : ''}>
                            {mon.name}
                          </span>
                        </span>
                        <span className="text-[11px] text-slate-500 shrink-0 truncate max-w-[130px]">
                          {mon.method}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {selectedChapters.length > 0 && (
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <p className="text-[11px] font-semibold text-slate-500">
                  Capítulo(s) no Detonado:
                </p>
                <div className="space-y-1.5">
                  {selectedChapters.map((ch) => {
                    const isCurrent = ch.id === activeChapterId;
                    return (
                      <div
                        key={`map-ch-${ch.id}`}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="text-slate-700 truncate min-w-0">
                          <span className="font-mono tabular-nums font-semibold text-slate-900">
                            Cap. {ch.number}
                          </span>{' '}
                          · {ch.title}
                        </span>
                        {onNavigateToChapter && !isCurrent && (
                          <button
                            type="button"
                            onClick={() => onNavigateToChapter(ch.id)}
                            className="inline-flex items-center gap-1 font-semibold text-red-700 hover:text-red-800 whitespace-nowrap shrink-0"
                          >
                            <span>Abrir</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        )}
      </div>
    </section>
  );
}
