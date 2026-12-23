// Offline: toont meteen de bewaarde versie en haalt op de achtergrond de nieuwste op.
// Wijzigingen zie je dus vanaf de tweede keer openen.
importScripts('apps.js');
const C = 'apps-v1';
const FILES = ['./', './index.html', './apps.js', './manifest.webmanifest',
  './icons/apps-180.png', './icons/apps-192.png', './icons/apps-512.png',
  './fonts/instrument-sans-latin.woff2', './fonts/instrument-sans-latin-ext.woff2',
  ...(self.APPS || []).filter(a => a.map).flatMap(a => ['./' + a.map + '/', ...(a.icoon ? ['./' + a.icoon] : [])])];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'no-cache' })).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Eigen bestanden: het ?-deel negeren en langs de browsercache gaan (GitHub Pages laat die 10 minuten staan),
// zodat een update na één keer openen echt binnen is. Andere sites, zoals Google Fonts, alleen op het exacte adres:
// anders krijgt elke app de lettertypes van de app die het eerst geopend werd.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const eigen = new URL(e.request.url).origin === location.origin;
  let bewaar = Promise.resolve();
  const net = fetch(e.request, eigen ? { cache: 'no-cache' } : undefined).then(res => {
    if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); bewaar = caches.open(C).then(c => c.put(e.request, cp)); }
    return res;
  });
  e.waitUntil(net.then(() => bewaar, () => {}));
  e.respondWith(caches.match(e.request, { ignoreSearch: eigen }).then(hit => hit || net));
});
