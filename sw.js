// Offline: toont meteen de bewaarde versie en haalt op de achtergrond de nieuwste op.
// Wijzigingen zie je dus vanaf de tweede keer openen.
importScripts('apps.js');
const C = 'apps-v1';
const FILES = ['./', './index.html', './apps.js', './manifest.webmanifest',
  './icons/apps-180.png', './icons/apps-192.png', './icons/apps-512.png',
  ...(self.APPS || []).filter(a => a.map).flatMap(a => ['./' + a.map + '/', ...(a.icoon ? ['./' + a.icoon] : [])])];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
