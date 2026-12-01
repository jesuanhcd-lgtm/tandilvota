const C = 'tandil-vota-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => Promise.allSettled(['./tandil-vota.html', './manifest.webmanifest', './icon-192.png'].map(u => c.add(u)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request).then(m => m || caches.match('./tandil-vota.html'))));
});
