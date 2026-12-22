'use client';

/**
 * [DESATIVADO / NÃO UTILIZADO NO MOMENTO]
 * Este componente ("Ver planta do local" em tilemap 16-bit) foi desconectado de
 * `components/KantoMapPanel.tsx` para manter ativo apenas o mapa esquemático com
 * a rota do capítulo no detonado. Mantido no repositório para eventual uso futuro.
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Compass, MapPin, Move, RotateCcw } from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { isFrlgGame } from '@/data/games';
import {
  BLUEPRINT_KIND_LABEL,
  BlueprintPin,
  BlueprintPinKind,
  LocalBlueprint,
  getLocalBlueprint,
} from '@/data/kanto-blueprints';
import {
  MAP_HEIGHT,
  MAP_WIDTH,
  buildTilemapScene,
  renderAnimatedWaterAndGlow,
  renderStaticTilemapLayer,
} from '@/lib/tilemap16/rasterizer';

interface KantoLocalBlueprintViewProps {
  blueprint: LocalBlueprint;
  activeGameId: string;
  selectedPinId: string;
  onSelectPin: (pinId: string) => void;
  onJumpToBlueprint: (blueprintId: string, pinId?: string) => void;
  onFocusRegionNode: (nodeId: string) => void;
}

const PIN_STYLE: Record<
  BlueprintPinKind,
  { fill: string; stroke: string; text: string; glyph: string }
> = {
  center: { fill: '#FEE2E2', stroke: '#DC2626', text: '#991B1B', glyph: '+' },
  mart: { fill: '#DBEAFE', stroke: '#2563EB', text: '#1E40AF', glyph: 'M' },
  gym: { fill: '#FEF3C7', stroke: '#B45309', text: '#92400E', glyph: 'G' },
  cave: { fill: '#E0E7FF', stroke: '#4338CA', text: '#312E81', glyph: '◆' },
  landmark: { fill: '#F1F5F9', stroke: '#475569', text: '#1E293B', glyph: '■' },
  item: { fill: '#FFEDD5', stroke: '#C2410C', text: '#9A3412', glyph: '★' },
  cut: { fill: '#ECFCCB', stroke: '#4D7C0F', text: '#365314', glyph: '×' },
  exit: { fill: '#FFFFFF', stroke: '#0F172A', text: '#0F172A', glyph: '→' },
};

const ZOOM_LEVELS = [1, 1.5, 2] as const;
type ZoomLevel = (typeof ZOOM_LEVELS)[number];

function getPinLabelProps(pin: BlueprintPin) {
  const gap = pin.kind === 'gym' || pin.kind === 'cave' ? 15 : 13;
  switch (pin.labelPos) {
    case 'top':
      if (pin.x < 92) {
        return { x: Math.max(24, pin.x - 10), y: pin.y - gap, textAnchor: 'start' as const };
      }
      if (pin.x > 548) {
        return { x: Math.min(616, pin.x + 10), y: pin.y - gap, textAnchor: 'end' as const };
      }
      return { x: pin.x, y: pin.y - gap, textAnchor: 'middle' as const };
    case 'bottom':
      if (pin.x < 92) {
        return { x: Math.max(24, pin.x - 10), y: pin.y + gap + 8, textAnchor: 'start' as const };
      }
      if (pin.x > 548) {
        return { x: Math.min(616, pin.x + 10), y: pin.y + gap + 8, textAnchor: 'end' as const };
      }
      return { x: pin.x, y: pin.y + gap + 8, textAnchor: 'middle' as const };
    case 'left':
      return { x: pin.x - gap - 2, y: pin.y + 4, textAnchor: 'end' as const };
    case 'right':
    default:
      return { x: pin.x + gap + 2, y: pin.y + 4, textAnchor: 'start' as const };
  }
}

export default function KantoLocalBlueprintView({
  blueprint,
  activeGameId,
  selectedPinId,
  onSelectPin,
  onJumpToBlueprint,
  onFocusRegionNode,
}: KantoLocalBlueprintViewProps) {
  const { themeId } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const isFrlg = isFrlgGame(activeGameId);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const staticCacheRef = useRef<HTMLCanvasElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  const [zoom, setZoom] = useState<ZoomLevel>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [prevNodeId, setPrevNodeId] = useState<string>(blueprint.nodeId);

  // Reset zoom & pan cleanly during render when switching locations (React 19 safe)
  if (prevNodeId !== blueprint.nodeId) {
    setPrevNodeId(blueprint.nodeId);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  const scene = useMemo(() => buildTilemapScene(blueprint), [blueprint]);

  // Build static offscreen canvas once per location + composite animated water/lantern overlay
  useEffect(() => {
    const visibleCanvas = canvasRef.current;
    if (!visibleCanvas) return;
    const vCtx = visibleCanvas.getContext('2d');
    if (!vCtx) return;

    // Create/reuse offscreen static buffer
    if (!staticCacheRef.current) {
      staticCacheRef.current = document.createElement('canvas');
      staticCacheRef.current.width = MAP_WIDTH;
      staticCacheRef.current.height = MAP_HEIGHT;
    }
    const offCanvas = staticCacheRef.current;
    const offCtx = offCanvas.getContext('2d');
    if (!offCtx) return;

    renderStaticTilemapLayer(offCtx, scene);

    const drawFrame = (frame: number) => {
      vCtx.imageSmoothingEnabled = false;
      vCtx.clearRect(0, 0, MAP_WIDTH, MAP_HEIGHT);
      vCtx.drawImage(offCanvas, 0, 0);
      renderAnimatedWaterAndGlow(vCtx, scene, frame);
    };

    let frame = 0;
    drawFrame(frame);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || (scene.waterTiles.length === 0 && scene.lanterns.length === 0)) {
      return;
    }

    const timer = window.setInterval(() => {
      frame = (frame + 1) % 4;
      drawFrame(frame);
    }, 520);

    return () => window.clearInterval(timer);
  }, [scene]);

  const clampPan = (nx: number, ny: number, z: ZoomLevel) => {
    if (z <= 1) return { x: 0, y: 0 };
    const maxOffsetPct = ((z - 1) / (2 * z)) * 100;
    return {
      x: Math.max(-maxOffsetPct, Math.min(maxOffsetPct, nx)),
      y: Math.max(-maxOffsetPct, Math.min(maxOffsetPct, ny)),
    };
  };

  const handleZoomChange = (next: ZoomLevel) => {
    setZoom(next);
    setPan((prev) => clampPan(prev.x, prev.y, next));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    // Ignore drags starting directly on an interactive pin/button
    if ((e.target as HTMLElement | null)?.closest?.('[role="button"]')) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || zoom <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dxPct = ((e.clientX - dragStateRef.current.startX) / Math.max(rect.width, 1)) * 100 / zoom;
    const dyPct = ((e.clientY - dragStateRef.current.startY) / Math.max(rect.height, 1)) * 100 / zoom;
    setPan(
      clampPan(
        dragStateRef.current.originX + dxPct,
        dragStateRef.current.originY + dyPct,
        zoom
      )
    );
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const selectedPin =
    blueprint.pins.find((p) => p.id === selectedPinId) ??
    blueprint.pins.find((p) => p.id === blueprint.defaultPinId) ??
    blueprint.pins[0];

  const targetBlueprint = selectedPin?.targetBlueprintId
    ? getLocalBlueprint(selectedPin.targetBlueprintId)
    : null;

  const isPanned = zoom > 1 && (Math.abs(pan.x) > 0.5 || Math.abs(pan.y) > 0.5);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
      {/* Hybrid 16-bit Canvas + Accessible SVG Overlay Stage */}
      <div className="lg:col-span-8 bg-slate-50/75 p-3 sm:p-4 flex flex-col gap-2.5 lg:border-r lg:border-slate-200/80 border-b lg:border-b-0 border-slate-200/80">
        {/* Compact Zoom Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
            <span className="font-semibold text-slate-800 whitespace-nowrap">
              Tilemap 16-bit
            </span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="tabular-nums whitespace-nowrap">40×26 blocos</span>
            {zoom > 1 && (
              <>
                <span aria-hidden="true" className="text-slate-400 hidden sm:inline">·</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-slate-500 whitespace-nowrap">
                  <Move className="h-3 w-3" aria-hidden="true" />
                  Arraste para explorar
                </span>
              </>
            )}
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5"
            role="group"
            aria-label="Zoom do mapa local"
          >
            {ZOOM_LEVELS.map((lvl) => {
              const active = zoom === lvl;
              const label = lvl === 1 ? 'Ajustar' : `${String(lvl).replace('.', ',')}×`;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleZoomChange(lvl)}
                  aria-pressed={active}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? isVibrant
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
            {isPanned && (
              <button
                type="button"
                onClick={() => setPan({ x: 0, y: 0 })}
                aria-label="Centralizar mapa"
                title="Centralizar mapa"
                className="inline-flex items-center justify-center rounded-md px-1.5 py-1 text-slate-600 hover:bg-white hover:text-slate-900 transition-colors"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Viewport container with clipped pan/zoom */}
        <div
          className={`relative w-full overflow-hidden rounded-xl border border-slate-300/80 bg-[#5298DC]/20 select-none ${
            zoom > 1 ? 'cursor-grab active:cursor-grabbing touch-none' : ''
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div
            className="relative w-full aspect-[40/26] origin-center transition-transform duration-150 ease-out will-change-transform"
            style={{
              transform: `scale(${zoom}) translate(${pan.x}%, ${pan.y}%)`,
            }}
          >
            {/* 16-bit Pixel-Art Canvas (Single DOM node, offscreen cached + animated water) */}
            <canvas
              ref={canvasRef}
              width={MAP_WIDTH}
              height={MAP_HEIGHT}
              aria-hidden="true"
              className="block h-full w-full"
              style={{ imageRendering: 'pixelated' }}
            />

            {/* Accessible Interactive SVG Overlay (buildings + pins + N/S/L/O compass) */}
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="absolute inset-0 h-full w-full select-none"
              role="img"
              aria-label={`Planta detalhada em tilemap 16-bit de ${blueprint.title}`}
            >
              {/* Transparent clickable hitboxes over 16-bit buildings */}
              <g>
                {blueprint.buildings.map((bld, idx) => {
                  if (!bld.pinId) return null;
                  const active = selectedPin?.id === bld.pinId;
                  const linkedPin = blueprint.pins.find((p) => p.id === bld.pinId);
                  return (
                    <rect
                      key={`hit-bld-${idx}`}
                      x={bld.x - 1}
                      y={bld.y - 1}
                      width={bld.w + 2}
                      height={bld.h + 2}
                      rx="3"
                      fill="transparent"
                      stroke={active ? '#DC2626' : 'transparent'}
                      strokeWidth={active ? 2.5 : 0}
                      strokeDasharray={active ? '4 2' : undefined}
                      role="button"
                      tabIndex={-1}
                      aria-label={linkedPin ? `Selecionar ${linkedPin.name}` : 'Selecionar prédio'}
                      onClick={() => onSelectPin(bld.pinId!)}
                      className="cursor-pointer hover:stroke-white/80 hover:stroke-2 focus:outline-none"
                    />
                  );
                })}
              </g>

              {/* 4-point edge cardinal markers (N / S / L / O) */}
              <g fontSize="9.5" fontWeight="800" fill="#1E293B" className="pointer-events-none">
                <text
                  x="320"
                  y="13"
                  textAnchor="middle"
                  fill="#B91C1C"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  N · Norte
                </text>
                <text
                  x="320"
                  y="409"
                  textAnchor="middle"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  S · Sul
                </text>
                <text
                  x="13"
                  y="208"
                  textAnchor="middle"
                  transform="rotate(-90 13 208)"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  O · Oeste
                </text>
                <text
                  x="627"
                  y="208"
                  textAnchor="middle"
                  transform="rotate(90 627 208)"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  L · Leste
                </text>
              </g>

              {/* Interactive Accessible Pins */}
              <g>
                {blueprint.pins.map((pin) => {
                  const isSelected = selectedPin?.id === pin.id;
                  const tone = PIN_STYLE[pin.kind];
                  const labelPos = getPinLabelProps(pin);

                  return (
                    <g
                      key={pin.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${pin.name} (${BLUEPRINT_KIND_LABEL[pin.kind]})`}
                      onClick={() => onSelectPin(pin.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectPin(pin.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {/* Accessible touch target */}
                      <circle cx={pin.x} cy={pin.y} r="19" fill="transparent" />

                      {/* Selection ring */}
                      {isSelected && (
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r="15.5"
                          fill="#FFFFFF"
                          fillOpacity="0.45"
                          stroke="#DC2626"
                          strokeWidth="2.4"
                          strokeDasharray="3 2"
                        />
                      )}

                      {/* Distinct geometric marker shape per category */}
                      {pin.kind === 'cave' ? (
                        <polygon
                          points={`${pin.x},${pin.y - 10} ${pin.x + 10},${pin.y} ${pin.x},${pin.y + 10} ${pin.x - 10},${pin.y}`}
                          fill={isSelected ? '#312E81' : tone.fill}
                          stroke={isSelected ? '#0F172A' : tone.stroke}
                          strokeWidth={isSelected ? 2.4 : 1.9}
                        />
                      ) : pin.kind === 'gym' || pin.kind === 'landmark' ? (
                        <rect
                          x={pin.x - 9.5}
                          y={pin.y - 9.5}
                          width="19"
                          height="19"
                          rx="4"
                          fill={isSelected ? '#0F172A' : tone.fill}
                          stroke={isSelected ? '#DC2626' : tone.stroke}
                          strokeWidth={isSelected ? 2.4 : 1.9}
                        />
                      ) : pin.kind === 'exit' ? (
                        <rect
                          x={pin.x - 10}
                          y={pin.y - 10}
                          width="20"
                          height="20"
                          rx="10"
                          fill={isSelected ? '#DC2626' : tone.fill}
                          stroke={isSelected ? '#0F172A' : tone.stroke}
                          strokeWidth={isSelected ? 2.4 : 1.8}
                        />
                      ) : (
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r="10"
                          fill={isSelected ? '#0F172A' : tone.fill}
                          stroke={isSelected ? '#DC2626' : tone.stroke}
                          strokeWidth={isSelected ? 2.4 : 1.9}
                        />
                      )}

                      <text
                        x={pin.x}
                        y={pin.y + 3.5}
                        textAnchor="middle"
                        fontSize={pin.kind === 'cave' ? '8.5' : '9.5'}
                        fontWeight="800"
                        fill={isSelected ? '#FFFFFF' : tone.text}
                      >
                        {tone.glyph}
                      </text>

                      <text
                        x={labelPos.x}
                        y={labelPos.y}
                        textAnchor={labelPos.textAnchor}
                        fontSize={isSelected ? '10.6' : '9.6'}
                        fontWeight={isSelected ? '800' : '700'}
                        fill={isSelected ? '#0F172A' : '#1E293B'}
                        stroke="#FFFFFF"
                        strokeWidth="3.5"
                        paintOrder="stroke"
                      >
                        {pin.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>

        {/* Orientation strip + explicit legend */}
        <div className="space-y-1.5 px-1">
          <p className="text-xs text-slate-600 leading-relaxed flex items-start gap-1.5">
            <Compass
              className="h-3.5 w-3.5 text-red-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{blueprint.orientation}</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1">
              <strong className="font-mono text-red-700">+</strong> Cura
            </span>
            <span className="inline-flex items-center gap-1">
              <strong className="font-mono text-blue-700">M</strong> Mart
            </span>
            <span className="inline-flex items-center gap-1">
              <strong className="font-mono text-amber-800">G</strong> Ginásio
            </span>
            <span className="inline-flex items-center gap-1">
              <strong className="font-mono text-indigo-700">◆</strong> Caverna / Porto
            </span>
            <span className="inline-flex items-center gap-1">
              <strong className="font-mono text-orange-700">★</strong> Item / NPC
            </span>
            <span className="inline-flex items-center gap-1">
              <strong className="font-mono text-lime-700">×</strong> Arbusto Cut
            </span>
            <span className="inline-flex items-center gap-1">
              <strong className="font-mono text-slate-900">→</strong> Saída
            </span>
            <span className="text-slate-400">·</span>
            <span className="font-semibold text-slate-700">
              N Norte · S Sul · L Leste · O Oeste
            </span>
          </div>
        </div>
      </div>

      {/* Inspector Deck */}
      <aside
        aria-label={`Pontos de ${blueprint.title}`}
        className="lg:col-span-4 p-4 sm:p-5 bg-white flex flex-col justify-between gap-4"
      >
        <div className="space-y-4">
          {selectedPin && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                <MapPin
                  className="h-3.5 w-3.5 text-red-600 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-semibold text-slate-700">
                  {BLUEPRINT_KIND_LABEL[selectedPin.kind]}
                </span>
              </div>
              <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {selectedPin.name}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">
                {selectedPin.description}
              </p>

              {(selectedPin.versionNote?.frlg || selectedPin.versionNote?.rby) && (
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/75 px-3 py-2 text-xs leading-relaxed text-slate-700">
                  <span className="font-semibold text-slate-900">
                    Nota ({isFrlg ? 'FRLG' : 'RBY'}):{' '}
                  </span>
                  {isFrlg
                    ? selectedPin.versionNote?.frlg || selectedPin.versionNote?.rby
                    : selectedPin.versionNote?.rby || selectedPin.versionNote?.frlg}
                </div>
              )}

              {targetBlueprint && (
                <button
                  type="button"
                  onClick={() =>
                    onJumpToBlueprint(
                      targetBlueprint.nodeId,
                      selectedPin.targetPinId
                    )
                  }
                  className={
                    isVibrant
                      ? 'inline-flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-slate-900 bg-red-700 px-3.5 py-2 text-xs font-bold text-white shadow-[0_2px_0_0_#0F172A] hover:bg-red-800 transition-colors'
                      : 'inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700 transition-colors'
                  }
                >
                  <span>Ir para planta de {targetBlueprint.title.split(' (')[0]}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              )}

              {!targetBlueprint && selectedPin.regionNodeId && (
                <button
                  type="button"
                  onClick={() => onFocusRegionNode(selectedPin.regionNodeId!)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
                >
                  <span>Mostrar destino na região</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {/* Quick clickable list of all local points */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <p className="text-[11px] font-semibold text-slate-500">
              Pontos deste local ({blueprint.pins.length}):
            </p>
            <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
              {blueprint.pins.map((pin) => {
                const active = selectedPin?.id === pin.id;
                const tone = PIN_STYLE[pin.kind];
                return (
                  <button
                    key={`list-${pin.id}`}
                    type="button"
                    onClick={() => onSelectPin(pin.id)}
                    aria-pressed={active}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                      active
                        ? 'bg-red-50 text-red-900 font-semibold border border-red-200/80'
                        : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span
                        className="inline-flex h-4 w-4 items-center justify-center rounded-sm text-[10px] font-mono font-bold shrink-0"
                        style={{
                          backgroundColor: tone.fill,
                          color: tone.text,
                          border: `1px solid ${tone.stroke}`,
                        }}
                        aria-hidden="true"
                      >
                        {tone.glyph}
                      </span>
                      <span className="truncate">{pin.shortLabel}</span>
                    </span>
                    <span className="text-[10px] text-slate-400 shrink-0">
                      {pin.targetBlueprintId ? '↗' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
