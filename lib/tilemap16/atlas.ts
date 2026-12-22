/**
 * [DESATIVADO / NÃO UTILIZADO NO MOMENTO]
 * Usado apenas por `KantoLocalBlueprintView` / `rasterizer.ts`, que foram desconectados
 * da rota de detonado para manter apenas o mapa esquemático com a rota do capítulo.
 * Mantido no repositório para eventual uso futuro.
 *
 * Procedural 16-bit Pixel-Art Tile & Architecture Atlas
 * 100% original code-drawn retro RPG graphics (zero external assets, zero copyrighted sprites).
 * Base grid unit: TILE = 16 logical pixels (rendered crisp with imageSmoothingEnabled = false).
 */

export const TILE = 16;

export type TerrainKind =
  | 'grass'
  | 'tall_grass'
  | 'dirt'
  | 'cobble'
  | 'sand'
  | 'water'
  | 'dock'
  | 'mountain'
  | 'cave_floor'
  | 'forest';

export type PropKind =
  | 'flower_red'
  | 'flower_blue'
  | 'flower_yellow'
  | 'flower_white'
  | 'bush'
  | 'rock_small'
  | 'rock_big'
  | 'sign_board'
  | 'sign_arrow'
  | 'mailbox'
  | 'lantern'
  | 'bench'
  | 'barrel'
  | 'item_chest'
  | 'cut_shrub';

export type TreeKind = 'round' | 'pine' | 'palm';

/** Fast deterministic hash returning [0, 1) for stable pixel-art texture variation. */
export function hash2D(x: number, y: number, seed = 1): number {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/** Convenience rounded integer rectangle draw helper for crisp pixel art. */
function px(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

// ---------------------------------------------------------------------------
// Palette (classic sunny 16-bit RPG inspired by the user's style reference)
// ---------------------------------------------------------------------------
export const PAL = {
  // Meadow & foliage
  grassLight: '#97DC78',
  grassBase: '#78C864',
  grassMid: '#64B452',
  grassDark: '#479140',
  grassOutline: '#244A24',

  tallGrassBase: '#3A823C',
  tallGrassMid: '#55A84A',
  tallGrassLight: '#7EC860',
  tallGrassDark: '#1E4C24',

  forestBase: '#56A04C',
  forestDark: '#3A7434',
  forestLight: '#74BC60',

  // Dirt path
  dirtBase: '#D8BA7A',
  dirtLight: '#E8CE94',
  dirtDark: '#C2A05E',
  dirtEdge: '#A07C42',

  // Cobblestone road / plaza
  cobbleBase: '#98A0AA',
  cobbleLight: '#BAC2CC',
  cobbleHi: '#D4DBE4',
  cobbleDark: '#6C7580',
  cobbleMortar: '#525A64',

  // Beach sand & water
  sandBase: '#F2DA92',
  sandLight: '#FFF0BA',
  sandDark: '#D8BA66',

  waterDeep: '#3E82C6',
  waterBase: '#5298DC',
  waterLight: '#7EC0F2',
  waterFoam: '#EBF6FF',

  // Rock cliff & cave
  cliffTop: '#7AC462',
  cliffLip: '#4D8E3E',
  cliffDark: '#5C3A26',
  cliffBase: '#8E5E3E',
  cliffMid: '#A87450',
  cliffLight: '#C89268',

  caveBase: '#8A827C',
  caveDark: '#6A635E',
  caveLight: '#A89F98',
  cavePebble: '#544E4A',

  // Wood / pier / fence
  woodDark: '#58341C',
  woodBase: '#A06A34',
  woodMid: '#C88E50',
  woodLight: '#E4B476',

  // Outline ink
  ink: '#222228',
};

// ---------------------------------------------------------------------------
// Base Terrain Tile Painters (16×16 logical px)
// ---------------------------------------------------------------------------
export function drawGrassTile(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  tx: number,
  ty: number
) {
  px(ctx, ox, oy, 16, 16, PAL.grassBase);
  const h = hash2D(tx, ty, 11);

  // Subtle checkerboard pixel variation so large lawns feel alive
  if ((tx + ty) % 2 === 0) {
    px(ctx, ox, oy, 16, 16, 'rgba(255,255,255,0.035)');
  }

  // Soft grass patches
  if (h > 0.35) {
    px(ctx, ox + 2, oy + 4, 2, 1, PAL.grassLight);
    px(ctx, ox + 1, oy + 5, 1, 1, PAL.grassDark);
    px(ctx, ox + 3, oy + 5, 1, 1, PAL.grassDark);
  }
  if (h < 0.7) {
    px(ctx, ox + 10, oy + 11, 2, 1, PAL.grassLight);
    px(ctx, ox + 9, oy + 12, 1, 1, PAL.grassDark);
    px(ctx, ox + 11, oy + 12, 1, 1, PAL.grassDark);
  }
  if (h > 0.68) {
    px(ctx, ox + 11, oy + 3, 1, 2, PAL.grassDark);
    px(ctx, ox + 12, oy + 2, 1, 2, PAL.grassLight);
  }
  if (h < 0.22) {
    px(ctx, ox + 4, oy + 12, 1, 2, PAL.grassMid);
    px(ctx, ox + 5, oy + 11, 1, 2, PAL.grassLight);
  }
}

export function drawForestTile(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  tx: number,
  ty: number
) {
  px(ctx, ox, oy, 16, 16, PAL.forestBase);
  const h = hash2D(tx, ty, 17);
  if ((tx + ty) % 2 === 0) {
    px(ctx, ox + 1, oy + 1, 14, 14, 'rgba(25,58,25,0.08)');
  }
  if (h > 0.4) {
    px(ctx, ox + 3, oy + 5, 2, 1, PAL.forestLight);
    px(ctx, ox + 2, oy + 6, 3, 1, PAL.forestDark);
  }
  if (h < 0.6) {
    px(ctx, ox + 11, oy + 11, 2, 1, PAL.forestLight);
    px(ctx, ox + 10, oy + 12, 3, 1, PAL.forestDark);
  }
}

export function drawTallGrassTile(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  tx: number,
  ty: number
) {
  // Base meadow shadow under blades
  px(ctx, ox, oy, 16, 16, PAL.tallGrassDark);
  px(ctx, ox, oy, 16, 14, PAL.tallGrassBase);

  // Two staggered rows of lush 16-bit blades
  const rows = [
    { y: 1, h: 7 },
    { y: 7, h: 8 },
  ];
  for (let r = 0; r < rows.length; r++) {
    const ry = oy + rows[r].y;
    const shift = r === 1 ? 1 : 0;
    for (let i = 0; i < 4; i++) {
      const bx = ox + i * 4 + shift;
      const sway = hash2D(tx + i, ty + r, 23) > 0.5 ? 0 : 1;
      px(ctx, bx, ry + 1, 3, rows[r].h - 1, PAL.tallGrassMid);
      px(ctx, bx + sway, ry, 2, 2, PAL.tallGrassLight);
      px(ctx, bx, ry + rows[r].h - 1, 3, 1, PAL.tallGrassDark);
    }
  }
  // Subtle wild shadow rim along bottom edge
  px(ctx, ox, oy + 14, 16, 2, PAL.tallGrassDark);
}

export function drawCobbleTile(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  tx: number,
  ty: number
) {
  px(ctx, ox, oy, 16, 16, PAL.cobbleMortar);
  // Staggered rounded flagstones (4×4 grid feel)
  const stones = [
    [1, 1, 6, 6],
    [9, 1, 6, 6],
    [1, 9, 4, 6],
    [7, 9, 8, 6],
  ];
  const alt = (tx + ty) % 2 === 1;
  for (let i = 0; i < stones.length; i++) {
    const [sx, sy, sw, sh] = stones[i];
    const rx = alt ? 16 - sx - sw : sx;
    const shade = hash2D(tx + i, ty, 31);
    px(ctx, ox + rx, oy + sy, sw, sh, shade > 0.65 ? PAL.cobbleLight : PAL.cobbleBase);
    px(ctx, ox + rx, oy + sy, sw - 1, 1, PAL.cobbleHi);
    px(ctx, ox + rx, oy + sy + sh - 1, sw, 1, PAL.cobbleDark);
  }
}

export function drawDirtTile(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  tx: number,
  ty: number,
  /** 4-neighbor flags: true means neighbor is NOT dirt (draw soft rounded grass border!) */
  border: { n: boolean; s: boolean; e: boolean; w: boolean }
) {
  // Base dirt
  px(ctx, ox, oy, 16, 16, PAL.dirtBase);
  const h = hash2D(tx, ty, 43);
  if (h > 0.35) px(ctx, ox + 3, oy + 5, 2, 1, PAL.dirtLight);
  if (h < 0.65) px(ctx, ox + 10, oy + 11, 2, 1, PAL.dirtDark);
  if (h > 0.72) px(ctx, ox + 11, oy + 4, 1, 1, PAL.dirtDark);
  if (h < 0.25) px(ctx, ox + 4, oy + 12, 1, 1, PAL.dirtLight);

  // Soft 16-bit autotile borders facing grass
  if (border.n) {
    px(ctx, ox, oy, 16, 2, PAL.grassDark);
    px(ctx, ox, oy + 2, 16, 1, PAL.dirtEdge);
    px(ctx, ox, oy, 16, 1, PAL.grassBase);
  }
  if (border.s) {
    px(ctx, ox, oy + 14, 16, 2, PAL.grassBase);
    px(ctx, ox, oy + 13, 16, 1, PAL.grassDark);
    px(ctx, ox, oy + 12, 16, 1, PAL.dirtEdge);
  }
  if (border.w) {
    px(ctx, ox, oy, 2, 16, PAL.grassBase);
    px(ctx, ox + 2, oy, 1, 16, PAL.dirtEdge);
  }
  if (border.e) {
    px(ctx, ox + 14, oy, 2, 16, PAL.grassBase);
    px(ctx, ox + 13, oy, 1, 16, PAL.dirtEdge);
  }
  // Rounded pixel corners when two perpendicular sides meet grass
  if (border.n && border.w) {
    px(ctx, ox, oy, 4, 4, PAL.grassBase);
    px(ctx, ox + 3, oy + 3, 1, 1, PAL.dirtEdge);
  }
  if (border.n && border.e) {
    px(ctx, ox + 12, oy, 4, 4, PAL.grassBase);
    px(ctx, ox + 12, oy + 3, 1, 1, PAL.dirtEdge);
  }
  if (border.s && border.w) {
    px(ctx, ox, oy + 12, 4, 4, PAL.grassBase);
    px(ctx, ox + 3, oy + 12, 1, 1, PAL.dirtEdge);
  }
  if (border.s && border.e) {
    px(ctx, ox + 12, oy + 12, 4, 4, PAL.grassBase);
    px(ctx, ox + 12, oy + 12, 1, 1, PAL.dirtEdge);
  }
}

export function drawSandTile(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  tx: number,
  ty: number
) {
  px(ctx, ox, oy, 16, 16, PAL.sandBase);
  const h = hash2D(tx, ty, 59);
  if (h > 0.35) px(ctx, ox + 3, oy + 4, 2, 1, PAL.sandLight);
  if (h < 0.7) px(ctx, ox + 9, oy + 11, 2, 1, PAL.sandDark);
  if (h > 0.75) px(ctx, ox + 12, oy + 6, 1, 1, PAL.sandDark);
  if (h < 0.25) px(ctx, ox + 4, oy + 12, 2, 1, PAL.sandLight);
}

export function drawWaterTile(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  tx: number,
  ty: number,
  frame: number,
  border: { n: boolean; s: boolean; e: boolean; w: boolean }
) {
  // Smooth cohesive 16-bit coastal ocean blue (no harsh checkerboard squares)
  px(ctx, ox, oy, 16, 16, PAL.waterBase);

  // Subtle horizontal wave troughs and shimmering crests
  const shift = (frame * 3 + (ty % 2) * 5 + (tx % 3) * 2) % 16;
  const h = hash2D(tx, ty, 71);
  // Soft deep water ripple band
  px(ctx, ox + ((shift + 1) % 10), oy + 6, 5, 1, PAL.waterDeep);
  px(ctx, ox + ((shift + 7) % 10), oy + 13, 4, 1, PAL.waterDeep);
  // Bright animated wave crest
  if (h > 0.22) {
    px(ctx, ox + ((shift + 2) % 11), oy + 4, 4, 1, PAL.waterLight);
    px(ctx, ox + ((shift + 8) % 11), oy + 11, 3, 1, PAL.waterLight);
  }
  if (h > 0.78 && (frame + tx + ty) % 2 === 0) {
    px(ctx, ox + ((shift + 4) % 12), oy + 3, 2, 1, PAL.waterFoam);
  }

  // Animated shoreline foam where water meets land/sand
  const foamThick = frame % 2 === 0 ? 2 : 3;
  if (border.n) {
    px(ctx, ox, oy, 16, 1, PAL.sandDark);
    px(ctx, ox, oy + 1, 16, foamThick, PAL.waterFoam);
    px(ctx, ox, oy + 1 + foamThick, 16, 1, PAL.waterLight);
  }
  if (border.s) {
    px(ctx, ox, oy + 14, 16, 2, PAL.waterFoam);
  }
  if (border.w) {
    px(ctx, ox, oy, foamThick, 16, PAL.waterFoam);
  }
  if (border.e) {
    px(ctx, ox + 16 - foamThick, oy, foamThick, 16, PAL.waterFoam);
  }
}

export function drawDockTile(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  tx: number,
  ty: number,
  border: { s: boolean; w: boolean; e: boolean }
) {
  // Base planks
  px(ctx, ox, oy, 16, 16, PAL.woodMid);
  for (let row = 0; row < 4; row++) {
    const ry = oy + row * 4;
    px(ctx, ox, ry, 16, 1, PAL.woodLight);
    px(ctx, ox, ry + 3, 16, 1, PAL.woodDark);
    // Nail studs
    px(ctx, ox + 2, ry + 1, 1, 1, PAL.woodDark);
    px(ctx, ox + 13, ry + 1, 1, 1, PAL.woodDark);
  }
  // Wooden side rails / posts
  if (border.w) {
    px(ctx, ox, oy, 3, 16, PAL.woodBase);
    px(ctx, ox, oy, 1, 16, PAL.ink);
  }
  if (border.e) {
    px(ctx, ox + 13, oy, 3, 16, PAL.woodBase);
    px(ctx, ox + 15, oy, 1, 16, PAL.ink);
  }
  if (border.s) {
    // Vertical pilings dipping into water
    px(ctx, ox, oy + 12, 16, 4, PAL.woodBase);
    px(ctx, ox, oy + 15, 16, 1, PAL.ink);
    if (tx % 2 === 0 || border.w || border.e) {
      px(ctx, ox + 1, oy + 11, 3, 5, PAL.woodDark);
    }
  }
  void ty;
}

export function drawCaveFloorTile(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  tx: number,
  ty: number
) {
  px(ctx, ox, oy, 16, 16, PAL.caveBase);
  const h = hash2D(tx, ty, 83);
  if ((tx + ty) % 2 === 0) {
    px(ctx, ox + 1, oy + 1, 14, 14, 'rgba(0,0,0,0.05)');
  }
  if (h > 0.3) px(ctx, ox + 3, oy + 4, 2, 2, PAL.caveLight);
  if (h < 0.65) px(ctx, ox + 10, oy + 10, 3, 2, PAL.caveDark);
  if (h > 0.78) px(ctx, ox + 12, oy + 3, 2, 1, PAL.cavePebble);
  if (h < 0.18) px(ctx, ox + 3, oy + 12, 2, 1, PAL.cavePebble);
}

export function drawMountainCliffTile(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  tx: number,
  ty: number,
  isSouthEdge: boolean
) {
  if (isSouthEdge) {
    // Textured brown cliff wall facing camera (just like the reference image!)
    px(ctx, ox, oy, 16, 16, PAL.cliffBase);
    // Vertical rock facets
    for (let i = 0; i < 4; i++) {
      const rx = ox + i * 4;
      const tone = hash2D(tx + i, ty, 97) > 0.5 ? PAL.cliffMid : PAL.cliffBase;
      px(ctx, rx, oy + 3, 4, 12, tone);
      px(ctx, rx, oy + 3, 1, 12, PAL.cliffDark);
      px(ctx, rx + 2, oy + 5, 1, 4, PAL.cliffLight);
    }
    // Overhanging green grass lip
    px(ctx, ox, oy, 16, 3, PAL.cliffTop);
    px(ctx, ox, oy + 3, 16, 2, PAL.cliffLip);
    // Dark grounded base
    px(ctx, ox, oy + 14, 16, 2, PAL.cliffDark);
  } else {
    // Organic layered plateau rock (no repetitive tile-center dot grid)
    px(ctx, ox, oy, 16, 16, '#6E513F');
    const h = hash2D(tx, ty, 101);
    px(ctx, ox, oy, 16, 7, h > 0.45 ? '#7A5B48' : '#735643');
    px(ctx, ox, oy + 7, 16, 1, '#583F30');
    px(ctx, ox + (tx % 2 === 0 ? 7 : 3), oy + 8, 1, 8, '#583F30');
    if (h > 0.55) {
      px(ctx, ox + 2, oy + 2, 5, 2, '#8F6E58');
    } else {
      px(ctx, ox + 9, oy + 10, 4, 2, '#8F6E58');
    }
    if (h < 0.25) {
      px(ctx, ox + 11, oy + 3, 2, 2, '#583F30');
    }
  }
}

export function drawStoneStairs(ctx: CanvasRenderingContext2D, ox: number, oy: number) {
  px(ctx, ox, oy, 16, 16, PAL.cobbleMortar);
  for (let s = 0; s < 4; s++) {
    const sy = oy + s * 4;
    px(ctx, ox + 2, sy, 12, 3, PAL.cobbleLight);
    px(ctx, ox + 2, sy, 12, 1, PAL.cobbleHi);
    px(ctx, ox + 2, sy + 3, 12, 1, PAL.cobbleDark);
  }
  // Stone side curbs
  px(ctx, ox, oy, 2, 16, PAL.cobbleDark);
  px(ctx, ox + 14, oy, 2, 16, PAL.cobbleDark);
}

// ---------------------------------------------------------------------------
// Connected Fences & Ledges
// ---------------------------------------------------------------------------
export function drawFenceSegment(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  kind: 'wood' | 'ledge' | 'wall' = 'wood'
) {
  const horiz = Math.abs(x2 - x1) >= Math.abs(y2 - y1);
  if (kind === 'ledge') {
    // Classic 1-way jumpable brown rock ledge with grass crest
    const start = Math.min(x1, x2);
    const len = Math.max(Math.abs(x2 - x1), 16);
    const ly = Math.round(y1) - 3;
    px(ctx, start, ly + 5, len, 2, 'rgba(0,0,0,0.22)');
    px(ctx, start, ly, len, 3, PAL.cliffMid);
    px(ctx, start, ly + 3, len, 2, PAL.cliffDark);
    for (let sx = start; sx < start + len; sx += 8) {
      px(ctx, sx + 1, ly + 1, 5, 1, PAL.cliffLight);
      px(ctx, sx, ly + 2, 1, 2, PAL.ink);
    }
    return;
  }

  if (kind === 'wall') {
    const startX = Math.min(x1, x2);
    const startY = Math.min(y1, y2);
    const w = horiz ? Math.max(Math.abs(x2 - x1), 12) : 8;
    const h = horiz ? 10 : Math.max(Math.abs(y2 - y1), 12);
    px(ctx, startX, startY + 2, w, h, 'rgba(0,0,0,0.2)');
    px(ctx, startX, startY - 2, w, h, PAL.cobbleMortar);
    px(ctx, startX + 1, startY - 1, w - 2, h - 4, PAL.cobbleBase);
    px(ctx, startX + 1, startY - 1, w - 2, 2, PAL.cobbleHi);
    return;
  }

  // Wooden ranch fence with posts & twin horizontal rails
  if (horiz) {
    const sx = Math.min(x1, x2);
    const ex = Math.max(x1, x2);
    const fy = Math.round(y1);
    px(ctx, sx, fy + 2, ex - sx, 2, 'rgba(0,0,0,0.18)');
    px(ctx, sx, fy - 5, ex - sx, 2, PAL.woodMid);
    px(ctx, sx, fy - 1, ex - sx, 2, PAL.woodBase);
    for (let fx = sx; fx <= ex; fx += 12) {
      px(ctx, fx - 2, fy - 8, 4, 11, PAL.woodDark);
      px(ctx, fx - 1, fy - 7, 2, 9, PAL.woodMid);
      px(ctx, fx - 1, fy - 7, 2, 2, PAL.woodLight);
    }
  } else {
    const sy = Math.min(y1, y2);
    const ey = Math.max(y1, y2);
    const fx = Math.round(x1);
    px(ctx, fx - 1, sy, 3, ey - sy, PAL.woodBase);
    for (let fy = sy; fy <= ey; fy += 12) {
      px(ctx, fx - 2, fy - 3, 4, 7, PAL.woodDark);
      px(ctx, fx - 1, fy - 2, 2, 5, PAL.woodMid);
    }
  }
}

// ---------------------------------------------------------------------------
// 16-bit Trees (rich 4-tone shaded foliage, crisp dark outline, drop shadow)
// ---------------------------------------------------------------------------
export function drawTree16(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  kind: TreeKind = 'round',
  scale = 1
) {
  ctx.save();
  ctx.translate(Math.round(cx), Math.round(cy));
  if (scale !== 1) ctx.scale(scale, scale);

  // Soft pixel oval shadow
  ctx.fillStyle = 'rgba(20, 42, 20, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 10, 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  if (kind === 'pine') {
    // Trunk
    px(ctx, -3, 3, 6, 8, PAL.woodDark);
    px(ctx, -2, 3, 3, 7, PAL.woodBase);
    // 3 tiered pixel conifer layers
    const tiers = [
      { y: -1, w: 22, h: 6 },
      { y: -7, w: 17, h: 7 },
      { y: -13, w: 11, h: 7 },
    ];
    for (const t of tiers) {
      px(ctx, -t.w / 2 - 1, t.y, t.w + 2, t.h + 1, PAL.grassOutline);
      px(ctx, -t.w / 2, t.y, t.w, t.h - 1, '#2D6832');
      px(ctx, -t.w / 2 + 2, t.y - 1, t.w - 4, t.h - 2, '#4A963E');
      px(ctx, -t.w / 2 + 4, t.y - 1, Math.max(3, t.w - 10), 2, '#78C858');
    }
    px(ctx, -2, -16, 4, 4, '#2D6832');
    px(ctx, -1, -15, 2, 2, '#92DA70');
  } else if (kind === 'palm') {
    // Curved tropical trunk
    px(ctx, -2, 4, 5, 7, PAL.woodDark);
    px(ctx, -1, 4, 3, 6, PAL.woodBase);
    px(ctx, -1, -2, 4, 7, PAL.woodMid);
    px(ctx, 0, -6, 3, 5, PAL.woodLight);
    // Palm fronds
    px(ctx, -11, -7, 10, 4, '#2E7234');
    px(ctx, -10, -8, 8, 3, '#58B048');
    px(ctx, 2, -7, 10, 4, '#2E7234');
    px(ctx, 3, -8, 8, 3, '#68C452');
    px(ctx, -6, -12, 12, 4, '#245A28');
    px(ctx, -4, -13, 8, 3, '#88D464');
  } else {
    // Classic 16-bit broadleaf lush canopy
    // Trunk
    px(ctx, -3, 3, 6, 8, PAL.woodDark);
    px(ctx, -2, 3, 4, 7, PAL.woodBase);
    px(ctx, -1, 3, 2, 6, PAL.woodMid);
    // Outer dark silhouette
    px(ctx, -11, -8, 22, 12, PAL.grassOutline);
    px(ctx, -9, -12, 18, 17, PAL.grassOutline);
    px(ctx, -6, -14, 12, 19, PAL.grassOutline);
    // Deep shadow underside
    px(ctx, -10, -6, 20, 9, '#2C6A2E');
    px(ctx, -8, -4, 16, 8, '#2C6A2E');
    // Mid foliage puffs
    px(ctx, -9, -10, 18, 11, '#4C9A3E');
    px(ctx, -6, -12, 12, 11, '#4C9A3E');
    // Bright sunlit crown lobes
    px(ctx, -7, -11, 7, 5, '#76C654');
    px(ctx, 1, -10, 6, 4, '#6EC04C');
    px(ctx, -5, -13, 6, 3, '#98DC70');
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// Small World Props (Flowers, Boulders, Signs, Lanterns, Bench, Barrels, Chest)
// ---------------------------------------------------------------------------
export function drawProp16(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  kind: PropKind
) {
  const ox = Math.round(x);
  const oy = Math.round(y);

  switch (kind) {
    case 'flower_red':
    case 'flower_blue':
    case 'flower_yellow':
    case 'flower_white': {
      const petal =
        kind === 'flower_red'
          ? '#E5484D'
          : kind === 'flower_blue'
            ? '#5298EE'
            : kind === 'flower_yellow'
              ? '#F5C542'
              : '#FFFFFF';
      const center = kind === 'flower_yellow' ? '#B45309' : '#FDE047';
      const spots = [
        [-4, -3],
        [2, -1],
        [-1, 3],
      ];
      for (const [dx, dy] of spots) {
        px(ctx, ox + dx, oy + dy + 2, 2, 2, PAL.grassDark);
        px(ctx, ox + dx - 1, oy + dy, 4, 2, petal);
        px(ctx, ox + dx, oy + dy - 1, 2, 4, petal);
        px(ctx, ox + dx, oy + dy, 2, 2, center);
      }
      break;
    }
    case 'bush':
      px(ctx, ox - 6, oy + 2, 12, 4, 'rgba(0,0,0,0.18)');
      px(ctx, ox - 6, oy - 4, 12, 8, PAL.grassOutline);
      px(ctx, ox - 5, oy - 3, 10, 6, '#347432');
      px(ctx, ox - 4, oy - 4, 8, 5, '#58AA44');
      px(ctx, ox - 3, oy - 4, 4, 2, '#88D464');
      break;
    case 'cut_shrub':
      // Cuttable thorny olive-green shrub marking HM01 Cut blocks
      px(ctx, ox - 7, oy + 3, 14, 4, 'rgba(0,0,0,0.2)');
      px(ctx, ox - 7, oy - 5, 14, 10, '#1E3A18');
      px(ctx, ox - 6, oy - 4, 12, 8, '#4D7C0F');
      px(ctx, ox - 4, oy - 3, 8, 4, '#84CC16');
      px(ctx, ox - 2, oy - 2, 4, 2, '#D9F99D');
      break;
    case 'rock_small':
      px(ctx, ox - 5, oy + 2, 10, 3, 'rgba(0,0,0,0.2)');
      px(ctx, ox - 5, oy - 4, 10, 7, PAL.ink);
      px(ctx, ox - 4, oy - 3, 8, 5, '#8A9098');
      px(ctx, ox - 3, oy - 3, 5, 3, '#B8C0CA');
      break;
    case 'rock_big':
      px(ctx, ox - 8, oy + 4, 16, 4, 'rgba(0,0,0,0.22)');
      px(ctx, ox - 8, oy - 6, 16, 11, PAL.ink);
      px(ctx, ox - 7, oy - 5, 14, 9, '#747A84');
      px(ctx, ox - 6, oy - 5, 10, 5, '#9AA2AC');
      px(ctx, ox - 4, oy - 4, 5, 2, '#C8D0DA');
      break;
    case 'sign_board':
      px(ctx, ox - 5, oy + 4, 10, 3, 'rgba(0,0,0,0.2)');
      px(ctx, ox - 1, oy, 3, 6, PAL.woodDark);
      px(ctx, ox - 6, oy - 8, 12, 9, PAL.ink);
      px(ctx, ox - 5, oy - 7, 10, 7, PAL.woodMid);
      px(ctx, ox - 4, oy - 6, 8, 1, PAL.woodLight);
      px(ctx, ox - 3, oy - 4, 6, 1, PAL.woodDark);
      px(ctx, ox - 3, oy - 2, 5, 1, PAL.woodDark);
      break;
    case 'sign_arrow':
      px(ctx, ox - 4, oy + 4, 9, 3, 'rgba(0,0,0,0.2)');
      px(ctx, ox - 1, oy, 3, 6, PAL.woodDark);
      px(ctx, ox - 6, oy - 6, 11, 6, PAL.ink);
      px(ctx, ox - 5, oy - 5, 9, 4, PAL.woodMid);
      px(ctx, ox + 4, oy - 5, 2, 4, PAL.woodLight);
      px(ctx, ox - 4, oy - 4, 6, 1, PAL.woodLight);
      break;
    case 'mailbox':
      px(ctx, ox - 3, oy + 4, 7, 3, 'rgba(0,0,0,0.2)');
      px(ctx, ox - 1, oy, 2, 6, PAL.ink);
      px(ctx, ox - 4, oy - 7, 8, 8, PAL.ink);
      px(ctx, ox - 3, oy - 6, 6, 6, '#DC2626');
      px(ctx, ox - 2, oy - 5, 4, 1, '#FCA5A5');
      px(ctx, ox - 2, oy - 3, 4, 1, '#7F1D1D');
      break;
    case 'lantern':
      px(ctx, ox - 3, oy + 5, 6, 2, 'rgba(0,0,0,0.22)');
      px(ctx, ox - 3, oy - 6, 6, 11, PAL.ink);
      px(ctx, ox - 2, oy - 5, 4, 8, '#334155');
      px(ctx, ox - 2, oy - 3, 4, 4, '#FDE047');
      px(ctx, ox - 1, oy - 2, 2, 2, '#FEF9C3');
      break;
    case 'bench':
      px(ctx, ox - 8, oy + 3, 16, 3, 'rgba(0,0,0,0.2)');
      px(ctx, ox - 8, oy - 4, 16, 8, PAL.ink);
      px(ctx, ox - 7, oy - 3, 14, 3, PAL.woodMid);
      px(ctx, ox - 7, oy - 3, 14, 1, PAL.woodLight);
      px(ctx, ox - 7, oy + 1, 14, 2, PAL.woodBase);
      px(ctx, ox - 6, oy + 3, 2, 2, PAL.woodDark);
      px(ctx, ox + 4, oy + 3, 2, 2, PAL.woodDark);
      break;
    case 'barrel':
      px(ctx, ox - 4, oy + 4, 9, 3, 'rgba(0,0,0,0.22)');
      px(ctx, ox - 5, oy - 6, 10, 11, PAL.ink);
      px(ctx, ox - 4, oy - 5, 8, 9, PAL.woodBase);
      px(ctx, ox - 3, oy - 5, 4, 9, PAL.woodMid);
      px(ctx, ox - 4, oy - 3, 8, 1, '#475569');
      px(ctx, ox - 4, oy + 1, 8, 1, '#475569');
      px(ctx, ox - 3, oy - 4, 6, 1, PAL.woodLight);
      break;
    case 'item_chest':
      // 100% original neutral retro RPG treasure chest (zero Pokéball trademark)
      px(ctx, ox - 5, oy + 3, 10, 3, 'rgba(0,0,0,0.25)');
      px(ctx, ox - 5, oy - 5, 10, 9, PAL.ink);
      px(ctx, ox - 4, oy - 4, 8, 3, '#D97706');
      px(ctx, ox - 4, oy - 4, 8, 1, '#FDE047');
      px(ctx, ox - 4, oy - 1, 8, 4, '#B45309');
      // Brass lock clasp
      px(ctx, ox - 1, oy - 2, 2, 3, '#FEF08A');
      break;
  }
}

// ---------------------------------------------------------------------------
// 16-bit Front-Top 3/4 Architecture (Original copyright-free landmarks)
// ---------------------------------------------------------------------------
export interface BuildingDrawSpec {
  x: number;
  y: number;
  w: number;
  h: number;
  style:
    | 'center'
    | 'mart'
    | 'gym'
    | 'house'
    | 'brick_house'
    | 'lab'
    | 'museum'
    | 'dept'
    | 'mansion'
    | 'casino'
    | 'tower'
    | 'silph'
    | 'dojo'
    | 'gate'
    | 'cave_mouth'
    | 'ship';
  tag?: string;
  isSelected?: boolean;
}

export function drawBuilding16(ctx: CanvasRenderingContext2D, b: BuildingDrawSpec) {
  const x = Math.round(b.x);
  const y = Math.round(b.y);
  const w = Math.round(b.w);
  const h = Math.round(b.h);
  const midX = Math.round(x + w / 2);

  // Soft grounded cast shadow
  ctx.fillStyle = 'rgba(20, 24, 34, 0.25)';
  ctx.fillRect(x + 3, y + 4, w, h);

  if (b.style === 'ship') {
    // S.S. Anne ocean liner docked at Vermilion pier
    const hullY = y + 20;
    const hullH = h - 20;
    // Lower hull outline + white body + red waterline
    px(ctx, x - 1, hullY - 1, w + 2, hullH + 2, PAL.ink);
    px(ctx, x, hullY, w - 8, hullH, '#F1F5F9');
    // Pointed bow
    px(ctx, x + w - 8, hullY + 3, 6, hullH - 6, '#F1F5F9');
    px(ctx, x + w - 2, hullY + 8, 4, hullH - 14, '#CBD5E1');
    // Red waterline stripe
    px(ctx, x + 2, y + h - 9, w - 8, 8, '#DC2626');
    px(ctx, x + 2, y + h - 3, w - 10, 2, '#991B1B');
    // Upper passenger deck cabin
    px(ctx, x + 14, y + 7, w - 42, 16, PAL.ink);
    px(ctx, x + 15, y + 8, w - 44, 14, '#E2E8F0');
    px(ctx, x + 15, y + 8, w - 44, 3, '#FFFFFF');
    // Twin smokestacks
    px(ctx, x + 28, y - 3, 12, 12, PAL.ink);
    px(ctx, x + 29, y - 2, 10, 10, '#DC2626');
    px(ctx, x + 29, y - 2, 10, 3, '#1E293B');
    px(ctx, x + 48, y - 3, 12, 12, PAL.ink);
    px(ctx, x + 49, y - 2, 10, 10, '#DC2626');
    px(ctx, x + 49, y - 2, 10, 3, '#1E293B');
    // Portholes
    for (let i = 0; i < 5; i++) {
      const pxPos = x + 14 + i * 20;
      if (pxPos < x + w - 20) {
        px(ctx, pxPos, hullY + 6, 6, 6, PAL.ink);
        px(ctx, pxPos + 1, hullY + 7, 4, 4, '#38BDF8');
        px(ctx, pxPos + 1, hullY + 7, 2, 2, '#BAE6FD');
      }
    }
    if (b.tag) {
      drawPixelTag(ctx, midX - 4, y + 18, b.tag, '#0F172A');
    }
    return;
  }

  if (b.style === 'cave_mouth') {
    // 16-bit brown rocky mound with overhanging green grass lip & dark arch
    px(ctx, x - 1, y + 2, w + 2, h - 2, PAL.ink);
    px(ctx, x, y + 3, w, h - 4, PAL.cliffBase);
    // Vertical cliff stone facets
    for (let sx = x; sx < x + w; sx += 10) {
      const cw = Math.min(10, x + w - sx);
      px(ctx, sx, y + 8, cw, h - 10, (sx / 10) % 2 === 0 ? PAL.cliffMid : PAL.cliffBase);
      px(ctx, sx, y + 8, 2, h - 10, PAL.cliffDark);
    }
    // Overhanging grass crest
    px(ctx, x + 2, y, w - 4, 7, PAL.cliffTop);
    px(ctx, x + 2, y + 6, w - 4, 3, PAL.cliffLip);
    px(ctx, x + 6, y + 1, w - 12, 2, PAL.grassLight);
    // Dark arched cave tunnel entrance
    const archW = 28;
    const archH = Math.max(18, Math.round(h * 0.48));
    const ax = midX - archW / 2;
    const ay = y + h - archH;
    px(ctx, ax - 2, ay + 2, archW + 4, archH - 2, PAL.cliffDark);
    px(ctx, ax, ay, archW, 4, PAL.ink);
    px(ctx, ax - 1, ay + 3, archW + 2, archH - 3, '#0D111A');
    // Subtle dark tunnel depth steps
    px(ctx, ax + 3, ay + archH - 4, archW - 6, 4, '#1E2430');
    if (b.tag) {
      drawPixelTag(ctx, midX, y + 17, b.tag, '#FFFFFF', '#221814');
    }
    return;
  }

  if (b.style === 'tower') {
    // Tall 3-tier retro pagoda tower (Lavender Town)
    px(ctx, x + 6, y + 14, w - 12, h - 14, PAL.ink);
    px(ctx, x + 8, y + 16, w - 16, h - 18, '#CBD5E1');
    px(ctx, x + 8, y + 16, 4, h - 18, '#F1F5F9');
    // 3 tiered overhanging slate roofs
    const tiers = [
      { ty: y + 48, tw: w, th: 12, col: '#475569' },
      { ty: y + 27, tw: w - 8, th: 12, col: '#334155' },
      { ty: y + 6, tw: w - 18, th: 14, col: '#312E81' },
    ];
    for (const t of tiers) {
      const tx = Math.round(midX - t.tw / 2);
      px(ctx, tx - 1, t.ty - 1, t.tw + 2, t.th + 2, PAL.ink);
      px(ctx, tx, t.ty, t.tw, t.th, t.col);
      px(ctx, tx + 2, t.ty + 1, t.tw - 4, 2, 'rgba(255,255,255,0.28)');
      px(ctx, tx, t.ty + t.th - 3, t.tw, 3, 'rgba(0,0,0,0.28)');
    }
    // Roof spire
    px(ctx, midX - 2, y - 2, 4, 9, '#1E1B4B');
    // Windows & entrance
    px(ctx, midX - 18, y + 41, 8, 6, '#6366F1');
    px(ctx, midX + 10, y + 41, 8, 6, '#6366F1');
    px(ctx, midX - 7, y + h - 16, 14, 15, PAL.ink);
    px(ctx, midX - 5, y + h - 14, 10, 13, '#1E293B');
    if (b.tag) {
      drawPixelTag(ctx, midX, y + 36, b.tag, '#FFFFFF', '#1E1B4B');
    }
    return;
  }

  // Standard 16-bit front-top 3/4 building proportions
  const roofH = Math.min(Math.round(h * 0.48), 26);
  const wallY = y + roofH;
  const wallH = Math.max(h - roofH, 14);
  const doorW = Math.min(14, Math.max(10, Math.round(w * 0.22)));
  const doorH = Math.min(14, wallH - 4);
  const doorX = Math.round(midX - doorW / 2);

  // Outer pixel ink frame
  px(ctx, x - 1, y - 1, w + 2, h + 2, b.isSelected ? '#DC2626' : PAL.ink);

  if (b.style === 'center') {
    // Original Healing Center: red tiled checkered roof + crisp white walls + MEDICAL CROSS (zero Pokéball!)
    px(ctx, x, y, w, roofH, '#DC3B32');
    // Checkered 16-bit roof tiles
    for (let rx = x; rx < x + w; rx += 6) {
      for (let ry = y + 2; ry < y + roofH - 4; ry += 5) {
        if (((rx - x) / 6 + (ry - y) / 5) % 2 === 0) {
          px(ctx, rx, ry, Math.min(5, x + w - rx), 4, '#EE5A4F');
        }
      }
    }
    px(ctx, x, y + roofH - 4, w, 4, '#991B1B');
    // Wall
    px(ctx, x + 1, wallY, w - 2, wallH, '#E8EEF5');
    px(ctx, x + 1, wallY, w - 2, 3, '#CBD5E1');
    // Sliding glass door
    px(ctx, doorX - 1, y + h - doorH - 1, doorW + 2, doorH + 1, '#334155');
    px(ctx, doorX, y + h - doorH, doorW, doorH, '#38BDF8');
    px(ctx, doorX + 2, y + h - doorH + 1, 2, doorH - 3, '#E0F2FE');
    // Side windows
    if (w >= 54) {
      drawWindow16(ctx, x + 7, wallY + 5, 11, 8, '#38BDF8');
      drawWindow16(ctx, x + w - 18, wallY + 5, 11, 8, '#38BDF8');
    }
    // Original white medical cross emblem centered above door
    const ex = midX;
    const ey = y + roofH - 5;
    px(ctx, ex - 8, ey - 7, 16, 13, PAL.ink);
    px(ctx, ex - 7, ey - 6, 14, 11, '#FFFFFF');
    px(ctx, ex - 2, ey - 4, 4, 7, '#DC2626');
    px(ctx, ex - 4, ey - 2, 8, 3, '#DC2626');
    return;
  }

  if (b.style === 'mart') {
    // Blue ridged supply mart
    px(ctx, x, y, w, roofH, '#2F7FE0');
    for (let rx = x + 3; rx < x + w - 2; rx += 6) {
      px(ctx, rx, y + 1, 2, roofH - 4, '#60A8FA');
    }
    px(ctx, x, y + roofH - 4, w, 4, '#1D4ED8');
    px(ctx, x + 1, wallY, w - 2, wallH, '#E6EDF5');
    px(ctx, x + 1, wallY, w - 2, 3, '#CBD5E1');
    // Door
    px(ctx, doorX - 1, y + h - doorH - 1, doorW + 2, doorH + 1, '#334155');
    px(ctx, doorX, y + h - doorH, doorW, doorH, '#60A5FA');
    px(ctx, doorX + 2, y + h - doorH + 1, 2, doorH - 3, '#EFF6FF');
    // Shelf display window
    if (w >= 54) {
      drawWindow16(ctx, x + 7, wallY + 5, 11, 8, '#FEF3C7');
      drawWindow16(ctx, x + w - 18, wallY + 5, 11, 8, '#BAE6FD');
    }
    drawPixelTag(ctx, midX, y + roofH - 6, b.tag || 'MART', '#FFFFFF', '#1E3A8A');
    return;
  }

  if (b.style === 'house') {
    // Cozy wooden cabin with sloped plank roof & brick chimney (matches reference!)
    px(ctx, x, y, w, roofH, '#8C5828');
    for (let ry = y; ry < y + roofH - 2; ry += 4) {
      px(ctx, x, ry, w, 2, '#B4783A');
      px(ctx, x, ry + 2, w, 1, '#683E1A');
    }
    // Chimney
    px(ctx, x + w - 14, y - 5, 8, 9, PAL.ink);
    px(ctx, x + w - 13, y - 4, 6, 7, '#64748B');
    px(ctx, x + w - 13, y - 4, 6, 2, '#94A3B8');
    // Warm timber log wall
    px(ctx, x + 1, wallY, w - 2, wallH, '#C89860');
    for (let ly = wallY + 4; ly < y + h - 2; ly += 4) {
      px(ctx, x + 1, ly, w - 2, 1, '#8C6234');
    }
    // Wooden door
    px(ctx, doorX - 1, y + h - doorH - 1, doorW + 2, doorH + 1, PAL.woodDark);
    px(ctx, doorX, y + h - doorH, doorW, doorH, '#8C5828');
    px(ctx, doorX + doorW - 3, y + h - Math.round(doorH / 2), 2, 2, '#FDE047');
    if (w >= 48) {
      drawWindow16(ctx, x + 7, wallY + 5, 10, 8, '#7DD3FC');
      drawWindow16(ctx, x + w - 17, wallY + 5, 10, 8, '#7DD3FC');
    }
    if (b.tag) drawPixelTag(ctx, midX, y + roofH - 5, b.tag, '#FFFFFF', '#4A2B10');
    return;
  }

  if (b.style === 'brick_house') {
    // Urban brick townhouse (straight from the reference image!)
    px(ctx, x, y, w, roofH, '#9CA3AF');
    px(ctx, x, y, w, 3, '#D1D5DB');
    for (let rx = x + 4; rx < x + w - 2; rx += 8) {
      px(ctx, rx, y + 3, 2, roofH - 6, '#6B7280');
    }
    px(ctx, x, y + roofH - 3, w, 3, '#4B5563');
    // Terracotta brick facade
    px(ctx, x + 1, wallY, w - 2, wallH, '#B45A3C');
    for (let by = wallY; by < y + h - 2; by += 4) {
      px(ctx, x + 1, by, w - 2, 1, '#D8CFC8');
    }
    // Door
    px(ctx, doorX - 1, y + h - doorH - 1, doorW + 2, doorH + 1, PAL.ink);
    px(ctx, doorX, y + h - doorH, doorW, doorH, '#166534');
    if (w >= 48) {
      drawWindow16(ctx, x + 7, wallY + 4, 10, 8, '#93C5FD');
      drawWindow16(ctx, x + w - 17, wallY + 4, 10, 8, '#93C5FD');
    }
    if (b.tag) drawPixelTag(ctx, midX, y + roofH - 5, b.tag, '#FFFFFF', '#374151');
    return;
  }

  // Specialized Kanto landmarks (Gym, Lab, Museum, Dept, Mansion, Casino, Silph, Dojo, Gate)
  const theme: Record<
    string,
    { roof: string; roofHi: string; roofDark: string; wall: string; door: string; tagBg?: string }
  > = {
    gym: { roof: '#334155', roofHi: '#64748B', roofDark: '#D97706', wall: '#F8FAFC', door: '#0F172A', tagBg: '#1E293B' },
    lab: { roof: '#475569', roofHi: '#7DD3FC', roofDark: '#0284C7', wall: '#F1F5F9', door: '#334155', tagBg: '#1E293B' },
    museum: { roof: '#64748B', roofHi: '#CBD5E1', roofDark: '#334155', wall: '#F8FAFC', door: '#475569', tagBg: '#334155' },
    dept: { roof: '#0284C7', roofHi: '#38BDF8', roofDark: '#0369A1', wall: '#E0F2FE', door: '#0F172A', tagBg: '#0C4A6E' },
    mansion: { roof: '#7F1D1D', roofHi: '#B91C1C', roofDark: '#450A0A', wall: '#E2E8F0', door: '#1E293B', tagBg: '#450A0A' },
    casino: { roof: '#D97706', roofHi: '#FBBF24', roofDark: '#B91C1C', wall: '#FFFBEB', door: '#0F172A', tagBg: '#78350F' },
    silph: { roof: '#1E3A8A', roofHi: '#60A5FA', roofDark: '#172554', wall: '#DBEAFE', door: '#0F172A', tagBg: '#172554' },
    dojo: { roof: '#78350F', roofHi: '#B45309', roofDark: '#451A03', wall: '#FEF3C7', door: '#451A03', tagBg: '#451A03' },
    gate: { roof: '#64748B', roofHi: '#94A3B8', roofDark: '#334155', wall: '#E2E8F0', door: '#0F172A', tagBg: '#334155' },
  };
  const t = theme[b.style] ?? theme.gym;

  // Roof + highlight + eave stripe
  px(ctx, x, y, w, roofH, t.roof);
  px(ctx, x + 2, y + 2, w - 4, 3, t.roofHi);
  px(ctx, x, y + roofH - 4, w, 4, t.roofDark);

  // Wall
  px(ctx, x + 1, wallY, w - 2, wallH, t.wall);
  px(ctx, x + 1, wallY, w - 2, 2, 'rgba(0,0,0,0.12)');

  // Classical columns for Gym & Museum
  if (b.style === 'gym' || b.style === 'museum') {
    px(ctx, x + 6, wallY, 4, wallH, '#CBD5E1');
    px(ctx, x + w - 10, wallY, 4, wallH, '#CBD5E1');
  }

  // Multi-window grid for Dept Store & Silph Co.
  if (b.style === 'dept' || b.style === 'silph') {
    const cols = Math.max(3, Math.floor((w - 16) / 18));
    const step = (w - 20) / cols;
    for (let i = 0; i < cols; i++) {
      drawWindow16(ctx, x + 10 + i * step, wallY + 4, 11, 8, '#7DD3FC');
      if (wallH >= 28) {
        drawWindow16(ctx, x + 10 + i * step, wallY + 15, 11, 8, '#BAE6FD');
      }
    }
  } else if (w >= 54 && wallH >= 18) {
    drawWindow16(ctx, x + 12, wallY + 5, 10, 8, '#BAE6FD');
    drawWindow16(ctx, x + w - 22, wallY + 5, 10, 8, '#BAE6FD');
  }

  // Door
  px(ctx, doorX - 1, y + h - doorH - 1, doorW + 2, doorH + 1, PAL.ink);
  px(ctx, doorX, y + h - doorH, doorW, doorH, t.door);

  // Subtle awning bulb dots on Casino
  if (b.style === 'casino') {
    for (let bx = x + 6; bx < x + w - 4; bx += 10) {
      px(ctx, bx, y + roofH - 3, 3, 2, '#FEF08A');
    }
  }

  if (b.tag) {
    drawPixelTag(ctx, midX, y + roofH - 6, b.tag, '#FFFFFF', t.tagBg);
  }
}

function drawWindow16(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  glassColor: string
) {
  px(ctx, x, y, w, h, '#334155');
  px(ctx, x + 1, y + 1, w - 2, h - 2, glassColor);
  px(ctx, x + 2, y + 2, 2, Math.max(2, h - 5), 'rgba(255,255,255,0.65)');
}

function drawPixelTag(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  text: string,
  color: string,
  shadowBg?: string
) {
  ctx.save();
  ctx.font = 'bold 8px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const metrics = ctx.measureText(text);
  if (shadowBg) {
    const padX = 3;
    const bw = Math.ceil(metrics.width) + padX * 2;
    ctx.fillStyle = shadowBg;
    ctx.fillRect(Math.round(cx - bw / 2), Math.round(cy - 5), bw, 10);
  }
  ctx.fillStyle = color;
  ctx.fillText(text, Math.round(cx), Math.round(cy + 0.5));
  ctx.restore();
}
