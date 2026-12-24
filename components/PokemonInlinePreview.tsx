'use client';

import { ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import { useAppTheme } from '@/hooks/useAppTheme';
import { SpriteStyle } from '@/lib/types';

export interface PokemonPreviewItem {
  key: string;
  pokemonId: number;
  name: string;
  inlineSuffix?: string;
  subtitle: string;
  subtitleBadges?: ReactNode;
  summary: string;
  extraLabel?: string;
  extraValue?: string;
  detailContent?: ReactNode;
}

type ChipTone = 'red' | 'blue' | 'amber' | 'emerald';

interface PokemonInlinePreviewListProps {
  label: string;
  items: PokemonPreviewItem[];
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  hintText?: string;
  variant?: 'inline' | 'chips';
  chipTone?: ChipTone;
  headerAction?: ReactNode;
  selectedKey?: string | null;
  onSelectedKeyChange?: (key: string | null) => void;
}

interface AnchorCoords {
  centerX: number;
  top: number;
  bottom: number;
}

const CHIP_TONE_CLASSES: Record<
  ChipTone,
  { base: string; active: string }
> = {
  red: {
    base: 'border-red-200/80 bg-red-50/70 text-red-800 hover:bg-red-100/80 hover:border-red-300',
    active: 'border-red-600 bg-red-600 text-white',
  },
  blue: {
    base: 'border-sky-200/80 bg-sky-50/70 text-sky-800 hover:bg-sky-100/80 hover:border-sky-300',
    active: 'border-sky-600 bg-sky-600 text-white',
  },
  amber: {
    base: 'border-amber-200/80 bg-amber-50/70 text-amber-800 hover:bg-amber-100/80 hover:border-amber-300',
    active: 'border-amber-600 bg-amber-600 text-white',
  },
  emerald: {
    base: 'border-emerald-200/80 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100/80 hover:border-emerald-300',
    active: 'border-emerald-600 bg-emerald-600 text-white',
  },
};

export default function PokemonInlinePreviewList({
  label,
  items,
  showPokemonSprites,
  spriteStyle,
  hintText = 'Passe o mouse ou toque para detalhes',
  variant = 'inline',
  chipTone = 'red',
  headerAction,
  selectedKey: controlledSelectedKey,
  onSelectedKeyChange,
}: PokemonInlinePreviewListProps) {
  const { themeId } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const [internalSelectedKey, setInternalSelectedKey] = useState<string | null>(
    null
  );
  const selectedKey =
    controlledSelectedKey !== undefined
      ? controlledSelectedKey
      : internalSelectedKey;
  const setSelectedKey = (
    updater: string | null | ((prev: string | null) => string | null)
  ) => {
    const next = typeof updater === 'function' ? updater(selectedKey) : updater;
    if (onSelectedKeyChange) {
      onSelectedKeyChange(next);
    }
    if (controlledSelectedKey === undefined) {
      setInternalSelectedKey(next);
    }
  };
  const [hoveredState, setHoveredState] = useState<{
    item: PokemonPreviewItem;
    coords: AnchorCoords;
  } | null>(null);

  const selectedItem = items.find((item) => item.key === selectedKey) ?? null;

  useEffect(() => {
    if (!hoveredState) return;
    const clearHover = () => setHoveredState(null);
    window.addEventListener('scroll', clearHover, { passive: true, capture: true });
    window.addEventListener('resize', clearHover, { passive: true });
    return () => {
      window.removeEventListener('scroll', clearHover, { capture: true });
      window.removeEventListener('resize', clearHover);
    };
  }, [hoveredState]);

  const showFloatingPreview =
    typeof document !== 'undefined' &&
    hoveredState !== null &&
    hoveredState.item.key !== selectedKey;

  const getFloatingPosition = (coords: AnchorCoords) => {
    const viewportW = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const cardHalfWidth = 156;
    const clampedLeft = Math.min(
      Math.max(coords.centerX, cardHalfWidth + 12),
      viewportW - cardHalfWidth - 12
    );
    const placeBelow = coords.top < 165;
    return {
      left: clampedLeft,
      top: placeBelow ? coords.bottom + 8 : coords.top - 8,
      transform: placeBelow ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
    };
  };

  const toneClasses = CHIP_TONE_CLASSES[chipTone];

  return (
    <div>
      {variant === 'chips' ? (
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-900">{label}</p>
            {headerAction}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {items.map((item) => {
              const isActive = selectedKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-expanded={isActive}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'mouse') return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    setHoveredState({
                      item,
                      coords: {
                        centerX: rect.left + rect.width / 2,
                        top: rect.top,
                        bottom: rect.bottom,
                      },
                    });
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== 'mouse') return;
                    setHoveredState((prev) =>
                      prev?.item.key === item.key ? null : prev
                    );
                  }}
                  onFocus={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setHoveredState({
                      item,
                      coords: {
                        centerX: rect.left + rect.width / 2,
                        top: rect.top,
                        bottom: rect.bottom,
                      },
                    });
                  }}
                  onBlur={() =>
                    setHoveredState((prev) =>
                      prev?.item.key === item.key ? null : prev
                    )
                  }
                  onClick={() => {
                    setHoveredState(null);
                    setSelectedKey((prev) =>
                      prev === item.key ? null : item.key
                    );
                  }}
                  className={`inline-flex items-center gap-1 border text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                    isVibrant ? 'rounded-full px-2.5 py-0.5' : 'rounded-md px-2 py-0.5'
                  } ${
                    isActive
                      ? toneClasses.active
                      : isVibrant
                      ? 'border-slate-900/20 bg-slate-100/90 text-slate-900 hover:border-slate-900 hover:bg-white'
                      : toneClasses.base
                  }`}
                >
                  <span>{item.name}</span>
                  {item.inlineSuffix && (
                    <span className="font-normal opacity-80">
                      {item.inlineSuffix}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-xs sm:text-sm leading-relaxed">
          <span className="font-semibold text-slate-900">{label}</span>
          <span className="inline-flex flex-wrap items-baseline gap-x-1 gap-y-0.5 text-slate-700">
            {items.map((item, idx) => {
              const isActive = selectedKey === item.key;
              return (
                <span key={item.key} className="inline-flex items-baseline">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== 'mouse') return;
                      const rect = e.currentTarget.getBoundingClientRect();
                      setHoveredState({
                        item,
                        coords: {
                          centerX: rect.left + rect.width / 2,
                          top: rect.top,
                          bottom: rect.bottom,
                        },
                      });
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType !== 'mouse') return;
                      setHoveredState((prev) =>
                        prev?.item.key === item.key ? null : prev
                      );
                    }}
                    onFocus={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setHoveredState({
                        item,
                        coords: {
                          centerX: rect.left + rect.width / 2,
                          top: rect.top,
                          bottom: rect.bottom,
                        },
                      });
                    }}
                    onBlur={() =>
                      setHoveredState((prev) =>
                        prev?.item.key === item.key ? null : prev
                      )
                    }
                    onClick={() => {
                      setHoveredState(null);
                      setSelectedKey((prev) =>
                        prev === item.key ? null : item.key
                      );
                    }}
                    className={`inline-flex items-baseline gap-1 rounded px-1.5 py-0.5 -mx-0.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                      isActive
                        ? 'bg-red-50 text-red-800 underline decoration-solid underline-offset-4'
                        : 'text-red-700 underline decoration-dotted underline-offset-4 hover:bg-red-50/70 hover:text-red-900'
                    }`}
                  >
                    <span>{item.name}</span>
                    {item.inlineSuffix && (
                      <span className="font-normal text-[11px] text-slate-500 no-underline">
                        {item.inlineSuffix}
                      </span>
                    )}
                  </button>
                  {idx < items.length - 1 && (
                    <span
                      className="mx-1 text-slate-400 select-none"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                  )}
                </span>
              );
            })}
          </span>
        </div>
      )}

      {!selectedItem && hintText && (
        <p className="mt-1 text-[11px] text-slate-400">{hintText}</p>
      )}

      {selectedItem && (
        <div
          role="region"
          aria-label={`Detalhes de ${selectedItem.name}`}
          className={`mt-2.5 rounded-xl p-3.5 transition-opacity ${
            isVibrant
              ? 'border-2 border-slate-900 bg-slate-50/90'
              : 'border border-slate-200/90 bg-slate-50/80'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <PokemonSprite
                pokemonId={selectedItem.pokemonId}
                name={selectedItem.name}
                enabled={showPokemonSprites}
                styleMode={spriteStyle}
                size="md"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  <span className="font-mono text-xs text-slate-400">
                    #{String(selectedItem.pokemonId).padStart(3, '0')}
                  </span>
                  <span className="font-display text-sm font-bold text-slate-900">
                    {selectedItem.name}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    · {selectedItem.subtitle}
                  </span>
                  {selectedItem.subtitleBadges && (
                    <span className="inline-flex flex-wrap items-center gap-1">
                      {selectedItem.subtitleBadges}
                    </span>
                  )}
                </div>
                {selectedItem.summary && (
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {selectedItem.summary}
                  </p>
                )}
                {selectedItem.extraLabel && selectedItem.extraValue && (
                  <p className="mt-1.5 text-[11px] text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-800">
                      {selectedItem.extraLabel}:{' '}
                    </span>
                    {selectedItem.extraValue}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedKey(null)}
              aria-label={`Fechar detalhes de ${selectedItem.name}`}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {selectedItem.detailContent && (
            <div className="mt-2.5 pt-2.5 border-t border-slate-200/80">
              {selectedItem.detailContent}
            </div>
          )}
        </div>
      )}

      {showFloatingPreview &&
        createPortal(
          <div
            role="tooltip"
            style={getFloatingPosition(hoveredState.coords)}
            className={`pointer-events-none fixed z-50 w-[312px] rounded-xl bg-white p-3.5 ${
              isVibrant
                ? 'border-2 border-slate-900 shadow-[0_4px_0_0_#0F172A]'
                : 'border border-slate-200 shadow-lg'
            }`}
          >
            <div className="flex items-start gap-3">
              <PokemonSprite
                pokemonId={hoveredState.item.pokemonId}
                name={hoveredState.item.name}
                enabled={showPokemonSprites}
                styleMode={spriteStyle}
                size="md"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="font-mono text-[11px] text-slate-400">
                    #{String(hoveredState.item.pokemonId).padStart(3, '0')}
                  </span>
                  <span className="font-display text-sm font-bold text-slate-900">
                    {hoveredState.item.name}
                  </span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  <p className="text-[11px] font-medium text-slate-500">
                    {hoveredState.item.subtitle}
                  </p>
                  {hoveredState.item.subtitleBadges && (
                    <span className="inline-flex flex-wrap items-center gap-1">
                      {hoveredState.item.subtitleBadges}
                    </span>
                  )}
                </div>
                {hoveredState.item.summary ? (
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 line-clamp-3">
                    {hoveredState.item.summary}
                  </p>
                ) : hoveredState.item.extraLabel && hoveredState.item.extraValue ? (
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-800">
                      {hoveredState.item.extraLabel}:{' '}
                    </span>
                    {hoveredState.item.extraValue}
                  </p>
                ) : null}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
