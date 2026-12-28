'use client';

/**
 * Planta local clean ("Ver planta do local").
 *
 * Renderiza um `LocalBlueprint` (dados em `data/local-maps/`) como SVG leve:
 * sem imagens, sem canvas e sem animação. O desenho é esquemático e original;
 * os nomes reais dos lugares aparecem só para identificação no guia.
 * Substitui o antigo renderizador em tilemap (`lib/tilemap16`).
 */

import { useMemo, useState } from 'react';
import { Compass } from 'lucide-react';
import MapZoomViewport from '@/components/MapZoomViewport';
import { isFrlgGame } from '@/data/games';
import {
  BLUEPRINT_KIND_LABEL,
  BLUEPRINT_VIEWBOX,
  type BlueprintBuilding,
  type BlueprintPath,
  type BuildingStyle,
  type LocalBlueprint,
} from '@/data/local-maps';

interface LocalMapViewProps {
  blueprint: LocalBlueprint;
  activeGameId: string;
  /** Pin destacado ao abrir (ex.: o lugar da missão atual) */
  initialPinId?: string;
}

const ROOF_BY_STYLE: Record<BuildingStyle, string> = {
  center: '#E4573D',
  mart: '#6FA8D8',
  gym: '#D9B36C',
  house: '#C9CE9E',
  lab: '#A8C3A0',
  museum: '#CBB8A6',
  dept: '#8E7CC3',
  mansion: '#C9CE9E',
  casino: '#F2C879',
  tower: '#B8A6C9',
  silph: '#9FB6C9',
  dojo: '#D9A36C',
  gate: '#C9CE9E',
  cave_mouth: '#9A8F7D',
  ship: '#7FA8B8',
};

const ZONE_FILL: Record<string, string> = {
  ground: '#D8EAC2',
  plaza: '#E4EFD2',
  water: '#7FC4E8',
  grass: '#BFDCA6',
  mountain: '#D8CFBE',
  sand: '#F0E2BC',
  forest: '#A9CC8E',
  dock: '#D9C4A3',
  cave_floor: '#CFC8BA',
};

const PATH_COLOR: Record<NonNullable<BlueprintPath['kind']>, string> = {
  backdoor: '#D92315',
  cut: '#35734A',
  surf: '#1D5E86',
  trail: '#5B6675',
};

function pointsToString(points: [number, number][]): string {
  return points.map(([x, y]) => `${x},${y}`).join(' ');
}

/** Pseudoaleatório determinístico: decoração igual em todo render, sem custo de dados. */
function seeded(seed: number): () => number {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

const FLOWER_COLORS = ['#E4573D', '#F28BA8', '#F6C453'];

function Flowers({ x, y, w, h, seed }: { x: number; y: number; w: number; h: number; seed: number }) {
  const rand = seeded(seed);
  const dots = Array.from({ length: 14 }, (_, i) => ({
    cx: x + 6 + rand() * Math.max(w - 12, 1),
    cy: y + 6 + rand() * Math.max(h - 12, 1),
    fill: FLOWER_COLORS[i % FLOWER_COLORS.length],
  }));
  return (
    <g aria-hidden="true">
      {dots.map((dot, i) => (
        <circle key={i} cx={dot.cx} cy={dot.cy} r={2.1} fill={dot.fill} />
      ))}
    </g>
  );
}

function BuildingShape({
  building,
  selected,
  onSelect,
}: {
  building: BlueprintBuilding;
  selected: boolean;
  onSelect?: () => void;
}) {
  const { x, y, w, h } = building;
  const roofH = Math.round(h * 0.52);
  const roof = building.roof ?? ROOF_BY_STYLE[building.style];
  const lines = building.tag ? building.tag.split('\n') : [];
  const longestLine = Math.max(1, ...lines.map((l) => l.length));
  const fontSize = Math.min(w < 60 ? 7 : 8.5, (w - 6) / (longestLine * 0.62));
  const cols = Math.max(2, Math.floor(w / 26));
  const rows = Math.min(2, Math.max(1, Math.floor((h - roofH - 16) / 15)));
  const windows = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wx = x + 7 + c * ((w - 22) / Math.max(cols - 1, 1));
      const wy = y + roofH + 6 + r * 15;
      if (r === rows - 1 && Math.abs(wx + 4 - (x + w / 2)) < 11) continue; // porta
      windows.push(
        <rect
          key={`${r}-${c}`}
          x={wx}
          y={wy}
          width={8}
          height={8}
          rx={2}
          fill="#BFE0F2"
          stroke="#8FB8CC"
          strokeWidth={0.8}
        />
      );
    }
  }
  const hasAwning = ['center', 'mart', 'casino', 'dept'].includes(building.style);
  return (
    <g
      onClick={onSelect}
      className={onSelect ? 'cursor-pointer' : undefined}
      role={onSelect ? 'button' : undefined}
    >
      <rect x={x + 2} y={y + 3} width={w} height={h} rx={5} fill="#141A24" opacity={0.14} />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={5}
        fill="#FFFFFF"
        stroke={selected ? '#D92315' : '#B9B2A0'}
        strokeWidth={selected ? 2.2 : 1}
      />
      <path
        d={`M ${x} ${y + 5} Q ${x} ${y} ${x + 5} ${y} L ${x + w - 5} ${y} Q ${x + w} ${y} ${x + w} ${y + 5} L ${x + w} ${y + roofH} L ${x} ${y + roofH} Z`}
        fill={roof}
      />
      {lines.map((line, i) => (
        <text
          key={i}
          x={x + w / 2}
          y={y + roofH / 2 + (i - (lines.length - 1) / 2) * (fontSize + 2)}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={fontSize}
          fontWeight={700}
          fill={building.style === 'dept' || building.style === 'center' ? '#FFFFFF' : '#141A24'}
        >
          {line}
        </text>
      ))}
      {windows}
      {hasAwning && (
        <rect x={x + w / 2 - 13} y={y + h - 19} width={26} height={5} rx={2.5} fill={roof} />
      )}
      <rect
        x={x + w / 2 - 5}
        y={y + h - 15}
        width={10}
        height={15}
        rx={2}
        fill="#8A6B4F"
        stroke="#6E543C"
        strokeWidth={0.8}
      />
    </g>
  );
}

export default function LocalMapView({
  blueprint,
  activeGameId,
  initialPinId,
}: LocalMapViewProps) {
  const [selectedPinId, setSelectedPinId] = useState<string>(
    initialPinId ?? blueprint.defaultPinId
  );
  const selectedPin = useMemo(
    () => blueprint.pins.find((p) => p.id === selectedPinId) ?? blueprint.pins[0],
    [blueprint, selectedPinId]
  );
  const versionNote = selectedPin?.versionNote
    ? isFrlgGame(activeGameId)
      ? selectedPin.versionNote.frlg
      : selectedPin.versionNote.rby
    : undefined;

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
            {blueprint.title} — planta do local
          </h3>
          <p className="text-xs text-slate-600 leading-snug">{blueprint.orientation}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 shrink-0">
          <Compass className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />N
        </span>
      </div>

      <MapZoomViewport resetKey={blueprint.nodeId} ariaLabel={`Planta de ${blueprint.title} com zoom`}>
        <svg
          viewBox={BLUEPRINT_VIEWBOX}
          className="block w-full h-auto select-none rounded-xl"
          role="img"
          aria-label={`Planta esquemática de ${blueprint.title}`}
        >
          <rect x={0} y={0} width={640} height={420} fill="#D8EAC2" />
          {Array.from({ length: 26 }, (_, i) => {
            const rand = seeded(1000 + i * 37);
            return (
              <ellipse
                key={i}
                cx={20 + rand() * 600}
                cy={16 + rand() * 388}
                rx={16 + rand() * 26}
                ry={9 + rand() * 13}
                fill="#BFDCA6"
                opacity={0.4}
              />
            );
          })}

          {blueprint.zones.map((zone, i) => (
            <g key={i}>
              <rect
                x={zone.x}
                y={zone.y}
                width={zone.w}
                height={zone.h}
                rx={zone.rx ?? 6}
                fill={ZONE_FILL[zone.kind] ?? '#D8EAC2'}
                stroke={zone.kind === 'water' ? '#4A9BCB' : 'none'}
                strokeWidth={1}
              />
              {zone.kind === 'water' &&
                [0.35, 0.65].map((t) => (
                  <polyline
                    key={t}
                    points={Array.from({ length: 7 }, (_, i) =>
                      `${zone.x + 8 + i * ((zone.w - 16) / 6)},${zone.y + zone.h * t + (i % 2 ? 2.5 : -2.5)}`
                    ).join(' ')}
                    fill="none"
                    stroke="#DFF2FC"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                  />
                ))}
              {(zone.kind === 'grass' || zone.kind === 'plaza') && (
                <Flowers x={zone.x} y={zone.y} w={zone.w} h={zone.h} seed={zone.x * 3 + zone.y * 7} />
              )}
              {zone.label?.toLowerCase().includes('fonte') && (
                <g aria-hidden="true">
                  <circle cx={zone.x + zone.w / 2} cy={zone.y + zone.h / 2 - 4} r={15} fill="#EFE9D8" stroke="#C9BFA3" strokeWidth={1.4} />
                  <circle cx={zone.x + zone.w / 2} cy={zone.y + zone.h / 2 - 4} r={11} fill="#7FC4E8" stroke="#4A9BCB" strokeWidth={1.2} />
                  <circle cx={zone.x + zone.w / 2} cy={zone.y + zone.h / 2 - 4} r={4} fill="#DFF2FC" />
                  <line x1={zone.x + zone.w / 2} y1={zone.y + zone.h / 2 - 4} x2={zone.x + zone.w / 2} y2={zone.y + zone.h / 2 - 15} stroke="#4A9BCB" strokeWidth={1.8} strokeLinecap="round" />
                </g>
              )}
              {zone.label && (
                <text
                  x={zone.x + zone.w / 2}
                  y={zone.label.toLowerCase().includes('fonte') ? zone.y + zone.h - 8 : zone.y + zone.h / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={9}
                  fontWeight={700}
                  fill={zone.kind === 'water' ? '#1D5E86' : '#5E8A4C'}
                >
                  {zone.label}
                </text>
              )}
            </g>
          ))}

          {blueprint.roads.map((road, i) => (
            <g key={i}>
              <polyline
                points={pointsToString(road.points)}
                fill="none"
                stroke="#D9D5C9"
                strokeWidth={(road.width ?? 22) + 2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points={pointsToString(road.points)}
                fill="none"
                stroke={road.kind === 'dirt' ? '#EFE9D8' : '#FFFFFF'}
                strokeWidth={road.width ?? 22}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {road.kind !== 'dirt' && (
                <polyline
                  points={pointsToString(road.points)}
                  fill="none"
                  stroke="#CFC9B8"
                  strokeWidth={1.6}
                  strokeDasharray="9 8"
                  strokeLinecap="round"
                />
              )}
              {road.label && (
                <text
                  x={(road.labelAt ?? road.points[0])[0]}
                  y={(road.labelAt ?? road.points[0])[1] - 7}
                  textAnchor="middle"
                  fontSize={9}
                  fill="#5B6675"
                  stroke="#FFFFFF"
                  strokeWidth={2.5}
                  paintOrder="stroke"
                >
                  {road.label}
                </text>
              )}
            </g>
          ))}

          {(blueprint.fences ?? []).map((fence, i) => (
            <line
              key={i}
              x1={fence.x1}
              y1={fence.y1}
              x2={fence.x2}
              y2={fence.y2}
              stroke="#35734A"
              strokeWidth={3.4}
              strokeDasharray="7 4"
              strokeLinecap="round"
            />
          ))}

          {(blueprint.trees ?? []).flatMap((cluster, ci) =>
            cluster.points.map(([tx, ty], ti) => (
              <g key={`${ci}-${ti}`}>
                <circle cx={tx} cy={ty + 2} r={11} fill="#35734A" />
                <circle cx={tx - 5} cy={ty - 3} r={8} fill="#4E9B5F" />
                <circle cx={tx + 5} cy={ty - 3} r={8} fill="#4E9B5F" />
                <circle cx={tx} cy={ty - 7} r={8.5} fill="#79BE7E" />
              </g>
            ))
          )}

          {blueprint.buildings.map((building, i) => (
            <BuildingShape
              key={i}
              building={building}
              selected={building.pinId === selectedPinId}
              onSelect={
                building.pinId ? () => setSelectedPinId(building.pinId as string) : undefined
              }
            />
          ))}

          {(blueprint.paths ?? []).map((path, i) => {
            const color = PATH_COLOR[path.kind ?? 'trail'];
            const mid = path.points[Math.floor(path.points.length / 2)];
            const [lx, ly] = path.labelAt ?? mid;
            return (
              <g key={i}>
                <polyline
                  points={pointsToString(path.points)}
                  fill="none"
                  stroke={color}
                  strokeWidth={2.4}
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {path.label && (
                  <g>
                    <rect
                      x={lx - path.label.length * 3.1 - 7}
                      y={ly - 8}
                      width={path.label.length * 6.2 + 14}
                      height={16}
                      rx={8}
                      fill="#FFFFFF"
                      stroke={color}
                      strokeWidth={1}
                    />
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={9}
                      fontWeight={700}
                      fill={color}
                    >
                      {path.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {blueprint.pins
            .filter((pin) => !blueprint.buildings.some((b) => b.pinId === pin.id && b.tag))
            .map((pin, i) => {
            const selected = pin.id === selectedPinId;
            const labelX =
              pin.labelPos === 'left' ? pin.x - 13 : pin.labelPos === 'right' ? pin.x + 13 : pin.x;
            const labelY =
              pin.labelPos === 'top' ? pin.y - 14 : pin.labelPos === 'bottom' ? pin.y + 20 : pin.y + 3;
            const anchor =
              pin.labelPos === 'left' ? 'end' : pin.labelPos === 'right' ? 'start' : 'middle';
            return (
              <g
                key={pin.id}
                onClick={() => setSelectedPinId(pin.id)}
                className="cursor-pointer"
                role="button"
                aria-label={pin.name}
              >
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={selected ? 11 : 9}
                  fill={pin.kind === 'exit' ? '#141A24' : '#D92315'}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
                <text
                  x={pin.x}
                  y={pin.y + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={9}
                  fontWeight={800}
                  fill="#FFFFFF"
                >
                  {pin.kind === 'exit' ? (pin.x < 320 ? '←' : '→') : i + 1}
                </text>
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor={anchor}
                  fontSize={9.5}
                  fontWeight={selected ? 800 : 600}
                  fill="#141A24"
                  stroke="#F7F5EF"
                  strokeWidth={2.5}
                  paintOrder="stroke"
                >
                  {pin.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </MapZoomViewport>

      {selectedPin && (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/75 px-3.5 py-2.5 space-y-1">
          <p className="text-xs font-bold text-slate-900">
            {selectedPin.name}{' '}
            <span className="font-semibold text-slate-500">
              · {BLUEPRINT_KIND_LABEL[selectedPin.kind]}
            </span>
          </p>
          <p className="text-xs leading-relaxed text-slate-700">{selectedPin.description}</p>
          {versionNote && (
            <p className="text-xs leading-relaxed text-slate-700">
              <span className="font-semibold text-slate-900">
                {isFrlgGame(activeGameId) ? 'FireRed/LeafGreen: ' : 'Red/Blue/Yellow: '}
              </span>
              {versionNote}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
