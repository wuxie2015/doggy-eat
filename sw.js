// Offline-first PWA Service Worker for Doggy Feed (v1.5)
// Pre-caches only the lightweight first-screen shell (< 2.5MB); lazy-caches Shiba & extra assets on demand.

const CACHE_NAME = 'doggy-feed-v1.5.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './feeding-demo.css',
  './manifest.webmanifest',
  './assets/golden-retriever.glb',
  './assets/lebombo-room.webp',
  './assets/wood-floor.webp',
  './assets/blinds-512.hdr',
  './assets/dog-retriever.webp',
  './assets/dog-black.webp',
  './assets/dog-shiba.webp',
  './assets/dog-chew-crisp.mp3',
  './assets/dog-chew-soft.mp3',
  './assets/dog-bark.mp3',
  './assets/goodbye.mp3',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(CORE_ASSETS.map(url => cache.add(url))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML & main bundle so updates land quickly; cache-first for heavy binary assets
  const isShell = url.pathname.endsWith('/') || url.pathname.endsWith('.html') || url.pathname.endsWith('.js') || url.pathname.endsWith('.css');
  if (isShell) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match(request)),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
        }
        return response;
      });
    }),
  );
});
