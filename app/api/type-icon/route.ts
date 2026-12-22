import { NextRequest, NextResponse } from 'next/server';

const TYPE_ID_MAP: Record<string, number> = {
  normal: 1,
  fighting: 2,
  flying: 3,
  poison: 4,
  ground: 5,
  rock: 6,
  bug: 7,
  ghost: 8,
  steel: 9,
  fire: 10,
  water: 11,
  grass: 12,
  electric: 13,
  psychic: 14,
  ice: 15,
  dragon: 16,
  dark: 17,
  fairy: 18,
};

// In-memory cache of PNG buffers so repeated requests are instant (same pattern as /api/sprite)
const typeIconCache = new Map<string, Buffer>();

function getCandidateUrls(typeId: number): string[] {
  return [
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/small/${typeId}.png`,
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/brilliant-diamond-shining-pearl/small/${typeId}.png`,
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/small/${typeId}.png`,
  ];
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawType = (searchParams.get('type') ?? '').trim().toLowerCase();
  const typeId = TYPE_ID_MAP[rawType];

  if (!typeId) {
    return NextResponse.json(
      { error: 'Tipo Pokémon inválido.' },
      { status: 400 }
    );
  }

  const cacheKey = `type-icon-swsh-${typeId}`;
  const cached = typeIconCache.get(cacheKey);
  if (cached) {
    return new NextResponse(new Uint8Array(cached), {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=604800, immutable',
      },
    });
  }

  for (const url of getCandidateUrls(typeId)) {
    try {
      const upstream = await fetch(url, {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(8000),
      });
      if (!upstream.ok) continue;

      const buffer = Buffer.from(await upstream.arrayBuffer());
      if (buffer.length < 32) continue;

      typeIconCache.set(cacheKey, buffer);

      return new NextResponse(new Uint8Array(buffer), {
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
    { error: 'Ícone de tipo indisponível.' },
    { status: 502 }
  );
}
