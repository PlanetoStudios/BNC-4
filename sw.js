// Brand New Criminal 4: funciona offline depois de aberto uma vez (rede primeiro, cache como reserva)
const VERSAO = 'bnc4-v6';
const ARQS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQS)).then(() => self.skipWaiting()).catch(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(resp => { if (resp.ok && new URL(e.request.url).origin === location.origin) { const cp = resp.clone(); caches.open(VERSAO).then(c => c.put(e.request, cp)); } return resp; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
