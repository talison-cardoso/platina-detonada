const SW_VERSION = 'v11';
const STATIC_CACHE = `platina-detonada-static-${SW_VERSION}`;
const PAGE_CACHE = `platina-detonada-pages-${SW_VERSION}`;
const ASSET_CACHE = `platina-detonada-assets-${SW_VERSION}`;
const ACTIVE_CACHES = [STATIC_CACHE, PAGE_CACHE, ASSET_CACHE];

const IS_DEV_HOST =
  self.location.hostname === 'localhost' ||
  self.location.hostname === '127.0.0.1' ||
  self.location.hostname.startsWith('ais-dev-');

// Never precache '/' HTML so deployments never serve stale HTML referencing
// deleted Next.js CSS/JS chunk hashes.
const PRECACHE_ASSETS = [
  '/manifest.webmanifest',
  '/icons/icon.svg',
  '/icons/logo-topbar-light.svg',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/icons/icon-maskable-512x512.png',
  '/icons/apple-touch-icon.png',
];

function isValidAssetResponse(url, response) {
  if (!response || !response.ok) return false;
  const contentType = response.headers.get('content-type') || '';

  if (url.pathname.endsWith('.css') && !contentType.includes('text/css')) {
    return false;
  }
  if (
    (url.pathname.endsWith('.js') || url.pathname.endsWith('.mjs')) &&
    !contentType.includes('javascript') &&
    !contentType.includes('ecmascript')
  ) {
    return false;
  }
  return true;
}

// Install Event - Precache icons/manifest in production only, then activate immediately
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      if (!IS_DEV_HOST) {
        const cache = await caches.open(STATIC_CACHE);
        await cache.addAll(PRECACHE_ASSETS).catch(() => {});
      }
      await self.skipWaiting();
    })()
  );
});

// Activate Event - Clean up stale caches and take control immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((name) => IS_DEV_HOST || !ACTIVE_CACHES.includes(name))
          .map((name) => caches.delete(name))
      );
      await self.clients.claim();
    })()
  );
});

// Fetch Event - Bypass completely in dev preview; Network-First for HTML/chunks in prod
self.addEventListener('fetch', (event) => {
  if (IS_DEV_HOST) return;

  const { request } = event;
  if (request.method !== 'GET') return;
  if (!request.url.startsWith('http')) return;

  const url = new URL(request.url);

  // Never intercept HMR, dev cache-busted module requests, or Next.js RSC payloads
  if (
    url.pathname.startsWith('/_next/webpack') ||
    (url.pathname.startsWith('/_next/') && url.searchParams.has('v')) ||
    url.searchParams.has('_rsc') ||
    request.headers.get('rsc') === '1' ||
    request.headers.get('next-router-state-tree') !== null
  ) {
    return;
  }

  // 1. External Sprites, Cropped Sprite API, Fonts, Game Covers & App Icons: Cache-First
  const isCacheFirstAsset =
    url.hostname.includes('raw.githubusercontent.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('fonts.googleapis.com') ||
    url.pathname === '/api/sprite' ||
    url.pathname === '/api/type-icon' ||
    url.pathname === '/fundo_branco.webp' ||
    url.pathname.startsWith('/icons/') ||
    url.pathname.startsWith('/images/');

  if (isCacheFirstAsset) {
    event.respondWith(
      caches.open(ASSET_CACHE).then(async (cache) => {
        const cachedResponse = await cache.match(request);
        if (cachedResponse) {
          return cachedResponse;
        }
        try {
          const networkResponse = await fetch(request);
          if (networkResponse && networkResponse.ok) {
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        } catch {
          return (
            cachedResponse ||
            new Response('Offline Asset Unavailable', { status: 503 })
          );
        }
      })
    );
    return;
  }

  // 2. Navigation / HTML Documents: Strict Network-First (bypass HTTP cache for HTML)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((networkResponse) => {
          const contentType = networkResponse.headers.get('content-type') || '';
          if (networkResponse.ok && contentType.includes('text/html')) {
            const clone = networkResponse.clone();
            caches.open(PAGE_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cachedResponse = await caches.match(request);
          if (cachedResponse) return cachedResponse;
          const fallbackShell = await caches.match('/');
          if (fallbackShell) return fallbackShell;
          return new Response(
            '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Platina Detonada Offline</title></head><body style="font-family:sans-serif;text-align:center;padding:40px;"><h1>Você está offline</h1><p>Conecte-se à internet para sincronizar dados em tempo real.</p></body></html>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          );
        })
    );
    return;
  }

  // 3. Next.js static chunks & optimized images: Network-First with MIME-checked fallback
  if (url.pathname.startsWith('/_next/')) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (isValidAssetResponse(url, networkResponse)) {
            const clone = networkResponse.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(async () => (await caches.match(request)) || Response.error())
    );
    return;
  }

  // 4. API Routes: Never intercept or cache authenticated cloud endpoints
  if (url.pathname.startsWith('/api/cloud/')) {
    return;
  }

  // Network-First (no-store) with Offline Cache Fallback for non-cloud API routes
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(
          async () =>
            (await caches.match(request)) ||
            new Response(JSON.stringify({ error: 'Offline' }), {
              status: 503,
              headers: { 'Content-Type': 'application/json' },
            })
        )
    );
    return;
  }

  // 5. Default: Network-First so app updates always reflect immediately
  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        if (isValidAssetResponse(url, networkResponse)) {
          const clone = networkResponse.clone();
          caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
        }
        return networkResponse;
      })
      .catch(async () => (await caches.match(request)) || Response.error())
  );
});

// Listen for skipWaiting message from client
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
