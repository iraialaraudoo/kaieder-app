/* Guarda la app para que abra rápido y funcione sin conexión */
const C = 'kaieder-v13';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'app.css', 'app.js', 'data.js', 'img/logo.png']))));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request))));
