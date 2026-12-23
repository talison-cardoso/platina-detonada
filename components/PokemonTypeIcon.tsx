'use client';

import { useState } from 'react';
import { PokemonType } from '@/lib/pokemon-types';

const TYPE_FALLBACK_DOT: Record<PokemonType, string> = {
  Normal: 'bg-stone-400',
  Fire: 'bg-orange-500',
  Water: 'bg-sky-500',
  Grass: 'bg-emerald-500',
  Electric: 'bg-amber-400',
  Ice: 'bg-cyan-500',
  Fighting: 'bg-red-600',
  Poison: 'bg-purple-500',
  Ground: 'bg-amber-700',
  Flying: 'bg-indigo-400',
  Psychic: 'bg-pink-500',
  Bug: 'bg-lime-500',
  Rock: 'bg-stone-500',
  Ghost: 'bg-violet-600',
  Dragon: 'bg-indigo-700',
  Dark: 'bg-slate-700',
  Steel: 'bg-slate-400',
  Fairy: 'bg-rose-400',
};

export function getTypeIconUrl(type: PokemonType): string {
  return `/api/type-icon?type=${type.toLowerCase()}`;
}

interface PokemonTypeIconProps {
  type: PokemonType;
  size?: number;
  className?: string;
}

export default function PokemonTypeIcon({
  type,
  size = 18,
  className = '',
}: PokemonTypeIconProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size }}
        className={`inline-block shrink-0 rounded-full ${TYPE_FALLBACK_DOT[type]} ${className}`}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={getTypeIconUrl(type)}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-full object-contain select-none ${className}`}
    />
  );
}
