import type { SchematicMap, SchematicNode } from '@/data/local-maps/schematic-types';

const COLORS: Record<SchematicNode['kind'], { fill: string; stroke: string }> = {
  place: { fill: '#FFF3D6', stroke: '#C9A227' },
  gym: { fill: '#FFF3D6', stroke: '#C9A227' },
  house: { fill: '#FFF3D6', stroke: '#C9A227' },
  center: { fill: '#FFE3E3', stroke: '#D62828' },
  special: { fill: '#FFE3E3', stroke: '#D62828' },
  mart: { fill: '#DCEEFF', stroke: '#3E7CB1' },
  exit: { fill: '#FFFFFF', stroke: '#5A6B7A' },
};

export default function SchematicLocalMap({ map, onSelect }: {
  map: SchematicMap;
  onSelect?: (node: SchematicNode) => void;
}) {
  const S = 55;
  return (
    <svg viewBox={`0 0 ${map.cols * S} ${map.rows * S}`} className="w-full h-auto" role="img" aria-label={map.name}>
      <rect width="100%" height="100%" fill="#F7F9FC" />
      {map.water?.map((w, i) => (
        <rect key={i} x={w.x * S} y={w.y * S} width={w.w * S} height={w.h * S} fill="#BFE3F2" />
      ))}
      {map.roads.map((r, i) => (
        <polyline key={i} fill="none" strokeLinejoin="round" strokeLinecap="round"
          stroke={r.focus ? '#D62828' : '#B9C4D0'} strokeWidth={r.focus ? 9 : 13}
          points={r.points.map(([x, y]) => `${x * S},${y * S}`).join(' ')} />
      ))}
      {map.nodes.map((n) => {
        const c = COLORS[n.kind];
        if (n.kind === 'exit') return (
          <g key={n.id} onClick={() => onSelect?.(n)} className="cursor-pointer">
            <circle cx={(n.x + n.w / 2) * S} cy={(n.y + n.h / 2) * S} r={13} fill={c.fill} stroke={c.stroke} strokeWidth={4} />
            <text x={(n.x + n.w / 2) * S} y={n.y * S - 8} textAnchor="middle" fontSize={21} fill="#24313F">{n.label}</text>
          </g>
        );
        return (
          <g key={n.id} onClick={() => onSelect?.(n)} className="cursor-pointer">
            <rect x={n.x * S} y={n.y * S} width={n.w * S} height={n.h * S} rx={12}
              fill={c.fill} stroke={c.stroke} strokeWidth={4} />
            <text x={(n.x + n.w / 2) * S} y={(n.y + n.h / 2) * S - (n.sub ? 8 : -8)}
              textAnchor="middle" fontSize={24} fill="#24313F">{n.label}</text>
            {n.sub && <text x={(n.x + n.w / 2) * S} y={(n.y + n.h / 2) * S + 22}
              textAnchor="middle" fontSize={19} fill="#5A6B7A">{n.sub}</text>}
          </g>
        );
      })}
    </svg>
  );
}
