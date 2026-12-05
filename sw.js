// Sakura Kitchen ASMR — network-first service worker.
const CACHE = 'sakura-kitchen-v1';
const ASSETS = [
  './', './index.html', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './fonts/SendFlowers-latin.woff2', './fonts/Nunito-latin.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // network-first so updates land immediately; cache is the offline fallback
  e.respondWith(
    fetch(r)
      .then(resp => { const copy = resp.clone(); caches.open(CACHE).then(c => c.put(r, copy)); return resp; })
      .catch(() => caches.match(r).then(m => m || caches.match('./index.html')))
  );
});
