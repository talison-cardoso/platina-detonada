'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { Map as MapIcon } from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';

interface FloatingMapButtonProps {
  regionName: string;
  renderMap: (onClose: () => void) => React.ReactNode;
  avoidRef?: RefObject<HTMLElement | null>;
}

type MotionState = 'idle' | 'raised' | 'lift' | 'settle';

export default function FloatingMapButton({
  regionName,
  renderMap,
  avoidRef,
}: FloatingMapButtonProps) {
  const { themeId } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const [isOpen, setIsOpen] = useState(false);
  const [motionState, setMotionState] = useState<MotionState>('idle');
  const hasObservedRef = useRef(false);
  const lastIntersectingRef = useRef<boolean | null>(null);

  useEffect(() => {
    const target = avoidRef?.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextIntersecting = entry.isIntersecting;
        if (!hasObservedRef.current) {
          hasObservedRef.current = true;
          lastIntersectingRef.current = nextIntersecting;
          if (nextIntersecting) {
            setMotionState('raised');
          }
          return;
        }
        if (lastIntersectingRef.current === nextIntersecting) return;
        lastIntersectingRef.current = nextIntersecting;
        setMotionState(nextIntersecting ? 'lift' : 'settle');
      },
      { threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [avoidRef]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const isRaised = motionState === 'lift' || motionState === 'raised';
  const motionClass =
    motionState === 'lift'
      ? 'floating-map-lift'
      : motionState === 'settle'
      ? 'floating-map-settle'
      : motionState === 'raised'
      ? 'floating-map-raised'
      : '';

  return (
    <>
      <div
        className={`fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 will-change-transform ${motionClass}`}
      >
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Abrir mapa flutuante de ${regionName}`}
          aria-expanded={isOpen}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs font-semibold transition-[transform,scale,border-color,background-color,box-shadow] duration-200 ease-out active:scale-95 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/80 focus-visible:ring-offset-2 ${
            isVibrant
              ? `border-2 border-red-700/75 bg-white text-slate-950 hover:border-red-700 hover:bg-slate-50 ${
                  isRaised
                    ? 'shadow-[0_10px_24px_rgba(15,23,42,0.26)]'
                    : 'shadow-[0_6px_18px_rgba(15,23,42,0.22)]'
                }`
              : `border border-red-500/40 bg-white/95 text-slate-900 backdrop-blur-xs hover:border-red-500/65 hover:bg-white ${
                  isRaised ? 'shadow-xl' : 'shadow-lg'
                }`
          }`}
        >
          <MapIcon className="h-4 w-4 text-red-600 shrink-0" aria-hidden="true" />
          <span>Mapa</span>
        </button>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Mapa flutuante de ${regionName}`}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-3 sm:p-6 backdrop-blur-[2px] animate-in fade-in duration-150"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl animate-in zoom-in-95 duration-150"
          >
            {renderMap(() => setIsOpen(false))}
          </div>
        </div>
      )}
    </>
  );
}
