'use client';

import { ReactNode } from 'react';
import PokemonTypeIcon from '@/components/PokemonTypeIcon';
import { usePlatinum } from '@/context/PlatinumContext';
import { PokemonType, TYPE_LABEL_PT } from '@/lib/pokemon-types';
import {
  resolveTypeBadgeStyle,
  TypeBadgeDisplay,
  TypeBadgeStyle,
} from '@/lib/types';

export interface TypeFrameStyle {
  border: string;
  fill: string;
  divider: string;
}

export const TYPE_FRAME_STYLES: Record<PokemonType, TypeFrameStyle> = {
  Normal: {
    border: 'border-stone-600',
    fill: 'bg-stone-500 text-white',
    divider: 'border-stone-300',
  },
  Fire: {
    border: 'border-orange-700',
    fill: 'bg-orange-600 text-white',
    divider: 'border-orange-200',
  },
  Water: {
    border: 'border-sky-700',
    fill: 'bg-sky-600 text-white',
    divider: 'border-sky-200',
  },
  Grass: {
    border: 'border-emerald-700',
    fill: 'bg-emerald-600 text-white',
    divider: 'border-emerald-200',
  },
  Electric: {
    border: 'border-amber-500',
    fill: 'bg-amber-400 text-slate-950',
    divider: 'border-amber-300',
  },
  Ice: {
    border: 'border-cyan-700',
    fill: 'bg-cyan-600 text-white',
    divider: 'border-cyan-200',
  },
  Fighting: {
    border: 'border-red-800',
    fill: 'bg-red-700 text-white',
    divider: 'border-red-200',
  },
  Poison: {
    border: 'border-purple-700',
    fill: 'bg-purple-600 text-white',
    divider: 'border-purple-200',
  },
  Ground: {
    border: 'border-amber-800',
    fill: 'bg-amber-700 text-white',
    divider: 'border-amber-200',
  },
  Flying: {
    border: 'border-indigo-600',
    fill: 'bg-indigo-500 text-white',
    divider: 'border-indigo-200',
  },
  Psychic: {
    border: 'border-pink-700',
    fill: 'bg-pink-600 text-white',
    divider: 'border-pink-200',
  },
  Bug: {
    border: 'border-lime-700',
    fill: 'bg-lime-600 text-white',
    divider: 'border-lime-200',
  },
  Rock: {
    border: 'border-stone-700',
    fill: 'bg-stone-600 text-white',
    divider: 'border-stone-300',
  },
  Ghost: {
    border: 'border-violet-800',
    fill: 'bg-violet-700 text-white',
    divider: 'border-violet-200',
  },
  Dragon: {
    border: 'border-indigo-800',
    fill: 'bg-indigo-700 text-white',
    divider: 'border-indigo-200',
  },
  Dark: {
    border: 'border-slate-900',
    fill: 'bg-slate-800 text-white',
    divider: 'border-slate-300',
  },
  Steel: {
    border: 'border-slate-600',
    fill: 'bg-slate-500 text-white',
    divider: 'border-slate-300',
  },
  Fairy: {
    border: 'border-rose-500',
    fill: 'bg-rose-400 text-white',
    divider: 'border-rose-200',
  },
};

export const TYPE_SOFT_STYLES: Record<PokemonType, string> = {
  Normal: 'bg-stone-200/70 text-stone-800 border-stone-400/90',
  Fire: 'bg-orange-100/80 text-orange-950 border-orange-400/85',
  Water: 'bg-sky-100/80 text-sky-950 border-sky-400/85',
  Grass: 'bg-emerald-100/80 text-emerald-950 border-emerald-400/85',
  Electric: 'bg-amber-100/85 text-amber-950 border-amber-400',
  Ice: 'bg-cyan-100/80 text-cyan-950 border-cyan-400/85',
  Fighting: 'bg-red-100/80 text-red-950 border-red-400/85',
  Poison: 'bg-purple-100/80 text-purple-950 border-purple-400/85',
  Ground: 'bg-yellow-100/80 text-amber-950 border-amber-500/80',
  Flying: 'bg-indigo-100/80 text-indigo-950 border-indigo-400/85',
  Psychic: 'bg-pink-100/80 text-pink-950 border-pink-400/85',
  Bug: 'bg-lime-100/80 text-lime-950 border-lime-500/80',
  Rock: 'bg-stone-200/75 text-stone-900 border-stone-500/75',
  Ghost: 'bg-violet-100/80 text-violet-950 border-violet-400/90',
  Dragon: 'bg-indigo-200/75 text-indigo-950 border-indigo-500/80',
  Dark: 'bg-slate-300/70 text-slate-950 border-slate-500/85',
  Steel: 'bg-slate-200/75 text-slate-800 border-slate-400',
  Fairy: 'bg-rose-100/85 text-rose-950 border-rose-400/85',
};

export type PokemonTypeBadgeVariant = 'solid' | 'neutral' | 'amber' | 'danger';
export type PokemonTypeBadgeSize = 'xs' | 'sm' | 'md';

const SIZE_MAP: Record<
  PokemonTypeBadgeSize,
  {
    radius: string;
    iconPad: string;
    iconOnlyPad: string;
    iconSize: number;
    labelPad: string;
    inlinePad: string;
    inlineGap: string;
    text: string;
  }
> = {
  xs: {
    radius: 'rounded-md',
    iconPad: 'px-1 py-[3px]',
    iconOnlyPad: 'p-[3px]',
    iconSize: 13,
    labelPad: 'px-1.5 py-[3px]',
    inlinePad: 'px-1.5 py-[3px]',
    inlineGap: 'gap-1',
    text: 'text-[10px] leading-none font-bold',
  },
  sm: {
    radius: 'rounded-lg',
    iconPad: 'px-1.5 py-1',
    iconOnlyPad: 'p-1',
    iconSize: 15,
    labelPad: 'px-1.5 py-1',
    inlinePad: 'px-1.5 py-1',
    inlineGap: 'gap-1.5',
    text: 'text-[11px] leading-none font-bold',
  },
  md: {
    radius: 'rounded-xl',
    iconPad: 'px-2 py-1.5',
    iconOnlyPad: 'p-1.5',
    iconSize: 18,
    labelPad: 'px-2.5 py-1.5',
    inlinePad: 'px-2.5 py-1.5',
    inlineGap: 'gap-1.5',
    text: 'text-xs leading-none font-bold',
  },
};

interface PokemonTypeBadgeProps {
  type: PokemonType;
  variant?: PokemonTypeBadgeVariant;
  size?: PokemonTypeBadgeSize;
  vibrant?: boolean;
  styleMode?: TypeBadgeStyle;
  displayMode?: TypeBadgeDisplay;
  label?: string;
  trailing?: ReactNode;
  className?: string;
}

export default function PokemonTypeBadge({
  type,
  variant = 'solid',
  size = 'sm',
  vibrant = false,
  styleMode,
  displayMode,
  label,
  trailing,
  className = '',
}: PokemonTypeBadgeProps) {
  const { progress } = usePlatinum();
  const activeStyle = resolveTypeBadgeStyle(
    styleMode ?? progress.typeBadgeStyle,
    progress.theme
  );
  const activeDisplay: TypeBadgeDisplay =
    displayMode ?? progress.typeBadgeDisplay;

  const s = SIZE_MAP[size];
  const text = label ?? TYPE_LABEL_PT[type];
  const showIcon = activeDisplay !== 'text';
  const showText = activeDisplay !== 'icon';
  const weightClass =
    variant === 'neutral' ? s.text.replace('font-bold', 'font-medium') : s.text;

  // Soft translucent style (single tinted surface, darker border, optional inline icon)
  if (activeStyle === 'soft') {
    let softClasses = TYPE_SOFT_STYLES[type];
    let radiusClass = s.radius;

    if (variant === 'neutral') {
      softClasses = 'bg-slate-100/80 text-slate-600 border-slate-300/90';
      radiusClass = size === 'sm' ? 'rounded-md' : s.radius;
    } else if (variant === 'amber') {
      softClasses = 'bg-amber-100/75 text-amber-900 border-amber-300';
      radiusClass = size === 'sm' ? 'rounded-md' : s.radius;
    } else if (variant === 'danger') {
      softClasses = 'bg-red-100/75 text-red-900 border-red-300';
      radiusClass = size === 'sm' ? 'rounded-md' : s.radius;
    }

    const vibrantSoft =
      vibrant && variant === 'solid'
        ? 'border-[1.5px] shadow-[0_1px_0_0_rgba(15,23,42,0.16)]'
        : '';

    const padClass = !showText && !trailing ? s.iconOnlyPad : s.inlinePad;

    return (
      <span
        title={!showText ? text : undefined}
        aria-label={!showText ? text : undefined}
        className={`inline-flex items-center border whitespace-nowrap shrink-0 backdrop-blur-[1px] ${s.inlineGap} ${padClass} ${radiusClass} ${weightClass} ${softClasses} ${vibrantSoft} ${className}`}
      >
        {showIcon && <PokemonTypeIcon type={type} size={s.iconSize} />}
        {showText && <span>{text}</span>}
        {trailing}
      </span>
    );
  }

  const frame = TYPE_FRAME_STYLES[type];

  // Solid full-color style (colored background across both icon and name)
  if (activeStyle === 'solid') {
    let solidClasses = `${frame.fill} ${frame.border} shadow-xs`;
    let radiusClass = s.radius;
    let iconBorderClass = frame.border;

    if (variant === 'neutral') {
      solidClasses = 'bg-slate-100 text-slate-700 border-slate-300/90';
      radiusClass = size === 'sm' ? 'rounded-md' : s.radius;
      iconBorderClass = 'border-transparent';
    } else if (variant === 'amber') {
      solidClasses = 'bg-amber-50/90 text-amber-900 border-amber-300';
      radiusClass = size === 'sm' ? 'rounded-md' : s.radius;
      iconBorderClass = 'border-transparent';
    } else if (variant === 'danger') {
      solidClasses = 'bg-red-50/90 text-red-800 border-red-300';
      radiusClass = size === 'sm' ? 'rounded-md' : s.radius;
      iconBorderClass = 'border-transparent';
    } else if (vibrant) {
      solidClasses = `${frame.fill} border-2 border-slate-900 shadow-[0_2px_0_0_#0F172A]`;
    }

    const padClass = !showText && !trailing ? s.iconOnlyPad : s.inlinePad;

    return (
      <span
        title={!showText ? text : undefined}
        aria-label={!showText ? text : undefined}
        className={`inline-flex items-center border whitespace-nowrap shrink-0 ${s.inlineGap} ${padClass} ${radiusClass} ${weightClass} ${solidClasses} ${className}`}
      >
        {showIcon && (
          <span
            className={`inline-flex shrink-0 items-center justify-center rounded-full border ${iconBorderClass}`}
          >
            <PokemonTypeIcon type={type} size={s.iconSize} />
          </span>
        )}
        {showText && <span>{text}</span>}
        {trailing}
      </span>
    );
  }

  // Split style (white icon segment | colored label segment)
  let outerBorder = frame.border;
  let dividerBorder = frame.divider;
  let fillClass = frame.fill;
  let radiusClass = s.radius;

  if (variant === 'neutral') {
    outerBorder = 'border-slate-200/90';
    dividerBorder = 'border-slate-200/80';
    fillClass = 'bg-slate-50 text-slate-600';
    radiusClass = size === 'sm' ? 'rounded-md' : s.radius;
  } else if (variant === 'amber') {
    outerBorder = 'border-amber-200';
    dividerBorder = 'border-amber-200/80';
    fillClass = 'bg-amber-50/90 text-amber-900';
    radiusClass = size === 'sm' ? 'rounded-md' : s.radius;
  } else if (variant === 'danger') {
    outerBorder = 'border-red-200';
    dividerBorder = 'border-red-200/80';
    fillClass = 'bg-red-50/90 text-red-800';
    radiusClass = size === 'sm' ? 'rounded-md' : s.radius;
  }

  const vibrantFrame =
    vibrant && variant === 'solid'
      ? 'border-2 border-slate-900 shadow-[0_2px_0_0_#0F172A]'
      : variant === 'solid'
      ? `${outerBorder} shadow-xs`
      : outerBorder;

  const effectiveDivider =
    vibrant && variant === 'solid' ? 'border-slate-900/15' : dividerBorder;

  const hasRightSegment = showText || Boolean(trailing);

  return (
    <span
      title={!showText ? text : undefined}
      aria-label={!showText ? text : undefined}
      className={`inline-flex items-stretch overflow-hidden border whitespace-nowrap shrink-0 ${radiusClass} ${vibrantFrame} ${className}`}
    >
      {showIcon && (
        <span
          className={`flex shrink-0 items-center justify-center bg-white ${
            hasRightSegment
              ? `border-r ${s.iconPad} ${effectiveDivider}`
              : s.iconOnlyPad
          }`}
        >
          <PokemonTypeIcon type={type} size={s.iconSize} />
        </span>
      )}
      {hasRightSegment && (
        <span
          className={`inline-flex items-center gap-1.5 ${s.labelPad} ${weightClass} ${fillClass}`}
        >
          {showText && <span>{text}</span>}
          {trailing}
        </span>
      )}
    </span>
  );
}
