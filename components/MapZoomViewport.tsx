'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';

interface MapZoomViewportProps {
  children: ReactNode;
  /** Resets zoom & pan whenever this key changes (e.g. switching chapter/region). */
  resetKey?: string;
  /** Optional label for accessibility. */
  ariaLabel?: string;
  /** Use compact sizing inside the floating minimal map modal. */
  compact?: boolean;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;
const ZOOM_STEP = 0.5;
const DRAG_THRESHOLD_PX = 6;

interface PanOffset {
  x: number;
  y: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function clampPan(
  pan: PanOffset,
  scale: number,
  width: number,
  height: number
): PanOffset {
  if (scale <= 1 || width <= 0 || height <= 0) {
    return { x: 0, y: 0 };
  }
  const minX = width * (1 - scale);
  const minY = height * (1 - scale);
  return {
    x: clamp(pan.x, minX, 0),
    y: clamp(pan.y, minY, 0),
  };
}

function getTouchDistance(touches: TouchList): number {
  const dx = touches[0].clientX - touches[1].clientX;
  const dy = touches[0].clientY - touches[1].clientY;
  return Math.hypot(dx, dy);
}

function getTouchMidpoint(
  touches: TouchList,
  rect: DOMRect
): { x: number; y: number } {
  return {
    x: (touches[0].clientX + touches[1].clientX) / 2 - rect.left,
    y: (touches[0].clientY + touches[1].clientY) / 2 - rect.top,
  };
}

export default function MapZoomViewport({
  children,
  resetKey = 'default',
  ariaLabel = 'Área interativa do mapa com zoom',
  compact = false,
}: MapZoomViewportProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState<PanOffset>({ x: 0, y: 0 });
  const [isGesturing, setIsGesturing] = useState(false);
  const [prevResetKey, setPrevResetKey] = useState(resetKey);

  // Refs for smooth, stale-closure-free gestures
  const scaleRef = useRef(scale);
  const panRef = useRef(pan);
  useEffect(() => {
    scaleRef.current = scale;
    panRef.current = pan;
  }, [scale, pan]);

  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
    moved: boolean;
  } | null>(null);

  const pinchRef = useRef<{
    startDist: number;
    startScale: number;
    startPan: PanOffset;
    startMid: { x: number; y: number };
  } | null>(null);

  const suppressClickRef = useRef(false);
  const lastTapRef = useRef<{ time: number; x: number; y: number } | null>(null);

  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    setScale(1);
    setPan({ x: 0, y: 0 });
  }

  const applyZoomAt = useCallback(
    (nextScaleRaw: number, anchorX?: number, anchorY?: number) => {
      const el = viewportRef.current;
      const nextScale = clamp(
        Math.round(nextScaleRaw * 100) / 100,
        MIN_ZOOM,
        MAX_ZOOM
      );

      if (!el) {
        setScale(nextScale);
        if (nextScale <= 1) setPan({ x: 0, y: 0 });
        return;
      }

      const rect = el.getBoundingClientRect();
      const prevScale = scaleRef.current;
      const prevPan = panRef.current;

      const ax = anchorX ?? rect.width / 2;
      const ay = anchorY ?? rect.height / 2;
      const ratio = nextScale / prevScale;

      const rawNextPan: PanOffset =
        nextScale <= 1
          ? { x: 0, y: 0 }
          : {
              x: ax - (ax - prevPan.x) * ratio,
              y: ay - (ay - prevPan.y) * ratio,
            };

      const clamped = clampPan(rawNextPan, nextScale, rect.width, rect.height);
      scaleRef.current = nextScale;
      panRef.current = clamped;
      setScale(nextScale);
      setPan(clamped);
    },
    []
  );

  const handleReset = useCallback(() => {
    setIsGesturing(false);
    scaleRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    setScale(1);
    setPan({ x: 0, y: 0 });
  }, []);

  // Re-clamp pan if container resizes while zoomed
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(() => {
      const currentScale = scaleRef.current;
      if (currentScale <= 1) return;
      const rect = el.getBoundingClientRect();
      const clamped = clampPan(panRef.current, currentScale, rect.width, rect.height);
      panRef.current = clamped;
      setPan(clamped);
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Non-passive listeners for desktop Ctrl/Meta+wheel (trackpad pinch) and mobile two-finger pinch
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const ax = e.clientX - rect.left;
      const ay = e.clientY - rect.top;
      const delta = -e.deltaY * 0.01;
      setIsGesturing(true);
      applyZoomAt(scaleRef.current + delta, ax, ay);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const rect = el.getBoundingClientRect();
        dragRef.current = null;
        pinchRef.current = {
          startDist: getTouchDistance(e.touches),
          startScale: scaleRef.current,
          startPan: panRef.current,
          startMid: getTouchMidpoint(e.touches, rect),
        };
        setIsGesturing(true);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchRef.current) {
        e.preventDefault();
        const rect = el.getBoundingClientRect();
        const dist = getTouchDistance(e.touches);
        if (pinchRef.current.startDist <= 0) return;
        const factor = dist / pinchRef.current.startDist;
        const nextScale = clamp(
          pinchRef.current.startScale * factor,
          MIN_ZOOM,
          MAX_ZOOM
        );
        const mid = getTouchMidpoint(e.touches, rect);
        const ratio = nextScale / pinchRef.current.startScale;

        const nextPan =
          nextScale <= 1
            ? { x: 0, y: 0 }
            : clampPan(
                {
                  x:
                    mid.x -
                    (pinchRef.current.startMid.x - pinchRef.current.startPan.x) *
                      ratio,
                  y:
                    mid.y -
                    (pinchRef.current.startMid.y - pinchRef.current.startPan.y) *
                      ratio,
                },
                nextScale,
                rect.width,
                rect.height
              );

        suppressClickRef.current = true;
        scaleRef.current = nextScale;
        panRef.current = nextPan;
        setScale(nextScale);
        setPan(nextPan);
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2 && pinchRef.current) {
        pinchRef.current = null;
        setIsGesturing(false);
        if (scaleRef.current <= 1.03) {
          handleReset();
        }
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', handleTouchEnd, { passive: true });
    el.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
      el.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [applyZoomAt, handleReset]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (pinchRef.current) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    suppressClickRef.current = false;

    // Double-tap zoom on touch screens
    if (e.pointerType === 'touch' && !pinchRef.current) {
      const now = Date.now();
      const prev = lastTapRef.current;
      if (
        prev &&
        now - prev.time < 280 &&
        Math.hypot(e.clientX - prev.x, e.clientY - prev.y) < 30
      ) {
        lastTapRef.current = null;
        const rect = viewportRef.current?.getBoundingClientRect();
        setIsGesturing(false);
        if (scaleRef.current > 1.25) {
          handleReset();
        } else if (rect) {
          applyZoomAt(2, e.clientX - rect.left, e.clientY - rect.top);
        }
        suppressClickRef.current = true;
        return;
      }
      lastTapRef.current = { time: now, x: e.clientX, y: e.clientY };
    }

    if (scaleRef.current <= 1) return;

    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startPanX: panRef.current.x,
      startPanY: panRef.current.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId || pinchRef.current) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;

    if (!drag.moved) {
      drag.moved = true;
      suppressClickRef.current = true;
      setIsGesturing(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture is unavailable
      }
    }

    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nextPan = clampPan(
      { x: drag.startPanX + dx, y: drag.startPanY + dy },
      scaleRef.current,
      rect.width,
      rect.height
    );
    panRef.current = nextPan;
    setPan(nextPan);
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    if (drag.moved) {
      setIsGesturing(false);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('[data-zoom-controls]')) return;
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    setIsGesturing(false);
    if (scaleRef.current > 1.25) {
      handleReset();
    } else {
      applyZoomAt(2, e.clientX - rect.left, e.clientY - rect.top);
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      e.stopPropagation();
      e.preventDefault();
    }
  };

  const isZoomed = scale > 1.01;
  const zoomPercent = Math.round(scale * 100);
  const btnSize = compact ? 'h-6 w-6' : 'h-7 w-7';

  return (
    <div
      ref={viewportRef}
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDoubleClick={handleDoubleClick}
      onClickCapture={handleClickCapture}
      className={`relative w-full overflow-hidden rounded-xl border border-slate-200/90 bg-white ${
        isZoomed
          ? isGesturing
            ? 'cursor-grabbing touch-none'
            : 'cursor-grab touch-none'
          : 'touch-pan-y'
      }`}
    >
      <div
        className={`w-full origin-top-left will-change-transform ${
          isGesturing ? 'transition-none' : 'transition-transform duration-200 ease-out'
        }`}
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${scale})`,
        }}
      >
        {children}
      </div>

      {/* Compact Zoom Controls */}
      <div
        data-zoom-controls
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        role="group"
        aria-label="Controles de zoom do mapa"
        className="absolute bottom-2 right-2 z-10 inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-white/92 p-0.5 shadow-sm backdrop-blur-xs"
      >
        <button
          type="button"
          onClick={() => {
            setIsGesturing(false);
            applyZoomAt(scale - ZOOM_STEP);
          }}
          disabled={!isZoomed}
          aria-label="Diminuir zoom do mapa"
          title="Diminuir zoom"
          className={`inline-flex ${btnSize} items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-35`}
        >
          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleReset}
          disabled={!isZoomed}
          aria-label={`Zoom atual ${zoomPercent}%. Clique para redefinir`}
          title={isZoomed ? 'Redefinir zoom (100%)' : 'Zoom atual'}
          className={`px-1.5 font-mono tabular-nums ${
            compact ? 'text-[10px]' : 'text-[11px]'
          } font-semibold text-slate-700 rounded-full transition-colors ${
            isZoomed
              ? 'hover:bg-slate-100 hover:text-slate-950 cursor-pointer'
              : 'cursor-default'
          }`}
        >
          {zoomPercent}%
        </button>

        <button
          type="button"
          onClick={() => {
            setIsGesturing(false);
            applyZoomAt(scale + ZOOM_STEP);
          }}
          disabled={scale >= MAX_ZOOM - 0.01}
          aria-label="Aumentar zoom do mapa"
          title="Aumentar zoom"
          className={`inline-flex ${btnSize} items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-35`}
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {isZoomed && (
          <button
            type="button"
            onClick={handleReset}
            aria-label="Resetar visualização do mapa"
            title="Resetar zoom"
            className={`inline-flex ${btnSize} items-center justify-center rounded-full border-l border-slate-200/80 pl-0.5 text-red-700 transition-colors hover:bg-red-50`}
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
