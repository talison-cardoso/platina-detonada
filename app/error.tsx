'use client';

import { useEffect } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

async function clearAppCachesAndReload() {
  try {
    if ('caches' in window) {
      const names = await window.caches.keys();
      await Promise.all(names.map((name) => window.caches.delete(name)));
    }
    if ('serviceWorker' in navigator && navigator.serviceWorker) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((reg) => reg.unregister()));
    }
  } catch {
    // Ignore restricted cache/SW errors and reload anyway
  }
  window.location.reload();
}

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Erro capturado na aplicação:', error);
  }, [error]);

  const isChunkError =
    error.name === 'ChunkLoadError' ||
    /loading chunk|failed to fetch dynamically imported module|css chunk/i.test(
      error.message || ''
    );

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg items-center justify-center px-4 py-12">
      <div className="w-full rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 text-center shadow-sm space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h1 className="font-display text-lg font-bold text-slate-900">
            {isChunkError
              ? 'Nova versão disponível'
              : 'Algo deu errado ao carregar esta página'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {isChunkError
              ? 'Uma atualização foi publicada ou o cache local ficou desatualizado. Recarregue para sincronizar a versão mais recente.'
              : 'Ocorreu uma exceção inesperada no navegador. Você pode tentar novamente ou limpar o cache do aplicativo.'}
          </p>
          {error.digest && (
            <p className="font-mono text-[11px] text-slate-400">
              Código: {error.digest}
            </p>
          )}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Tentar novamente
          </button>
          <button
            type="button"
            onClick={() => void clearAppCachesAndReload()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Limpar cache e recarregar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
