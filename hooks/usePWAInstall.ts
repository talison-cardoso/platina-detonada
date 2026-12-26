'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useIsMounted } from '@/hooks/useIsMounted';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

function subscribeStandalone(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  try {
    const mql = window.matchMedia('(display-mode: standalone)');
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', callback);
    } else if (typeof mql.addListener === 'function') {
      mql.addListener(callback);
    }
    window.addEventListener('appinstalled', callback);
    return () => {
      if (typeof mql.removeEventListener === 'function') {
        mql.removeEventListener('change', callback);
      } else if (typeof mql.removeListener === 'function') {
        mql.removeListener(callback);
      }
      window.removeEventListener('appinstalled', callback);
    };
  } catch {
    return () => {};
  }
}

function getStandaloneSnapshot() {
  if (typeof window === 'undefined') return false;
  try {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    );
  } catch {
    return false;
  }
}

function getStandaloneServerSnapshot() {
  return false;
}

function checkIsIOS() {
  if (typeof window === 'undefined') return false;
  const userAgent = window.navigator.userAgent.toLowerCase();
  return /iphone|ipad|ipod/.test(userAgent) && !(window as unknown as { MSStream?: boolean }).MSStream;
}

function isDevPreviewHost() {
  if (typeof window === 'undefined') return false;
  const { hostname } = window.location;
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname.startsWith('ais-dev-')
  );
}

export function usePWAInstall() {
  const isMounted = useIsMounted();
  const isStandalone = useSyncExternalStore(
    subscribeStandalone,
    getStandaloneSnapshot,
    getStandaloneServerSnapshot
  );
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [hasManuallyInstalled, setHasManuallyInstalled] = useState(false);
  const [swRegistered, setSwRegistered] = useState(false);

  const isIOS = isMounted ? checkIsIOS() : false;
  const isInstalled = isMounted && (isStandalone || hasManuallyInstalled);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isDevHost = isDevPreviewHost();

    // In dev preview, clear any legacy PWA caches so stale chunks never break styles
    if (isDevHost && 'caches' in window) {
      try {
        window.caches
          .keys()
          .then((names) => Promise.all(names.map((name) => window.caches.delete(name))))
          .catch(() => {});
      } catch {
        // Ignore Cache Storage access errors in restricted contexts
      }
    }

    let handleControllerChange: (() => void) | null = null;
    let swRef: ServiceWorkerContainer | null = null;

    // Register Service Worker with updateViaCache: 'none' so deploys update cleanly
    try {
      if ('serviceWorker' in navigator && navigator.serviceWorker) {
        swRef = navigator.serviceWorker;
        const hadController = Boolean(swRef.controller);

        handleControllerChange = () => {
          if (!isDevHost || !hadController) return;
          try {
            if (!window.sessionStorage.getItem('pokeplatina_sw_dev_reloaded')) {
              window.sessionStorage.setItem('pokeplatina_sw_dev_reloaded', '1');
              window.location.reload();
            }
          } catch {
            // Ignore sessionStorage access errors
          }
        };

        swRef.addEventListener('controllerchange', handleControllerChange);

        swRef
          .register('/sw.js', { updateViaCache: 'none' })
          .then((registration) => {
            setSwRegistered(true);

            if (registration.waiting) {
              registration.waiting.postMessage({ type: 'SKIP_WAITING' });
            }

            registration.addEventListener('updatefound', () => {
              const installing = registration.installing;
              if (!installing) return;
              installing.addEventListener('statechange', () => {
                if (
                  installing.state === 'installed' &&
                  navigator.serviceWorker?.controller
                ) {
                  installing.postMessage({ type: 'SKIP_WAITING' });
                }
              });
            });

            registration.update().catch(() => {});

            if (!isDevHost && navigator.onLine !== false) {
              swRef?.ready
                .then((readyReg) => {
                  readyReg.active?.postMessage({ type: 'WARM_OFFLINE_ROUTES' });
                })
                .catch(() => {});
            }
          })
          .catch((err) => console.warn('Falha ao registrar Service Worker:', err));
      }
    } catch {
      // Ignore Service Worker SecurityError in restricted/sandboxed contexts
    }

    const handleOnlineWarmup = () => {
      if (isDevHost || !swRef) return;
      swRef.ready
        .then((readyReg) => {
          readyReg.active?.postMessage({ type: 'WARM_OFFLINE_ROUTES' });
        })
        .catch(() => {});
    };

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setHasManuallyInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('online', handleOnlineWarmup);
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      if (handleControllerChange && swRef) {
        try {
          swRef.removeEventListener('controllerchange', handleControllerChange);
        } catch {
          // Ignore teardown errors
        }
      }
      window.removeEventListener('online', handleOnlineWarmup);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setHasManuallyInstalled(true);
        setDeferredPrompt(null);
        return true;
      }
      return false;
    } catch (err) {
      console.warn('Erro ao disparar prompt de instalação:', err);
      return false;
    }
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    swRegistered,
    install,
  };
}
