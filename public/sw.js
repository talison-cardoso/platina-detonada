const SW_VERSION = 'v12';
const STATIC_CACHE = `platina-detonada-static-${SW_VERSION}`;
const PAGE_CACHE = `platina-detonada-pages-${SW_VERSION}`;
const ASSET_CACHE = `platina-detonada-assets-${SW_VERSION}`;
const ACTIVE_CACHES = [STATIC_CACHE, PAGE_CACHE, ASSET_CACHE];

const IS_DEV_HOST =
  self.location.hostname === 'localhost' ||
  self.location.hostname === '127.0.0.1' ||
  self.location.hostname.startsWith('ais-dev-');

const APP_ROUTES = [
  '/',
  '/detonado',
  '/rotas',
  '/conquistas',
  '/guia',
  '/settings',
];

const PRECACHE_ASSETS = [
  '/manifest.webmanifest',
  '/icons/icon.svg',
  '/icons/logo-topbar-light.svg',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/icons/icon-maskable-512x512.png',
  '/icons/apple-touch-icon.png',
];

let warmingPromise = null;

function normalizeRoutePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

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

function extractStaticAssetUrls(html) {
  const normalized = html.replace(/\\\//g, '/');
  const matches = normalized.match(/\/_next\/static\/[A-Za-z0-9._\-/%]+/g) || [];
  const urls = new Set();

  for (const raw of matches) {
    const clean = raw.replace(/[),;]+$/, '');
    if (
      !clean ||
      clean.endsWith('/') ||
      clean.includes('..') ||
      !/\.(?:js|mjs|css|woff2?|ttf|otf|svg|png|jpg|jpeg|webp)$/i.test(clean)
    ) {
      continue;
    }
    urls.add(clean);
  }

  return urls;
}

async function warmOfflineRoutes() {
  if (IS_DEV_HOST) return;
  if (warmingPromise) return warmingPromise;

  warmingPromise = (async () => {
    try {
      const [pageCache, staticCache] = await Promise.all([
        caches.open(PAGE_CACHE),
        caches.open(STATIC_CACHE),
      ]);
      const discoveredAssets = new Set();

      await Promise.all(
        APP_ROUTES.map(async (route) => {
          try {
            const response = await fetch(route, { cache: 'no-cache' });
            const contentType = response.headers.get('content-type') || '';
            if (!response.ok || !contentType.includes('text/html')) return;

            const htmlClone = response.clone();
            await pageCache.put(route, response.clone());
            const html = await htmlClone.text();
            for (const assetUrl of extractStaticAssetUrls(html)) {
              discoveredAssets.add(assetUrl);
            }
          } catch {
            // Skip individual route errors cleanly so remaining routes still warm
          }
        })
      );

      await Promise.all(
        Array.from(discoveredAssets).map(async (assetPath) => {
          try {
            const existing = await staticCache.match(assetPath);
            if (existing) return;

            const assetRes = await fetch(assetPath);
            const assetUrl = new URL(assetPath, self.location.origin);
            if (isValidAssetResponse(assetUrl, assetRes)) {
              await staticCache.put(assetPath, assetRes);
            }
          } catch {
            // Skip individual asset errors cleanly
          }
        })
      );
    } finally {
      warmingPromise = null;
    }
  })();

  return warmingPromise;
}

function buildOfflineFallbackResponse(routeKey) {
  return new Response(
    `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Platina Detonada — Offline</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; }
    .card { max-width: 420px; width: 100%; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; text-align: center; box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06); }
    h1 { font-size: 18px; margin: 0 0 8px; }
    p { font-size: 13px; color: #475569; line-height: 1.5; margin: 0 0 20px; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
    a, button { font-size: 13px; font-weight: 600; padding: 9px 14px; border-radius: 10px; text-decoration: none; cursor: pointer; border: 1px solid #cbd5e1; background: #fff; color: #0f172a; }
    .primary { background: #dc2626; border-color: #dc2626; color: #fff; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Página indisponível offline</h1>
    <p>A rota <strong>${routeKey.replace(/[<>&"']/g, '')}</strong> ainda não foi salva neste dispositivo para uso sem internet. Abra-a uma vez conectado para deixá-la disponível offline.</p>
    <div class="actions">
      <a class="primary" href="/detonado">Ir para o Detonado</a>
      <a href="/">Início</a>
      <button type="button" onclick="window.location.reload()">Tentar novamente</button>
    </div>
  </div>
</body>
</html>`,
    {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    }
  );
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

// Activate Event - Clean up stale caches, take control immediately, and warm all app routes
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
      if (!IS_DEV_HOST) {
        await warmOfflineRoutes().catch(() => {});
      }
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

  // 2. Navigation / HTML Documents: Strict Network-First, offline lookup by normalized route path
  if (request.mode === 'navigate') {
    const routeKey = normalizeRoutePath(url.pathname);
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((networkResponse) => {
          const contentType = networkResponse.headers.get('content-type') || '';
          if (networkResponse.ok && contentType.includes('text/html')) {
            const clone = networkResponse.clone();
            caches.open(PAGE_CACHE).then((cache) => cache.put(routeKey, clone));
          }
          return networkResponse;
        })
        .catch(async () => {
          const pageCache = await caches.open(PAGE_CACHE);
          const cachedByPath = await pageCache.match(routeKey);
          if (cachedByPath) return cachedByPath;
          const cachedExact = await caches.match(request);
          if (cachedExact) return cachedExact;
          return buildOfflineFallbackResponse(routeKey);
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
        .catch(async () => {
          const staticCache = await caches.open(STATIC_CACHE);
          return (
            (await staticCache.match(request)) ||
            (await staticCache.match(url.pathname)) ||
            (await caches.match(request)) ||
            Response.error()
          );
        })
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

// Listen for client lifecycle messages
self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (event.data.type === 'WARM_OFFLINE_ROUTES' && !IS_DEV_HOST) {
    event.waitUntil(warmOfflineRoutes().catch(() => {}));
  }
});
