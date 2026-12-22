/**
 * [DESATIVADO / NÃO UTILIZADO NO MOMENTO]
 * Usado apenas por `KantoLocalBlueprintView`, que foi desconectado da rota de detonado
 * para manter apenas o mapa esquemático com a rota do capítulo. Mantido para eventual uso futuro.
 *
 * Declarative LocalBlueprint -> 16-bit Tilemap Scene Rasterizer
 * Converts any Kanto LocalBlueprint into a 40×26 tile grid (640×416 px) with:
 *   - 4-neighbor autotile borders (grass↔dirt, water↔sand/land, cliffs, docks)
 *   - Automatic biome storytelling props (flowers, rocks, lanterns, signs, benches, barrels, item chests)
 *   - Single-pass offscreen static canvas cache + ultra-fast water/lantern animation overlay
 */

import type { LocalBlueprint, BlueprintBuilding } from '@/data/kanto-blueprints';
import {
  TILE,
  TerrainKind,
  PropKind,
  TreeKind,
  hash2D,
  drawGrassTile,
  drawForestTile,
  drawTallGrassTile,
  drawCobbleTile,
  drawDirtTile,
  drawSandTile,
  drawWaterTile,
  drawDockTile,
  drawCaveFloorTile,
  drawMountainCliffTile,
  drawStoneStairs,
  drawFenceSegment,
  drawTree16,
  drawProp16,
  drawBuilding16,
  BuildingDrawSpec,
} from './atlas';

export const GRID_COLS = 40;
export const GRID_ROWS = 26;
export const MAP_WIDTH = GRID_COLS * TILE; // 640
export const MAP_HEIGHT = GRID_ROWS * TILE; // 416

const URBAN_BRICK_TOWNS = new Set(['celadon', 'saffron', 'cerulean', 'vermilion', 'fuchsia']);

export interface PlacedProp {
  x: number;
  y: number;
  kind: PropKind;
}

export interface PlacedTree {
  x: number;
  y: number;
  kind: TreeKind;
  scale: number;
}

export interface TileCoord {
  tx: number;
  ty: number;
}

export interface TilemapScene {
  nodeId: string;
  backdrop: LocalBlueprint['backdrop'];
  terrain: TerrainKind[][]; // [ty][tx]
  stairs: TileCoord[];
  waterTiles: TileCoord[];
  lanterns: { x: number; y: number }[];
  props: PlacedProp[];
  trees: PlacedTree[];
  buildings: BuildingDrawSpec[];
  fences: NonNullable<LocalBlueprint['fences']>;
  zoneLabels: { x: number; y: number; text: string; kind: TerrainKind }[];
}

function backdropToTerrain(backdrop: LocalBlueprint['backdrop']): TerrainKind {
  switch (backdrop) {
    case 'coastal':
      return 'water';
    case 'cavern':
    case 'mountain':
      return 'mountain';
    case 'urban':
      return 'forest';
    case 'meadow':
    default:
      return 'grass';
  }
}

function zoneKindToTerrain(
  kind: LocalBlueprint['zones'][number]['kind']
): TerrainKind {
  switch (kind) {
    case 'ground':
      return 'grass';
    case 'grass':
      return 'tall_grass';
    case 'plaza':
      return 'cobble';
    case 'water':
      return 'water';
    case 'sand':
      return 'sand';
    case 'dock':
      return 'dock';
    case 'mountain':
      return 'mountain';
    case 'cave_floor':
      return 'cave_floor';
    case 'forest':
      return 'forest';
    default:
      return 'grass';
  }
}

function fillRectTiles(
  grid: TerrainKind[][],
  x: number,
  y: number,
  w: number,
  h: number,
  kind: TerrainKind
) {
  const c0 = Math.max(0, Math.floor(x / TILE));
  const r0 = Math.max(0, Math.floor(y / TILE));
  const c1 = Math.min(GRID_COLS - 1, Math.floor((x + w - 1) / TILE));
  const r1 = Math.min(GRID_ROWS - 1, Math.floor((y + h - 1) / TILE));
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      grid[r][c] = kind;
    }
  }
}

function paintRoadSegment(
  grid: TerrainKind[][],
  stairs: TileCoord[],
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  kind: TerrainKind,
  halfWidthTiles: number
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.max(Math.hypot(dx, dy), 1);
  const steps = Math.ceil(dist / 6);

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const px = x1 + dx * t;
    const py = y1 + dy * t;
    const tc = Math.floor(px / TILE);
    const tr = Math.floor(py / TILE);

    for (let dr = -halfWidthTiles; dr <= halfWidthTiles; dr++) {
      for (let dc = -halfWidthTiles; dc <= halfWidthTiles; dc++) {
        const c = tc + dc;
        const r = tr + dr;
        if (c < 0 || c >= GRID_COLS || r < 0 || r >= GRID_ROWS) continue;
        // Keep vertical piers / docks intact instead of overwriting wood planks with roads
        if (grid[r][c] === 'dock' && kind !== 'water') continue;
        if (kind === 'water' && (grid[r][c] === 'water' || grid[r][c] === 'sand')) continue;

        // Detect crossing a south-facing mountain/cliff edge to drop stone stairs automatically
        if (
          grid[r][c] === 'mountain' &&
          r + 1 < GRID_ROWS &&
          grid[r + 1][c] !== 'mountain' &&
          kind !== 'water'
        ) {
          stairs.push({ tx: c, ty: r });
          continue;
        }
        grid[r][c] = kind;
      }
    }
  }
}

function isRectBlockedByBuildings(
  x: number,
  y: number,
  buildings: BlueprintBuilding[],
  pad = 8
): boolean {
  for (const b of buildings) {
    if (
      x >= b.x - pad &&
      x <= b.x + b.w + pad &&
      y >= b.y - pad &&
      y <= b.y + b.h + pad
    ) {
      return true;
    }
  }
  return false;
}

function isNearPin(
  x: number,
  y: number,
  pins: LocalBlueprint['pins'],
  minDist = 18
): boolean {
  for (const p of pins) {
    if (Math.hypot(x - p.x, y - p.y) < minDist) return true;
  }
  return false;
}

/**
 * Compile a declarative LocalBlueprint into a rich 16-bit TilemapScene.
 */
export function buildTilemapScene(bp: LocalBlueprint): TilemapScene {
  const base = backdropToTerrain(bp.backdrop);
  const terrain: TerrainKind[][] = Array.from({ length: GRID_ROWS }, () =>
    Array.from({ length: GRID_COLS }, () => base)
  );
  const stairs: TileCoord[] = [];
  const zoneLabels: TilemapScene['zoneLabels'] = [];

  // 1. Rasterize zones in order (later zones layer naturally on top)
  for (const z of bp.zones) {
    const tk = zoneKindToTerrain(z.kind);
    fillRectTiles(terrain, z.x, z.y, z.w, z.h, tk);
    if (z.label) {
      zoneLabels.push({
        x: z.x + 10,
        y: z.y + z.h - 10,
        text: z.label,
        kind: tk,
      });
    }
  }

  // 2. Rasterize roads & paths onto tile grid with natural width
  for (const road of bp.roads) {
    const roadTerrain: TerrainKind =
      road.kind === 'water_path'
        ? 'water'
        : road.kind === 'paved' || road.kind === 'bridge'
          ? 'cobble'
          : road.kind === 'tunnel'
            ? 'cave_floor'
            : 'dirt';
    const halfW = (road.width ?? 22) >= 28 ? 1 : 0;
    for (let i = 0; i < road.points.length - 1; i++) {
      const [x1, y1] = road.points[i];
      const [x2, y2] = road.points[i + 1];
      paintRoadSegment(terrain, stairs, x1, y1, x2, y2, roadTerrain, halfW);
    }
  }

  // Ensure cave towns keep a clean perimeter frame of solid rock wall
  const useBrick = URBAN_BRICK_TOWNS.has(bp.nodeId);
  const buildings: BuildingDrawSpec[] = bp.buildings.map((b, idx) => {
    const style =
      b.style === 'house' && useBrick && idx % 2 === 1
        ? 'brick_house'
        : b.style;
    return {
      x: b.x,
      y: b.y,
      w: b.w,
      h: b.h,
      style,
      tag: b.tag,
    };
  });

  // 3. Collect trees
  const trees: PlacedTree[] = [];
  if (bp.trees) {
    for (const cluster of bp.trees) {
      for (const [x, y] of cluster.points) {
        trees.push({
          x,
          y,
          kind: cluster.kind ?? 'round',
          scale: cluster.scale ?? 1,
        });
      }
    }
  }

  // 4. Deterministic world props (flowers, rocks, bushes, signs, lanterns, barrels, benches, item chests)
  const props: PlacedProp[] = [];
  const lanterns: { x: number; y: number }[] = [];
  const propKeys = new Set<string>();
  const addProp = (x: number, y: number, kind: PropKind) => {
    const gx = Math.round(x / 12);
    const gy = Math.round(y / 12);
    const k = `${gx}:${gy}`;
    if (propKeys.has(k)) return;
    if (x < 28 || x > MAP_WIDTH - 28 || y < 28 || y > MAP_HEIGHT - 24) return;
    propKeys.add(k);
    props.push({ x: Math.round(x), y: Math.round(y), kind });
    if (kind === 'lantern') {
      lanterns.push({ x: Math.round(x), y: Math.round(y) });
    }
  };

  // Pin-tied iconic props: neutral treasure chests for items, thorny Cut shrubs, directional signs
  for (const pin of bp.pins) {
    if (pin.kind === 'item' && !isRectBlockedByBuildings(pin.x, pin.y, bp.buildings, 2)) {
      addProp(pin.x, pin.y - 2, 'item_chest');
    } else if (pin.kind === 'cut') {
      addProp(pin.x, pin.y - 2, 'cut_shrub');
    } else if (pin.kind === 'exit') {
      const sx = pin.x < 90 ? pin.x + 24 : pin.x > 550 ? pin.x - 24 : pin.x - 22;
      const sy = pin.y < 60 ? pin.y + 18 : pin.y > 360 ? pin.y - 18 : pin.y + 18;
      if (!isRectBlockedByBuildings(sx, sy, bp.buildings, 6)) {
        addProp(sx, sy, pin.x > 320 ? 'sign_arrow' : 'sign_board');
      }
    }
  }

  // Building-adjacent flavor props (mailbox by houses, lantern by Gyms/Centers, barrels by docks/ships)
  for (const b of bp.buildings) {
    if (b.style === 'center' || b.style === 'gym' || b.style === 'tower' || b.style === 'silph') {
      const lx = b.x - 10;
      const ly = b.y + b.h - 4;
      if (!isNearPin(lx, ly, bp.pins, 12)) addProp(lx, ly, 'lantern');
      const rx = b.x + b.w + 10;
      if (!isNearPin(rx, ly, bp.pins, 12)) addProp(rx, ly, 'lantern');
    } else if (b.style === 'house' && b.x > 60) {
      const mx = b.x - 10;
      const my = b.y + b.h - 3;
      if (!isNearPin(mx, my, bp.pins, 14)) addProp(mx, my, 'mailbox');
    } else if (b.style === 'ship') {
      // Barrels on the wooden dock above ship
      addProp(b.x + 12, b.y - 22, 'barrel');
      addProp(b.x + 26, b.y - 22, 'barrel');
    }
  }

  // Scatter natural flowers, bushes & rocks cleanly on unused grass/cave tiles
  const flowerPalette: PropKind[] = [
    'flower_red',
    'flower_blue',
    'flower_yellow',
    'flower_white',
  ];
  for (let r = 2; r < GRID_ROWS - 2; r++) {
    for (let c = 2; c < GRID_COLS - 2; c++) {
      const tk = terrain[r][c];
      const cx = c * TILE + 8;
      const cy = r * TILE + 8;
      const h = hash2D(c, r, bp.nodeId.length * 13 + 7);
      if (isRectBlockedByBuildings(cx, cy, bp.buildings, 12)) continue;
      if (isNearPin(cx, cy, bp.pins, 22)) continue;
      if (trees.some((t) => Math.hypot(t.x - cx, t.y - cy) < 22)) continue;

      if (tk === 'grass' && h > 0.905) {
        addProp(cx, cy, flowerPalette[Math.floor((h * 100) % flowerPalette.length)]);
      } else if (tk === 'grass' && h < 0.03) {
        addProp(cx, cy, 'bush');
      } else if (tk === 'cave_floor' && h > 0.935) {
        addProp(cx, cy, h > 0.965 ? 'rock_big' : 'rock_small');
      } else if (tk === 'cobble' && h > 0.982) {
        addProp(cx, cy, 'bench');
      } else if (tk === 'sand' && h > 0.965) {
        addProp(cx, cy, 'rock_small');
      }
    }
  }

  // 5. Index water tiles for ultra-fast animation redraws
  const waterTiles: TileCoord[] = [];
  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      if (terrain[r][c] === 'water') {
        waterTiles.push({ tx: c, ty: r });
      }
    }
  }

  // Deduplicate stairs
  const seenStairs = new Set<string>();
  const uniqueStairs = stairs.filter((s) => {
    const k = `${s.tx}:${s.ty}`;
    if (seenStairs.has(k)) return false;
    seenStairs.add(k);
    return true;
  });

  return {
    nodeId: bp.nodeId,
    backdrop: bp.backdrop,
    terrain,
    stairs: uniqueStairs,
    waterTiles,
    lanterns,
    props,
    trees,
    buildings,
    fences: bp.fences ?? [],
    zoneLabels,
  };
}

// ---------------------------------------------------------------------------
// Static Offscreen Canvas Renderer (run once per location change!)
// ---------------------------------------------------------------------------
export function renderStaticTilemapLayer(
  ctx: CanvasRenderingContext2D,
  scene: TilemapScene
) {
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, MAP_WIDTH, MAP_HEIGHT);

  const g = scene.terrain;
  const at = (c: number, r: number): TerrainKind =>
    r >= 0 && r < GRID_ROWS && c >= 0 && c < GRID_COLS ? g[r][c] : g[Math.max(0, Math.min(GRID_ROWS - 1, r))][Math.max(0, Math.min(GRID_COLS - 1, c))];

  // 1. Base terrain grid with 4-neighbor autotiling
  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      const kind = g[r][c];
      const ox = c * TILE;
      const oy = r * TILE;

      switch (kind) {
        case 'grass':
          drawGrassTile(ctx, ox, oy, c, r);
          break;
        case 'forest':
          drawForestTile(ctx, ox, oy, c, r);
          break;
        case 'tall_grass':
          drawTallGrassTile(ctx, ox, oy, c, r);
          break;
        case 'cobble':
          drawCobbleTile(ctx, ox, oy, c, r);
          break;
        case 'sand':
          drawSandTile(ctx, ox, oy, c, r);
          break;
        case 'cave_floor':
          drawCaveFloorTile(ctx, ox, oy, c, r);
          break;
        case 'dirt': {
          const isDirtLike = (t: TerrainKind) => t === 'dirt' || t === 'cobble' || t === 'sand' || t === 'dock';
          drawDirtTile(ctx, ox, oy, c, r, {
            n: !isDirtLike(at(c, r - 1)),
            s: !isDirtLike(at(c, r + 1)),
            w: !isDirtLike(at(c - 1, r)),
            e: !isDirtLike(at(c + 1, r)),
          });
          break;
        }
        case 'water':
          drawWaterTile(ctx, ox, oy, c, r, 0, {
            n: at(c, r - 1) !== 'water',
            s: at(c, r + 1) !== 'water',
            w: at(c - 1, r) !== 'water',
            e: at(c + 1, r) !== 'water',
          });
          break;
        case 'dock':
          drawDockTile(ctx, ox, oy, c, r, {
            s: at(c, r + 1) !== 'dock',
            w: at(c - 1, r) !== 'dock',
            e: at(c + 1, r) !== 'dock',
          });
          break;
        case 'mountain':
          drawMountainCliffTile(ctx, ox, oy, c, r, at(c, r + 1) !== 'mountain');
          break;
      }
    }
  }

  // 2. Stone stairs where paths cross cliffs
  for (const s of scene.stairs) {
    drawStoneStairs(ctx, s.tx * TILE, s.ty * TILE);
  }

  // 3. Connected fences, walls & ledges
  for (const f of scene.fences) {
    drawFenceSegment(ctx, f.x1, f.y1, f.x2, f.y2, f.kind ?? 'wood');
  }

  // 4. Ground-level props (sorted by y for natural 2.5D overlap)
  const sortedProps = [...scene.props].sort((a, b) => a.y - b.y);
  for (const p of sortedProps) {
    drawProp16(ctx, p.x, p.y, p.kind);
  }

  // 5. Buildings + Trees depth-sorted together by bottom y edge
  type Drawable = { sortY: number; draw: () => void };
  const entities: Drawable[] = [];

  for (const b of scene.buildings) {
    entities.push({
      sortY: b.y + b.h,
      draw: () => drawBuilding16(ctx, b),
    });
  }
  for (const t of scene.trees) {
    entities.push({
      sortY: t.y + 8,
      draw: () => drawTree16(ctx, t.x, t.y, t.kind, t.scale),
    });
  }
  entities.sort((a, b) => a.sortY - b.sortY);
  for (const ent of entities) {
    ent.draw();
  }

  // 6. Subtle readable zone captions
  for (const lbl of scene.zoneLabels) {
    ctx.save();
    ctx.font = 'bold 9.5px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textBaseline = 'bottom';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx.strokeText(lbl.text, Math.round(lbl.x), Math.round(lbl.y));
    ctx.fillStyle = lbl.kind === 'water' ? '#1E3A8A' : lbl.kind === 'forest' ? '#14532D' : '#1E293B';
    ctx.fillText(lbl.text, Math.round(lbl.x), Math.round(lbl.y));
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// Fast Animated Overlay (only water tiles + gentle warm lantern glows!)
// ---------------------------------------------------------------------------
export function renderAnimatedWaterAndGlow(
  ctx: CanvasRenderingContext2D,
  scene: TilemapScene,
  frame: number
) {
  ctx.imageSmoothingEnabled = false;
  const g = scene.terrain;
  const at = (c: number, r: number): TerrainKind =>
    r >= 0 && r < GRID_ROWS && c >= 0 && c < GRID_COLS ? g[r][c] : 'water';

  // Redraw only animated water tiles (skipping pixels covered by ships/trees)
  const shipRects = scene.buildings.filter((b) => b.style === 'ship');
  for (const wt of scene.waterTiles) {
    const ox = wt.tx * TILE;
    const oy = wt.ty * TILE;
    const underShip = shipRects.some(
      (b) => ox + TILE > b.x && ox < b.x + b.w && oy + TILE > b.y && oy < b.y + b.h
    );
    if (underShip) continue;
    const underTree = scene.trees.some(
      (t) => ox + TILE > t.x - 14 && ox < t.x + 14 && oy + TILE > t.y - 16 && oy < t.y + 14
    );
    if (underTree) continue;

    drawWaterTile(ctx, ox, oy, wt.tx, wt.ty, frame, {
      n: at(wt.tx, wt.ty - 1) !== 'water',
      s: at(wt.tx, wt.ty + 1) !== 'water',
      w: at(wt.tx - 1, wt.ty) !== 'water',
      e: at(wt.tx + 1, wt.ty) !== 'water',
    });
  }

  // Re-draw water zone captions cleanly on top of animated waves
  for (const lbl of scene.zoneLabels) {
    if (lbl.kind !== 'water') continue;
    ctx.save();
    ctx.font = 'bold 9.5px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textBaseline = 'bottom';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.strokeText(lbl.text, Math.round(lbl.x), Math.round(lbl.y));
    ctx.fillStyle = '#1E3A8A';
    ctx.fillText(lbl.text, Math.round(lbl.x), Math.round(lbl.y));
    ctx.restore();
  }

  // Soft pulsing lantern glow halos
  if (scene.lanterns.length > 0) {
    const alpha = frame % 2 === 0 ? 0.16 : 0.24;
    ctx.save();
    for (const l of scene.lanterns) {
      ctx.fillStyle = `rgba(253, 224, 71, ${alpha})`;
      ctx.beginPath();
      ctx.arc(l.x, l.y - 2, frame % 2 === 0 ? 11 : 13, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
