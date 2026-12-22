import zlib from 'node:zlib';
import { NextRequest, NextResponse } from 'next/server';

const MAX_POKEMON_ID = 1025;
const PNG_SIGNATURE = Buffer.from('89504e470d0a1a0a', 'hex');

// In-memory LRU-bounded cache of trimmed PNG buffers so repeated requests are instant
const croppedSpriteCache = new Map<string, Buffer>();
const MAX_CACHE_ENTRIES = 600;

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function trimTransparentBordersToSquarePng(buf: Buffer): Buffer {
  if (buf.length < 24 || !buf.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return buf;
  }

  let pos = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  let plte: Buffer | null = null;
  let trns: Buffer | null = null;
  const idatChunks: Buffer[] = [];

  while (pos + 12 <= buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    if (pos + 12 + len > buf.length) break;
    const data = buf.subarray(pos + 8, pos + 8 + len);

    if (type === 'IHDR' && data.length >= 13) {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      interlace = data[12];
    } else if (type === 'PLTE') {
      plte = data;
    } else if (type === 'tRNS') {
      trns = data;
    } else if (type === 'IDAT') {
      idatChunks.push(data);
    } else if (type === 'IEND') {
      break;
    }

    pos += 12 + len;
  }

  // Only decode non-interlaced RGBA (6) or Indexed (3) PNGs with 4-bit or 8-bit depth
  if (
    width <= 0 ||
    height <= 0 ||
    width > 512 ||
    height > 512 ||
    interlace !== 0 ||
    (colorType !== 3 && colorType !== 6) ||
    (bitDepth !== 4 && bitDepth !== 8) ||
    idatChunks.length === 0
  ) {
    return buf;
  }

  let raw: Buffer;
  try {
    raw = zlib.inflateSync(Buffer.concat(idatChunks));
  } catch {
    return buf;
  }

  const samplesPerPixel = colorType === 6 ? 4 : 1;
  const rowBytes = Math.ceil((width * bitDepth * samplesPerPixel) / 8);
  const stride = 1 + rowBytes;
  if (raw.length < height * stride) {
    return buf;
  }

  const filterBpp = Math.max(1, Math.floor((bitDepth * samplesPerPixel) / 8));
  let prevRow = Buffer.alloc(rowBytes);
  const rgba = Buffer.alloc(width * height * 4);

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    const filter = raw[y * stride];
    const row = Buffer.from(raw.subarray(y * stride + 1, (y + 1) * stride));

    for (let i = 0; i < row.length; i++) {
      const a = i >= filterBpp ? row[i - filterBpp] : 0;
      const b = prevRow[i];
      const c = i >= filterBpp ? prevRow[i - filterBpp] : 0;

      if (filter === 1) {
        row[i] = (row[i] + a) & 0xff;
      } else if (filter === 2) {
        row[i] = (row[i] + b) & 0xff;
      } else if (filter === 3) {
        row[i] = (row[i] + ((a + b) >> 1)) & 0xff;
      } else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        const predictor = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
        row[i] = (row[i] + predictor) & 0xff;
      }
    }

    for (let x = 0; x < width; x++) {
      let r = 0;
      let g = 0;
      let bl = 0;
      let al = 255;

      if (colorType === 6) {
        const offset = x * 4;
        r = row[offset];
        g = row[offset + 1];
        bl = row[offset + 2];
        al = row[offset + 3];
      } else {
        const idx =
          bitDepth === 8
            ? row[x]
            : (row[x >> 1] >> ((1 - (x & 1)) * 4)) & 0x0f;
        if (plte && idx * 3 + 2 < plte.length) {
          r = plte[idx * 3];
          g = plte[idx * 3 + 1];
          bl = plte[idx * 3 + 2];
        }
        al = trns && idx < trns.length ? trns[idx] : 255;
      }

      const outOffset = (y * width + x) * 4;
      rgba[outOffset] = r;
      rgba[outOffset + 1] = g;
      rgba[outOffset + 2] = bl;
      rgba[outOffset + 3] = al;

      if (al > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }

    prevRow = row;
  }

  if (maxX < minX || maxY < minY) {
    return buf;
  }

  const contentW = maxX - minX + 1;
  const contentH = maxY - minY + 1;
  const pad = 2;
  const side = Math.max(contentW, contentH) + pad * 2;
  const offsetX = Math.floor((side - contentW) / 2);
  const offsetY = Math.floor((side - contentH) / 2);

  const outStride = 1 + side * 4;
  const outRaw = Buffer.alloc(side * outStride);

  for (let y = 0; y < contentH; y++) {
    const srcStart = ((minY + y) * width + minX) * 4;
    const dstStart = (offsetY + y) * outStride + 1 + offsetX * 4;
    rgba.copy(outRaw, dstStart, srcStart, srcStart + contentW * 4);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(side, 0);
  ihdr.writeUInt32BE(side, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    PNG_SIGNATURE,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', zlib.deflateSync(outRaw)),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function getCandidateUrls(id: number): string[] {
  if (id <= 151) {
    return [
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/firered-leafgreen/${id}.png`,
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iv/heartgold-soulsilver/${id}.png`,
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    ];
  }
  if (id <= 493) {
    return [
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iv/heartgold-soulsilver/${id}.png`,
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    ];
  }
  return [
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
  ];
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get('id') ?? '0');

  if (!Number.isInteger(id) || id < 1 || id > MAX_POKEMON_ID) {
    return NextResponse.json(
      { error: 'ID de Pokémon inválido.' },
      { status: 400 }
    );
  }

  const cacheKey = `gba-${id}`;
  const cached = croppedSpriteCache.get(cacheKey);
  if (cached) {
    return new NextResponse(new Uint8Array(cached), {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=604800, immutable',
      },
    });
  }

  const urls = getCandidateUrls(id);

  for (const url of urls) {
    try {
      const upstream = await fetch(url, {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(8000),
      });
      if (!upstream.ok) continue;

      const rawBuffer = Buffer.from(await upstream.arrayBuffer());
      const trimmed = trimTransparentBordersToSquarePng(rawBuffer);

      if (croppedSpriteCache.size >= MAX_CACHE_ENTRIES) {
        const firstKey = croppedSpriteCache.keys().next().value;
        if (firstKey) croppedSpriteCache.delete(firstKey);
      }
      croppedSpriteCache.set(cacheKey, trimmed);

      return new NextResponse(new Uint8Array(trimmed), {
        status: 200,
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=604800, immutable',
        },
      });
    } catch {
      // Try next fallback candidate
    }
  }

  return NextResponse.json(
    { error: 'Sprite indisponível.' },
    { status: 502 }
  );
}
