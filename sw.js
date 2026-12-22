// Offline support. Network first, so a new version shows up as soon as it's published;
// the cache is only used when the phone is offline (or the network is very slow).
// When you change any file, bump VERSION so phones pick up the new one.
const VERSION = 'laliada-v3';
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'content.js', 'progress.js', 'fonts/rubik.woff2', 'manifest.webmanifest', 'icons/icon-192-g8.png', 'icons/icon-512-g8.png', 'icons/apple-touch-icon-g8.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      const slow = new Promise((_, reject) => setTimeout(() => reject(new Error('slow')), 4000));
      const res = await Promise.race([fetch(e.request, { cache: 'no-cache' }), slow]);
      if (res && res.ok) cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
