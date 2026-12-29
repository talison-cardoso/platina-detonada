'use client';

import { Map as MapIcon } from 'lucide-react';
import KantoMapPanel from '@/components/KantoMapPanel';
import RegionMapPanel from '@/components/RegionMapPanel';
import type { RegionMapNode } from '@/data/kanto-map';
import type {
  GenericMapNode,
  RegionMapDefinition,
} from '@/data/region-maps/types';

interface RoutesMapStripProps {
  activeGameId: string;
  activeRegionName: string;
  activeSampleQueries: [string, string, string];
  matchedMapNode: RegionMapNode | GenericMapNode | null;
  activeMapPath: {
    nodeId: string;
    trail: string[];
    trailLabel: string;
  };
  isVibrant: boolean;
  isMapOpen: boolean;
  setIsMapOpen: React.Dispatch<React.SetStateAction<boolean>>;
  mapFocusNonce: number;
  setMapFocusNonce: React.Dispatch<React.SetStateAction<number>>;
  isKantoMapAvailable: boolean;
  regionMap: RegionMapDefinition | null;
  caughtPokemonIds: number[];
  onNavigateToChapter?: (chapterId: string) => void;
}

export default function RoutesMapStrip({
  activeGameId,
  activeRegionName,
  activeSampleQueries,
  matchedMapNode,
  activeMapPath,
  isVibrant,
  isMapOpen,
  setIsMapOpen,
  mapFocusNonce,
  setMapFocusNonce,
  isKantoMapAvailable,
  regionMap,
  caughtPokemonIds,
  onNavigateToChapter,
}: RoutesMapStripProps) {
  return (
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
            <span className="font-medium text-slate-700">
              {activeSampleQueries[0]}
            </span>
            ,{' '}
            <span className="font-medium text-slate-700">
              {activeSampleQueries[1]}
            </span>{' '}
            ou{' '}
            <span className="font-medium text-slate-700">
              {activeSampleQueries[2]}
            </span>
            ) para ver o rumo no mapa.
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
  );
}
