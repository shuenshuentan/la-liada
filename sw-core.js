// Offline support, shared by the three apps. Each app's sw.js sets NAME, VERSION and SHELL first.
// Network first, so a new version shows up as soon as it's published; the cache is for when the phone is offline.
// Only this app's own caches are cleaned up: other apps live on the same address.
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(NAME + VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(NAME) && k !== NAME + VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(NAME + VERSION);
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
