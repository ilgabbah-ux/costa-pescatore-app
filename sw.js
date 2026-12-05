// Rete prima, cache solo offline: il gioco si aggiorna da solo a ogni apertura.
const CACHE = 'costa-v6';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache:'no-cache'}).then(r => {
    const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r;
  }).catch(() => caches.match(e.request, {ignoreSearch:true})));
});
