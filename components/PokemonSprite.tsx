'use client';

import { useState } from 'react';
import Image from 'next/image';
import { SpriteStyle } from '@/lib/types';

interface PokemonSpriteProps {
  pokemonId: number;
  name: string;
  enabled: boolean;
  styleMode: SpriteStyle;
  size?: 'sm' | 'md' | 'lg';
  frameClassName?: string;
}

function getSpriteUrl(pokemonId: number, styleMode: SpriteStyle): string {
  if (styleMode === 'artwork') {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;
  }
  return `/api/sprite?id=${pokemonId}`;
}

export default function PokemonSprite({
  pokemonId,
  name,
  enabled,
  styleMode,
  size = 'sm',
  frameClassName = 'border-slate-200/90 bg-slate-50',
}: PokemonSpriteProps) {
  const [failedKey, setFailedKey] = useState<string | null>(null);
  const spriteKey = `${pokemonId}-${styleMode}`;
  const failed = failedKey === spriteKey;

  const dimClass =
    size === 'lg' ? 'h-16 w-16' : size === 'md' ? 'h-12 w-12' : 'h-10 w-10';
  const px = size === 'lg' ? 64 : size === 'md' ? 48 : 40;

  if (!enabled || failed) {
    return (
      <div
        aria-hidden="true"
        className={`${dimClass} shrink-0 rounded-xl border ${frameClassName} flex items-center justify-center font-mono text-[11px] font-semibold text-slate-500`}
      >
        #{String(pokemonId).padStart(3, '0')}
      </div>
    );
  }

  return (
    <div
      className={`${dimClass} shrink-0 rounded-xl border ${frameClassName} p-1 flex items-center justify-center overflow-hidden`}
    >
      <Image
        src={getSpriteUrl(pokemonId, styleMode)}
        alt={`Sprite de ${name}`}
        width={px}
        height={px}
        unoptimized
        loading={size === 'lg' ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setFailedKey(spriteKey)}
        className={`h-full w-full object-contain ${
          styleMode === 'gba' ? '[image-rendering:pixelated]' : ''
        }`}
      />
    </div>
  );
}
