'use client';

import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { useIsMounted } from '@/hooks/useIsMounted';

export default function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const isMounted = useIsMounted();

  if (!isMounted || isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-16 sm:bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xl animate-in fade-in slide-in-from-bottom-2 duration-200"
    >
      <WifiOff className="h-4 w-4 shrink-0 animate-pulse" aria-hidden="true" />
      <span>Modo Offline — Seu progresso continua salvo localmente.</span>
    </div>
  );
}
