'use client';

import { useEffect, useState } from 'react';
import { WifiOff, X } from 'lucide-react';
import { usePlatinum } from '@/context/PlatinumContext';
import { useIsMounted } from '@/hooks/useIsMounted';

const OFFLINE_TOAST_DURATION_MS = 4000;

export default function OfflineIndicator() {
  const { isOnline, cloudUser } = usePlatinum();
  const isMounted = useIsMounted();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isMounted || isOnline) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);
    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, OFFLINE_TOAST_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isMounted, isOnline]);

  if (!isMounted || isOnline || !isVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 sm:bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 flex items-start gap-2.5 rounded-xl border border-amber-700/20 bg-amber-600 px-3.5 py-2.5 text-xs font-medium text-white shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200"
    >
      <WifiOff className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
      <span className="flex-1 leading-snug">
        {cloudUser
          ? 'Você está offline. Suas alterações estão salvas neste dispositivo e serão sincronizadas ao reconectar.'
          : 'Você está offline. Seu progresso continua salvo neste dispositivo.'}
      </span>
      <button
        type="button"
        onClick={() => setIsVisible(false)}
        aria-label="Fechar aviso"
        className="-mr-1 -mt-0.5 shrink-0 rounded p-1 text-white/85 transition-colors hover:bg-white/15 hover:text-white"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
