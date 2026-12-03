
const CACHE = 'coding-lyric-studio-v6.0.0';

const ASSETS = [
  './',
  './index.html',
  './ai-worker.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k =>
          k.startsWith('coding-lyric-studio-') &&
          k !== CACHE
        ).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (
    e.request.method !== 'GET' ||
    new URL(e.request.url).origin !== location.origin ||
    !e.request.url.startsWith(self.registration.scope)
  ) return;

  e.respondWith(
    fetch(e.request).catch(async () => {
      const c = await caches.open(CACHE);
      const hit = await c.match(e.request);

      return hit ||
        (e.request.mode === 'navigate'
          ? await c.match('./index.html')
          : null) ||
        Response.error();
    })
  );
});
