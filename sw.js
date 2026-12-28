const V = 'tricolor-12374f2317', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('tricolor-') && x !== V && x !== 'tricolor-font').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') return e.respondWith(caches.match('./', { cacheName: V }).then(r => r || fetch(e.request)));
  if (u.origin === location.origin) return e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  if (u.hostname === 'cdn.jsdelivr.net') e.respondWith(caches.open('tricolor-font').then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok || n.type === 'opaque') c.put(e.request, n.clone()); return n; }))));
});
