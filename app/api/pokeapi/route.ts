import { NextRequest, NextResponse } from 'next/server';

const MAX_POKEMON_ID = 1025;

interface RawPokeApiResponse {
  id?: number;
  name?: string;
  types?: { type?: { name?: string } }[];
  sprites?: {
    front_default?: string | null;
    other?: {
      'official-artwork'?: {
        front_default?: string | null;
      };
    };
    versions?: {
      'generation-iii'?: {
        'firered-leafgreen'?: {
          front_default?: string | null;
        };
      };
    };
  };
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

  const targetUrl = new URL(`https://pokeapi.co/api/v2/pokemon/${id}`);

  try {
    const res = await fetch(targetUrl.toString(), {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Não foi possível consultar a PokéAPI.' },
        { status: 502 }
      );
    }

    const data = (await res.json()) as RawPokeApiResponse;
    const gbaSprite =
      data.sprites?.versions?.['generation-iii']?.['firered-leafgreen']
        ?.front_default ??
      data.sprites?.front_default ??
      null;
    const artwork =
      data.sprites?.other?.['official-artwork']?.front_default ??
      data.sprites?.front_default ??
      null;

    return NextResponse.json({
      id: data.id ?? id,
      name: data.name ?? '',
      types: (data.types ?? [])
        .map((t) => t.type?.name)
        .filter((t): t is string => Boolean(t)),
      sprites: {
        gba: gbaSprite,
        artwork,
        fallback: data.sprites?.front_default ?? null,
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Falha de conexão com a PokéAPI.' },
      { status: 502 }
    );
  }
}
