import { NextRequest, NextResponse } from 'next/server';
import { LiveRetroAchievement, LiveRetroAchievementsResponse } from '@/lib/types';

const ALLOWED_GAME_IDS = new Set([515, 576, 586, 722, 723, 724, 788, 790, 791, 810, 3887, 5853, 7212, 668, 9852, 16197, 16211, 25369, 11732, 39076]);
const USERNAME_REGEX = /^[a-zA-Z0-9_]{2,20}$/;
const SAFE_BADGE_REGEX = /^[a-zA-Z0-9_-]+$/;
const SAFE_PATH_REGEX = /^\/[a-zA-Z0-9_./-]+$/;

interface RawRaAchievement {
  ID?: number | string;
  Title?: string;
  Description?: string;
  Points?: number | string;
  TrueRatio?: number | string;
  BadgeName?: string;
  type?: string | null;
  Type?: string | null;
  DisplayOrder?: number | string;
  DateEarned?: string | null;
  DateEarnedHardcore?: string | null;
}

interface RawRaResponse {
  ID?: number;
  Title?: string;
  ConsoleName?: string;
  ImageIcon?: string;
  NumAchievements?: number;
  NumAwardedToUser?: number;
  NumAwardedToUserHardcore?: number;
  UserCompletion?: string;
  UserCompletionHardcore?: string;
  HighestAwardKind?: string | null;
  Achievements?: Record<string, RawRaAchievement>;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawUsername = (searchParams.get('username') ?? '').trim();
  const mode = (searchParams.get('mode') ?? '').trim();
  const rawGameId = Number(searchParams.get('gameId') ?? '515');

  if (!ALLOWED_GAME_IDS.has(rawGameId)) {
    return NextResponse.json(
      { configured: true, gameId: 515, error: 'ID de jogo inválido.' },
      { status: 400 }
    );
  }

  const apiKey = process.env.RETROACHIEVEMENTS_API_KEY?.trim();
  if (!apiKey) {
    const payload: LiveRetroAchievementsResponse = {
      configured: false,
      reason: 'missing_server_key',
      gameId: rawGameId,
    };
    return NextResponse.json(payload, { status: 200 });
  }

  const isGameOnly = mode === 'gameinfo' || rawUsername === '' || rawUsername === 'check_config';

  if (!isGameOnly && !USERNAME_REGEX.test(rawUsername)) {
    return NextResponse.json(
      {
        configured: true,
        gameId: rawGameId,
        error:
          'Informe um nome de usuário válido do RetroAchievements (2 a 20 caracteres, letras, números ou _).',
      },
      { status: 400 }
    );
  }

  const requesterUser =
    process.env.RETROACHIEVEMENTS_API_USER?.trim() ||
    (!isGameOnly ? rawUsername : 'RetroAchievements');

  const targetUrl = isGameOnly
    ? new URL('https://retroachievements.org/API/API_GetGameExtended.php')
    : new URL(
        'https://retroachievements.org/API/API_GetGameInfoAndUserProgress.php'
      );

  targetUrl.searchParams.set('z', requesterUser);
  targetUrl.searchParams.set('y', apiKey);
  if (isGameOnly) {
    targetUrl.searchParams.set('i', String(rawGameId));
  } else {
    targetUrl.searchParams.set('u', rawUsername);
    targetUrl.searchParams.set('g', String(rawGameId));
  }

  try {
    const response = await fetch(targetUrl.toString(), {
      method: 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          configured: true,
          gameId: rawGameId,
          error:
            response.status === 401 || response.status === 403
              ? 'Credenciais da Web API do RetroAchievements rejeitadas pelo servidor.'
              : response.status === 404
              ? 'Usuário não encontrado no RetroAchievements.'
              : `Falha ao consultar o RetroAchievements (HTTP ${response.status}).`,
        },
        { status: response.status === 404 ? 404 : 502 }
      );
    }

    const data = (await response.json()) as RawRaResponse;
    const rawMap = data.Achievements ?? {};

    const achievements: LiveRetroAchievement[] = Object.values(rawMap)
      .map((item) => {
        const badgeName =
          typeof item.BadgeName === 'string' && SAFE_BADGE_REGEX.test(item.BadgeName)
            ? item.BadgeName
            : '00000';
        const isEarned =
          !isGameOnly && Boolean(item.DateEarned || item.DateEarnedHardcore);
        const badgeSuffix = isEarned ? `${badgeName}.png` : `${badgeName}_lock.png`;

        return {
          id: Number(item.ID ?? 0),
          title: String(item.Title ?? 'Conquista'),
          description: String(item.Description ?? ''),
          points: Number(item.Points ?? 0),
          trueRatio: Number(item.TrueRatio ?? 0),
          badgeName,
          badgeUrl: `https://media.retroachievements.org/Badge/${badgeSuffix}`,
          type: item.type ?? item.Type ?? null,
          displayOrder: Number(item.DisplayOrder ?? 999),
          dateEarned: isGameOnly ? null : item.DateEarned ?? null,
          dateEarnedHardcore: isGameOnly ? null : item.DateEarnedHardcore ?? null,
        };
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);

    const totalPoints = achievements.reduce((acc, a) => acc + a.points, 0);
    const earnedPoints = isGameOnly
      ? 0
      : achievements
          .filter((a) => Boolean(a.dateEarned || a.dateEarnedHardcore))
          .reduce((acc, a) => acc + a.points, 0);

    const imageIconUrl =
      typeof data.ImageIcon === 'string' && SAFE_PATH_REGEX.test(data.ImageIcon)
        ? `https://media.retroachievements.org${data.ImageIcon}`
        : null;

    const payload: LiveRetroAchievementsResponse = {
      configured: true,
      gameOnly: isGameOnly,
      gameId: rawGameId,
      gameTitle:
        data.Title ??
        (rawGameId === 7212
          ? 'Pokémon HeartGold Version'
          : rawGameId === 39076
          ? 'Pokémon SoulSilver Version'
          : rawGameId === 576
          ? 'Pokémon Gold Version'
          : rawGameId === 722
          ? 'Pokémon Silver Version'
          : rawGameId === 810
          ? 'Pokémon Crystal Version'
          : rawGameId === 9852
          ? 'Pokémon Diamond Version'
          : rawGameId === 25369
          ? 'Pokémon Pearl Version'
          : rawGameId === 11732
          ? 'Pokémon Platinum Version'
          : rawGameId === 3887
          ? 'Pokémon Black Version'
          : rawGameId === 16211
          ? 'Pokémon White Version'
          : rawGameId === 5853
          ? 'Pokémon Black Version 2'
          : rawGameId === 16197
          ? 'Pokémon White Version 2'
          : rawGameId === 668
          ? 'Pokémon Emerald Version'
          : rawGameId === 790
          ? 'Pokémon Ruby Version'
          : rawGameId === 791
          ? 'Pokémon Sapphire Version'
          : rawGameId === 788
          ? 'Pokémon LeafGreen Version'
          : rawGameId === 724
          ? 'Pokémon Red Version'
          : rawGameId === 586
          ? 'Pokémon Blue Version'
          : rawGameId === 723
          ? 'Pokémon Yellow Version: Special Pikachu Edition'
          : 'Pokémon FireRed Version'),
      consoleName:
        data.ConsoleName ??
        (rawGameId === 7212 ||
        rawGameId === 39076 ||
        rawGameId === 9852 ||
        rawGameId === 25369 ||
        rawGameId === 11732 ||
        rawGameId === 3887 ||
        rawGameId === 5853 ||
        rawGameId === 16197 ||
        rawGameId === 16211
          ? 'Nintendo DS'
          : rawGameId === 576 || rawGameId === 722 || rawGameId === 810
          ? 'Game Boy Color'
          : rawGameId === 586 || rawGameId === 723 || rawGameId === 724
          ? 'Game Boy'
          : 'Game Boy Advance'),
      imageIconUrl,
      username: isGameOnly ? undefined : rawUsername,
      numAchievements: Number(data.NumAchievements ?? achievements.length),
      numAwardedToUser: isGameOnly ? 0 : Number(data.NumAwardedToUser ?? 0),
      numAwardedToUserHardcore: isGameOnly
        ? 0
        : Number(data.NumAwardedToUserHardcore ?? 0),
      userCompletion: isGameOnly ? '0.00%' : String(data.UserCompletion ?? '0.00%'),
      userCompletionHardcore: isGameOnly
        ? '0.00%'
        : String(data.UserCompletionHardcore ?? '0.00%'),
      highestAwardKind: isGameOnly ? null : data.HighestAwardKind ?? null,
      totalPoints,
      earnedPoints,
      achievements,
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(payload, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        configured: true,
        gameId: rawGameId,
        error:
          'Não foi possível conectar ao servidor do RetroAchievements no momento.',
      },
      { status: 502 }
    );
  }
}
