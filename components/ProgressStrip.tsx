'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Award, Compass, ListChecks } from 'lucide-react';
import CloudSyncIndicator from '@/components/CloudSyncIndicator';
import { useAppTheme } from '@/hooks/useAppTheme';
import { SpriteStyle, StarterId } from '@/lib/types';

interface ProgressStripProps {
  activeGameTitle: string;
  starter: StarterId;
  completedSteps: number;
  totalSteps: number;
  caughtCount: number;
  totalTrackedEncounters: number;
  achievementsDone: number;
  achievementsTotal: number;
  raConnectedUsername: string;
  showPokemonSprites?: boolean;
  spriteStyle?: SpriteStyle;
  compactMode?: boolean;
}

const STARTER_INFO: Record<StarterId, { pokemonId: number; name: string }> = {
  bulbasaur: { pokemonId: 1, name: 'Bulbasaur' },
  charmander: { pokemonId: 4, name: 'Charmander' },
  squirtle: { pokemonId: 7, name: 'Squirtle' },
  pikachu: { pokemonId: 25, name: 'Pikachu' },
  chikorita: { pokemonId: 152, name: 'Chikorita' },
  cyndaquil: { pokemonId: 155, name: 'Cyndaquil' },
  totodile: { pokemonId: 158, name: 'Totodile' },
  treecko: { pokemonId: 252, name: 'Treecko' },
  torchic: { pokemonId: 255, name: 'Torchic' },
  mudkip: { pokemonId: 258, name: 'Mudkip' },
  turtwig: { pokemonId: 387, name: 'Turtwig' },
  chimchar: { pokemonId: 390, name: 'Chimchar' },
  piplup: { pokemonId: 393, name: 'Piplup' },
  snivy: { pokemonId: 495, name: 'Snivy' },
  tepig: { pokemonId: 498, name: 'Tepig' },
  oshawott: { pokemonId: 501, name: 'Oshawott' },
};

export default function ProgressStrip({
  activeGameTitle,
  starter,
  completedSteps,
  totalSteps,
  caughtCount,
  totalTrackedEncounters,
  achievementsDone,
  achievementsTotal,
  raConnectedUsername,
  showPokemonSprites = true,
  spriteStyle = 'gba',
  compactMode = false,
}: ProgressStripProps) {
  const [imgFailedKey, setImgFailedKey] = useState<string | null>(null);
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';

  const stepPct =
    totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
  const achPct =
    achievementsTotal > 0
      ? Math.round((achievementsDone / achievementsTotal) * 100)
      : 0;
  const overallPct = Math.round((stepPct + achPct) / 2);

  const starterMeta = STARTER_INFO[starter] ?? STARTER_INFO.bulbasaur;
  const spriteKey = `${starterMeta.pokemonId}-${spriteStyle}`;
  const spriteSrc =
    spriteStyle === 'artwork'
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${starterMeta.pokemonId}.png`
      : `/api/sprite?id=${starterMeta.pokemonId}`;
  const showSprite = showPokemonSprites && imgFailedKey !== spriteKey;

  return (
    <section
      aria-label="Resumo do progresso"
      className={tokens.progressStrip.wrapper}
    >
      <div
        className={`mx-auto max-w-[1360px] px-4 sm:px-6 ${
          compactMode ? 'py-2' : 'py-2.5'
        }`}
      >
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          {/* Active Game & Starter Surface */}
          <div
            className={`inline-flex items-center gap-2.5 self-start max-w-full ${tokens.progressStrip.starterPill}`}
          >
            <div
              className={`flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden ${tokens.progressStrip.starterFrame}`}
            >
              {showSprite ? (
                <Image
                  src={spriteSrc}
                  alt={starterMeta.name}
                  width={24}
                  height={24}
                  unoptimized
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailedKey(spriteKey)}
                  className={`h-5 w-5 object-contain ${
                    spriteStyle === 'gba' ? '[image-rendering:pixelated]' : ''
                  }`}
                />
              ) : (
                <span className="font-mono text-[9px] font-bold text-slate-500">
                  #{starterMeta.pokemonId}
                </span>
              )}
            </div>
            <p className="truncate text-xs text-slate-500 whitespace-nowrap">
              <span className="font-semibold text-slate-900">
                {activeGameTitle}
              </span>
              <span aria-hidden="true" className="mx-1.5 text-slate-300">
                ·
              </span>
              <span className={isVibrant ? 'font-semibold text-emerald-700' : ''}>
                Inicial: {starterMeta.name}
              </span>
            </p>
          </div>

          {/* 4 Structured Progress Metrics */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-1.5 sm:gap-2 text-xs">
            <div
              className={`inline-flex items-center justify-between sm:justify-start gap-1.5 whitespace-nowrap min-w-0 ${tokens.progressStrip.metricPill}`}
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <ListChecks
                  className="h-3.5 w-3.5 shrink-0 text-red-600"
                  aria-hidden="true"
                />
                <span className="text-slate-600 truncate">Etapas</span>
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                {completedSteps}/{totalSteps}
              </span>
            </div>

            <div
              className={`inline-flex items-center justify-between sm:justify-start gap-1.5 whitespace-nowrap min-w-0 ${tokens.progressStrip.metricPill}`}
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <Compass
                  className="h-3.5 w-3.5 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <span className="text-slate-600 truncate">Capturas</span>
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                {caughtCount}/{totalTrackedEncounters}
              </span>
            </div>

            <div
              className={`inline-flex items-center justify-between sm:justify-start gap-1.5 whitespace-nowrap min-w-0 ${tokens.progressStrip.metricPill}`}
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <Award
                  className="h-3.5 w-3.5 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
                <span className="truncate text-slate-600">
                  {raConnectedUsername ? `RA (${raConnectedUsername})` : 'Conquistas'}
                </span>
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                {achievementsDone}/{achievementsTotal}
              </span>
            </div>

            <div
              className={`inline-flex items-center justify-between sm:justify-start gap-2 whitespace-nowrap min-w-0 ${tokens.progressStrip.platinumPill}`}
            >
              <span
                className={
                  isVibrant ? 'font-bold text-slate-950' : 'text-slate-600'
                }
              >
                Platina
              </span>
              <div className="inline-flex items-center gap-1.5 shrink-0">
                <div
                  className={`h-1.5 w-11 sm:w-16 overflow-hidden rounded-full ${tokens.progressStrip.platinumTrack}`}
                >
                  <div
                    className={`h-full rounded-full transition-[width] duration-200 ${tokens.progressStrip.platinumFill}`}
                    style={{ width: `${overallPct}%` }}
                  />
                </div>
                <span
                  className={`font-mono tabular-nums font-bold ${tokens.progressStrip.platinumText}`}
                >
                  {overallPct}%
                </span>
              </div>
            </div>

            <CloudSyncIndicator variant="inline" />
          </div>
        </div>
      </div>
    </section>
  );
}
