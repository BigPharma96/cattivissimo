/* Cattivissimo Impostor — service worker.
   I file arrivano prima dalla rete: gli aggiornamenti si vedono da soli.
   La copia salvata serve solo quando la rete manca o è lenta.
   config.js NON viene mai messo in cache: così le chiavi Firebase
   aggiornate vengono lette subito senza svuotare la cache a mano. */

const CACHE_VERSION = 'cattivissimo-v7.1';

const SHELL = [
  './',
  './index.html',
  './app.js',
  './words.js',
  './i18n.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-64.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.pathname.endsWith('/config.js')) return;          // mai in cache
  if (url.origin !== self.location.origin) return;          // Firebase e font: sempre dalla rete

  // prima la rete, così un aggiornamento su GitHub arriva subito;
  // la copia salvata serve se la rete manca o è troppo lenta
  e.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const saved = await cache.match(e.request, { ignoreSearch: true });
    const live = fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res.ok) cache.put(e.request.url.split('?')[0], res.clone()).catch(() => {});
      return res;
    });
    live.catch(() => {});
    if (!saved) return live.catch(() => cache.match('./index.html'));
    return Promise.race([live, new Promise(r => setTimeout(r, 4000, saved))]).catch(() => saved);
  })());
});
