'use client';

import { useEffect } from 'react';

const CHUNK_RELOAD_KEY = 'platina_detonada_chunk_reload_at';
const CHUNK_RELOAD_COOLDOWN_MS = 15_000;

function isChunkLoadError(error: Error): boolean {
  return (
    error.name === 'ChunkLoadError' ||
    /loading chunk|failed to fetch dynamically imported module|css chunk/i.test(
      error.message || ''
    )
  );
}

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

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const chunkError = isChunkLoadError(error);

  useEffect(() => {
    console.error('Erro global capturado:', error);

    if (!chunkError) return;
    try {
      const lastAttempt = Number(
        window.sessionStorage.getItem(CHUNK_RELOAD_KEY) || '0'
      );
      const now = Date.now();
      if (!lastAttempt || now - lastAttempt > CHUNK_RELOAD_COOLDOWN_MS) {
        window.sessionStorage.setItem(CHUNK_RELOAD_KEY, String(now));
        window.location.reload();
      }
    } catch {
      // Ignore sessionStorage restrictions and keep manual recovery buttons available
    }
  }, [chunkError, error]);

  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-[#f7f7f8] text-slate-900 antialiased flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center shadow-sm space-y-4">
          <h1 className="text-lg font-bold text-slate-900">
            {chunkError
              ? 'Recarregando versão atualizada'
              : 'Falha ao carregar o aplicativo'}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {chunkError
              ? 'Um arquivo do aplicativo demorou para responder ou ficou desatualizado após a última atualização. Limpar o cache e recarregar resolve o problema.'
              : 'Ocorreu um erro inesperado no carregamento. Limpar o cache local e recarregar costuma resolver após novas atualizações.'}
          </p>
          {error.digest && (
            <p className="font-mono text-xs text-slate-400">
              Código: {error.digest}
            </p>
          )}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => reset()}
              className="w-full sm:w-auto rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Tentar novamente
            </button>
            <button
              type="button"
              onClick={() => void clearAppCachesAndReload()}
              className="w-full sm:w-auto rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 transition-colors"
            >
              Limpar cache e recarregar
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
