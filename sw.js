// Offline: toont meteen de bewaarde versie en haalt op de achtergrond de nieuwste op. Is die anders dan wat er op het
// scherm staat, dan laat de pagina een balk zien (het stuk "versie" in elke app). Het hoofdscherm haalt ook alle andere
// apps op, zodat na één keer openen alles bijgewerkt is.
importScripts('apps.js');
const C = 'apps-v1';
const APPS = (self.APPS || []).filter(a => a.map);
const PAGINAS = ['./', './index.html', './apps.js', './manifest.webmanifest', './loempia/', ...APPS.map(a => './' + a.map + '/')];
const FILES = [...PAGINAS,
  './icons/apps-180.png', './icons/apps-192.png', './icons/apps-512.png',
  './fonts/instrument-sans-latin.woff2', './fonts/instrument-sans-latin-ext.woff2',
  ...APPS.filter(a => a.icoon).map(a => './' + a.icoon)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'no-cache' })).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const adres = f => new URL(f, location.href).href;
const zuiver = u => { const { origin, pathname } = new URL(u); return origin + pathname }; // zonder het deel na ? en #
// Haalt een bestand op en bewaart het. Langs de browsercache (no-cache), want GitHub Pages laat die 10 minuten staan.
async function haal(naam) {
  const res = await fetch(naam, { cache: 'no-cache' });
  if (!res.ok || res.redirected) throw new Error(naam);
  const cp = res.clone();
  await (await caches.open(C)).put(naam, cp);
  return res;
}
// Een merkteken per versie, uitgerekend uit de inhoud. De datum van een bestand zegt niets: die verandert bij elke
// publicatie, ook als het bestand zelf gelijk blijft. Bij het hoofdscherm telt apps.js mee.
const home = naam => naam === adres('./') || naam === adres('./index.html');
async function merk(antwoorden) {
  const t = await Promise.all(antwoorden.map(r => r.text()));
  return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t.join('\n'))))));
}
const nieuwste = async naam => merk(await Promise.all([naam, ...(home(naam) ? [adres('./apps.js')] : [])].map(haal)));

const open = new Map(); // per pagina: het merkteken van wat hij te zien kreeg (oud) en van wat er online staat (nieuw)
let bezig = null;
const alles = () => bezig ||= Promise.all(PAGINAS.map(f => haal(adres(f)).catch(() => {}))).finally(() => { bezig = null });

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const naam = zuiver(e.request.url), hit = caches.match(naam);
  if (e.request.mode !== 'navigate') {
    const net = hit.then(() => haal(naam));
    e.waitUntil(net.catch(() => {}));
    e.respondWith(hit.then(r => r || net.catch(() => fetch(e.request))));
    return;
  }
  // Eerst het merkteken van precies deze bewaarde versie, dan pas ophalen: ophalen schrijft eroverheen.
  const oud = hit.then(async r => {
    if (!r) return null;
    const cp = r.clone(), lijst = home(naam) && await caches.match(adres('./apps.js'));
    return merk(lijst ? [cp, lijst] : [cp]);
  });
  const nieuw = oud.then(() => nieuwste(naam));
  open.set(naam, { oud, nieuw });
  e.waitUntil(nieuw.then(() => home(naam) && alles()).catch(() => {}));
  e.respondWith(hit.then(r => r || fetch(e.request)));
});

// Een pagina vraagt of er een nieuwere versie is dan hij toont. mijn: zijn merkteken, of null als hij net open is.
self.addEventListener('message', e => {
  const naam = zuiver(e.source.url), o = open.get(naam);
  e.waitUntil((async () => {
    let { mijn } = e.data;
    const later = !!mijn; // niet net geopend, maar teruggekomen
    const nieuw = !mijn && o ? o.nieuw : nieuwste(naam);
    nieuw.catch(() => {}); // offline: dan is er niets te melden
    if (!mijn) mijn = o && await o.oud || await nieuw;
    e.source.postMessage({ versie: mijn });
    if (await nieuw !== mijn) e.source.postMessage({ nieuw: true });
    if (later && home(naam)) await alles();
  })().catch(() => {}));
});
