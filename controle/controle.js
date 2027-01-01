// Controle voor wie aan de apps sleutelt. Hoort niet bij de apps zelf: het hoofdscherm en sw.js gebruiken dit bestand niet.
//   node controle/controle.js             alles
//   node controle/controle.js klaverjas   alleen de schermen van één app
// Nodig: Node met Playwright. De browser die Playwright kent wordt gebruikt; met KANAAL=msedge is dat Edge.
// De namen en scores hieronder zijn verzonnen.
const fs = require('fs'), path = require('path'), http = require('http');
const MAP = path.join(__dirname, '..'), alleen = process.argv[2];
const lees = f => fs.readFileSync(path.join(MAP, f), 'utf8').replace(/\r\n/g, '\n');
global.self = {}; require('../apps.js');
const APPS = self.APPS.map(a => a.map), PAGINA = Object.fromEntries([...APPS, 'sjabloon'].map(a => [a, lees(a + '/index.html')])); PAGINA.home = lees('index.html');
let goed = 0; const fouten = [];
const ok = (klopt, wat) => { if (klopt) goed++; else { fouten.push(wat); console.log('  FOUT ' + wat) } };
const is = (a, b, wat) => ok(JSON.stringify(a) === JSON.stringify(b), `${wat}: ${JSON.stringify(a)}, verwacht ${JSON.stringify(b)}`);

// ---------- 1. Kopieën die gelijk moeten zijn ----------
function kopieen() {
  const blok = {};
  for (const [a, t] of Object.entries(PAGINA)) {
    const thema = t.match(/^\/\* -+ Thema:[\s\S]*?(?=^\/\* -+ )/m);
    ok(thema, `${a}: thema-blok ontbreekt`);
    if (thema) (blok.thema ??= {})[a] = thema[0].trim().replace(/url\((\.\.\/)?fonts/g, 'url(fonts');
    for (const m of t.matchAll(/^\/\* gedeeld: (.+?) \*\/\n([\s\S]*?)^\/\* einde gedeeld \*\/$/gm)) (blok[m[1]] ??= {})[a] = m[2];
    is((t.match(/\/\* gedeeld: /g) || []).length, (t.match(/\/\* einde gedeeld/g) || []).length, `${a}: aantal "gedeeld" en "einde gedeeld"`);
  }
  for (const [naam, per] of Object.entries(blok)) {
    const [eerste] = Object.keys(per);
    for (const a in per) ok(per[a] === per[eerste], `gedeeld stuk "${naam}" verschilt tussen ${eerste} en ${a}`);
  }
  // rekenregels die letterlijk op het hoofdscherm staan
  const plat = s => s.replace(/\s+/g, ' ').trim(), home = plat(PAGINA.home);
  const REGELS = { klaverjas: ['function calc', 'const other=', 'const meer='], boerenbridge: ['const laatste=', 'const punten=', 'const totalen='], scorebord: ['const totalen=', 'const beste=', 'const isKlaar='],
    darten: ['const kapot=', 'function speel'], yahtzee: ['const BONUS=', 'const boven=', 'const totaal=', 'const gevuld=', 'const beurt='] };
  for (const a in REGELS) for (const r of REGELS[a]) {
    const regels = PAGINA[a].split('\n'), i = regels.findIndex(x => x.startsWith(r));
    const eind = r.startsWith('function') ? regels.findIndex((x, j) => j > i && x === '}') : i;
    ok(i >= 0 && home.includes(plat(regels.slice(i, eind + 1).join(' ')).replace(/;$/, '')), `${a}: "${r}" is op het hoofdscherm anders`);
  }
}

// ---------- 2. De puntentelling ----------
// Haalt losse functies uit een app en voert ze uit zonder scherm.
const stuk = (a, van, tot) => { const t = PAGINA[a], i = t.indexOf(van); return t.slice(i, t.indexOf(tot, i)) };
function rekenen() {
  // Klaverjas
  const K = new Function(stuk('klaverjas', 'const other=', '\n') + stuk('klaverjas', 'function calc', '\n\nfunction render') + ';return calc')();
  const kj = (r, a, b, wat) => { const c = K({ go: 'a', pa: 0, pb: 0, ra: 0, rb: 0, pit: false, verz: null, ...r }); is([c.a, c.b], [a, b], 'klaverjas ' + wat) };
  kj({ pa: 100, pb: 62 }, 100, 62, 'gehaald'); kj({ pa: 81, pb: 81 }, 0, 162, 'gelijk is nat'); kj({ pa: 70, pb: 92, ra: 20 }, 0, 182, 'nat met roem');
  kj({ pa: 70, pb: 92, ra: 50 }, 120, 92, 'gehaald door roem'); kj({ pa: 162, pb: 0, pit: true, ra: 20 }, 282, 0, 'pit'); kj({ go: 'b', pa: 100, pb: 62 }, 162, 0, 'zij nat');
  kj({ pa: 100, pb: 62, verz: 'a', ra: 20, rb: 50 }, 0, 232, 'verzaakt');
  // Boerenbridge
  const B = new Function(stuk('boerenbridge', 'const laatste=', '\n') + stuk('boerenbridge', 'const punten=', '\n') + ';return punten')(), V = { goed: 10, slag: 3, fout: 3 };
  const bb = (bod, slag, w, wat, verz) => is(B(V, { bod: [bod], slag: [slag], verz }, 0), w, 'boerenbridge ' + wat);
  const bt = (T, k, bod, slag, w, wat, verz, j = 0) => is(B({ max: 5, vorm: 'opneer', ...T }, { k, bod: [bod], slag: [slag], verz }, 0, j), w, 'boerenbridge ' + wat);
  const TL = new Function(stuk('boerenbridge', 'const TELLING=', '\n};') + '\n};return TELLING')(), Z = TL.zonder, K0 = TL.skull; is([TL.gewoon.goed, TL.gewoon.slag, TL.gewoon.fout, TL.gewoon.nul], [10, 3, 3, 0], 'boerenbridge gewoon is de oude telling');
  bt(Z, 5, 2, 2, 12, 'zonder straf, gehaald'); bt(Z, 5, 0, 0, 10, 'zonder straf, nul'); bt(Z, 5, 3, 0, 0, 'zonder straf, mis'); bt(Z, 5, 2, 2, -10, 'zonder straf, verzaakt', 0);
  bt(K0, 5, 2, 2, 40, 'skull king, gehaald'); bt(K0, 5, 2, 4, -20, 'skull king, mis'); bt(K0, 5, 0, 0, 50, 'skull king, nul'); bt(K0, 5, 0, 1, -50, 'skull king, nul mis'); bt(K0, 5, 0, 3, -50, 'skull king, nul drie mis'); bt(K0, 1, 0, 0, 10, 'skull king, nul met een kaart');
  bt(K0, 5, 0, 0, -10, 'skull king, nul verzaakt', 0); bt(K0, 5, 0, 1, -60, 'skull king, nul mis en verzaakt', 0); bt(K0, 5, 2, 2, -10, 'skull king, verzaakt', 0);
  for (const [vorm, n] of [['opneer', 9], ['neerop', 9], ['op', 5], ['neer', 5]]) for (let j = 0; j < n; j++) bt({ ...V, dubbel: true, vorm }, 3, 2, 2, j === n - 1 ? 32 : 16, `dubbel, ${vorm}, ronde ${j + 1}`, undefined, j);
  bt({ ...V, dubbel: true }, 1, 0, 1, -26, 'dubbel, ook de straf', 0, 8);
  // potjes van voor de keuze van een telling (zonder nul en dubbel) houden precies dezelfde stand
  const OUD = (S, r, i) => r.verz !== i && r.bod[i] === r.slag[i] ? S.goed + S.slag * r.slag[i] : (r.verz === i ? -10 : 0) - S.fout * Math.abs(r.bod[i] - r.slag[i]); let anders = 0;
  for (const goed of [0, 5, 10, 20]) for (const slag of [0, 1, 3, 10]) for (const fout of [0, 1, 3, 10]) for (let b = 0; b < 6; b++) for (let s = 0; s < 6; s++) for (const verz of [undefined, 0, 1]) for (const j of [0, 8]) { const S = { goed, slag, fout, max: 5, vorm: 'opneer' }, r = { k: 5, bod: [b], slag: [s], verz }; if (B(S, r, 0, j) !== OUD(S, r, 0)) anders++ }
  is(anders, 0, 'boerenbridge: oude potjes tellen anders');
  bb(2, 2, 16, 'gehaald'); bb(0, 0, 10, 'nul'); bb(2, 3, -3, 'eentje te veel'); bb(3, 0, -9, 'drie te weinig'); bb(2, 2, -10, 'verzaakt', 0); bb(2, 3, -13, 'verzaakt en mis', 0);
  // Darten
  const D = new Function(stuk('darten', 'const kapot=', '\n\n// ---------- Uitgooien') + stuk('darten', 'const VAK=', '\n// ---------- Tekenen') + ';return{speel,uitgooi,SOM}')();
  const S = { spelers: ['a', 'b'], van: 101, dubbel: true };
  is(D.speel(S, { begin: 0, beurten: [60, 20, 40, 81] }), { over: [1, 0], w: 1, beurt: 0 }.w === 1 ? { over: [41, 0], w: 1, beurt: 0 } : 0, 'darten kapot en uit');
  is(D.uitgooi(170, true), ['T20', 'T20', 'Bull'], 'darten 170'); is(D.uitgooi(169, true), null, 'darten 169'); is(D.uitgooi(40, true), ['D20'], 'darten 40');
  for (let o = 2; o <= 170; o++) { const u = D.uitgooi(o, true); if (u) is(u.reduce((t, x) => t + (x === 'Bull' ? 50 : x[0] === 'T' ? 3 * x.slice(1) : x[0] === 'D' ? 2 * x.slice(1) : +x), 0), o, 'darten som ' + o) }
  is([163, 166, 169, 172, 173, 175, 176, 178, 179].filter(x => D.SOM.has(x)), [], 'darten onmogelijke worpen');
  // Yahtzee
  const Y = new Function('let S={},D;' + stuk('yahtzee', '// ---------- De soorten', '// ---------- Gegevens') + stuk('yahtzee', '// LET OP: het hoofdscherm', '// ---------- Tekenen')
    + ';return{SOORT,AANTAL,vakken,tel,keuze,opties,totaal,beurt,zet:o=>{S=o}}')();
  const p = (soort, k, d) => { d = [...d].map(Number); return Y.vakken({ soort }).find(v => v.k === k).f(d, Y.tel(d)) };
  for (const [soort, k, d, w] of [['yahtzee', 'b3', '33312', 9], ['yahtzee', 'g3', '33312', 12], ['yahtzee', 'g3', '33412', 0], ['yahtzee', 'g4', '66661', 25], ['yahtzee', 'fh', '33322', 25], ['yahtzee', 'fh', '33332', 0],
    ['yahtzee', 'fh', '55555', 0], ['yahtzee', 'ks', '12346', 30], ['yahtzee', 'ks', '34561', 30], ['yahtzee', 'ks', '12356', 0], ['yahtzee', 'gs', '23456', 40], ['yahtzee', 'gs', '12346', 0], ['yahtzee', 'yz', '44444', 50],
    ['yahtzee', 'ka', '12345', 15], ['yatzy', 'p1', '33441', 8], ['yatzy', 'p2', '33441', 14], ['yatzy', 'p2', '33331', 0], ['yatzy', 'g3', '44421', 12], ['yatzy', 'g4', '44441', 16], ['yatzy', 'ks', '12345', 15],
    ['yatzy', 'ks', '23456', 0], ['yatzy', 'gs', '23456', 20], ['yatzy', 'fh', '66655', 28], ['yatzy', 'fh', '66666', 0], ['maxi', 'p3', '112233', 12], ['maxi', 'p3', '111122', 0], ['maxi', 'g5', '444441', 20],
    ['maxi', 'vs', '123456', 21], ['maxi', 'fh', '333222', 13], ['maxi', 'vi', '666555', 33], ['maxi', 'vi', '666665', 0], ['maxi', 'to', '555522', 24], ['maxi', 'yz', '666666', 100]]) is(p(soort, k, d), w, `${soort} ${k} ${d}`);
  for (const s in Y.SOORT) is(Y.vakken({ soort: s }).length, Y.AANTAL[s], s + ' aantal vakjes');
  const kaart = (k, x) => Y.zet({ soort: 'yahtzee', extra: true, dwang: false, spelers: ['a'], begin: 0, kaart: [k], ...x }), vier = [4, 4, 4, 4, 4];
  kaart({ yz: 50 }); let r = Y.keuze(0, vier); is([r.x, r.p], [1, { b4: 20 }], 'yahtzee joker eerst boven');
  kaart({ yz: 50, b4: 12 }); r = Y.keuze(0, vier); is([r.x, r.p.fh, r.p.ks, r.p.gs, r.p.b1], [1, 25, 30, 40, undefined], 'yahtzee joker onder');
  kaart({ yz: 0, b4: 12 }); r = Y.keuze(0, vier); is([r.x, r.p.fh], [0, 25], 'yahtzee joker zonder bonus');
  kaart({ b1: 3 }, { dwang: true }); is(Y.keuze(0).open.map(v => v.k), ['b2'], 'yahtzee gedwongen');
  const T = (soort, k) => Y.totaal({ soort, kaart: [k] }, 0);
  is(T('yahtzee', { b1: 3, b2: 6, b3: 9, b4: 12, b5: 15, b6: 18 }), 98, 'yahtzee bonus'); is(T('yahtzee', { b1: 2, b2: 6, b3: 9, b4: 12, b5: 15, b6: 18 }), 62, 'yahtzee net geen bonus');
  is(T('yahtzee', { b1: 5, b2: 10, b3: 15, b4: 20, b5: 25, b6: 30, g3: 30, g4: 30, fh: 25, ks: 30, gs: 40, yz: 50, ka: 30, x: 12 }), 1575, 'yahtzee hoogste score');
}

// ---------- 3. De schermen ----------
const N = ['Anne', 'Bram', 'Chris', 'Daan', 'Eva', 'Femke', 'Gijs', 'Hendrik-Jan'];
const rij = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const kj = n => ({ names: ['Wij', 'Zij'], max: 16, sample: false, rounds: rij(n, i => ({ go: i % 2 ? 'a' : 'b', pa: i % 3 ? 100 : 62, pb: i % 3 ? 62 : 100, ra: i % 4 ? 0 : 20, rb: 0, pit: false, verz: null })) });
const bb = (n, spelers = N.slice(0, 4)) => ({ spelers, bezig: true, deler: 0, max: 5, vorm: 'opneer', som: false, goed: 10, slag: 3, fout: 3,
  rondes: [1, 2, 3, 4, 5, 4, 3, 2, 1].slice(0, n).map((k, j) => ({ k, bod: spelers.map((_, i) => i === j % 2 ? k : 0), slag: spelers.map((_, i) => i ? 0 : k) })) });
const ya = (vol, spelers = N.slice(0, 4), soort = 'yahtzee') => ({ spelers, bezig: true, soort, dwang: false, extra: true, begin: 0,
  kaart: spelers.map((_, i) => vol ? { b1: 3, b2: 6, b3: 9, b4: 12, b5: 15, b6: 18, g3: 20 + i, g4: 0, fh: 25, ks: 30, gs: 40, yz: 50, ka: 22 } : i < 2 ? { b1: 3, b6: 24, fh: 25 } : { b1: 2, b2: 6 }),
  oud: [{ d: '2026-11-02', s: 'yahtzee', g: false, n: N.slice(0, 2), t: [210, 243] }] });
const da = (beurten, legs = []) => ({ spelers: N.slice(0, 2), bezig: true, van: 501, dubbel: true, begin: 0, beurten, legs });
const sb = (rondes, x = {}) => ({ spelers: N.slice(0, rondes[0].length), bezig: true, laag: false, tot: 0, rondes, ...x });
const lo = { tents: [{ name: 'Gouden Rol', loc: 'Markt', scores: { smaak: 5, knap: 4, saus: 3 }, notes: '' }, { name: 'Lin', loc: '', scores: { smaak: 3 }, notes: 'Lekker knapperig' }], cur: 0 };
const oud = (x, L) => ({ potjes: L.map(([d, n, t, o]) => ({ d, n, t, ...x, ...o })) });
const EERDER = {
  klaverjas: oud({ r: 16, v: 16 }, [['2026-11-02', ['Wij', 'Zij'], [1714, 1628]], ['2026-11-09', ['Wij', 'Zij'], [1204, 1911]], ['2026-12-20', ['Jan en Piet', 'Zij'], [810, 640], { r: 7 }]]),
  boerenbridge: oud({ r: 15, v: 15 }, rij(12, i => ['2026-11-' + String(i + 10), N.slice(i % 3, 4 + i % 3), [148 - i, 93 + 2 * i, -12, 101]])),
  scorebord: oud({ r: 9, l: false }, [['2026-10-31', N.slice(0, 3), [312, 280, 401]], ['2026-12-01', N, [31, 28, 41, 60, 71, 80, 29, 90], { l: true }]]),
  darten: { potjes: [{ d: '2026-12-05', n: N.slice(0, 2), v: 501, l: [3, 1], s: [2004, 1710], k: [41, 40], b: [140, 180] }, { d: '2026-12-06', n: ['Anne'], v: 301, l: [2], s: [602], k: [14], b: [100] }] },
};
const SKULL = { goed: 0, slag: 20, fout: 10, nul: 10, dubbel: true };
const NAMEN = { 'spelers-v1': { namen: N } };
// per app: de stand, en wat er dan ergens op het scherm moet staan (gelijk aan de versie van december 2026)
const STAND = {
  klaverjas: { leeg: {}, bezig: { 'klaverjas-v1': kj(9) }, klaar: { 'klaverjas-v1': kj(16), 'klaverjas-v1-oud': EERDER.klaverjas }, eerder: { ...NAMEN, 'klaverjas-v1-oud': EERDER.klaverjas } },
  boerenbridge: { leeg: {}, bezig: { 'boerenbridge-v1': bb(4) }, klaar: { 'boerenbridge-v1': bb(9), 'boerenbridge-v1-oud': EERDER.boerenbridge }, acht: { 'boerenbridge-v1': bb(4, N) }, skull: { 'boerenbridge-v1': { ...bb(9), ...SKULL }, 'boerenbridge-v1-oud': EERDER.boerenbridge }, skullacht: { 'boerenbridge-v1': { ...bb(8, N), ...SKULL } }, eigen: { ...NAMEN, 'boerenbridge-v1': { ...bb(0), bezig: false, goed: 5 } }, bonus: { ...NAMEN, 'boerenbridge-v1': { ...bb(0), bezig: false, bonus: [0, 5, 0, 0] } }, bonusacht: { 'boerenbridge-v1': { ...bb(4, N), bonus: [20, 0, 5, 0, 0, 0, 0, 10] } }, eerder: { ...NAMEN, 'boerenbridge-v1-oud': EERDER.boerenbridge } },
  yahtzee: { leeg: {}, bezig: { 'yahtzee-v1': ya(0) }, klaar: { 'yahtzee-v1': ya(1) }, zes: { 'yahtzee-v1': ya(0, N.slice(0, 6), 'maxi') }, eerder: { ...NAMEN, 'yahtzee-v1': { ...ya(1), bezig: false, kaart: [] } } },
  darten: { leeg: {}, bezig: { 'darten-v1': da([60, 45, 100, 26]) }, klaar: { 'darten-v1': da([180, 45, 180, 26, 141], [{ begin: 1, beurten: [60, 60] }]) }, eerder: { ...NAMEN, 'darten-v1-oud': EERDER.darten } },
  scorebord: { leeg: {}, bezig: { 'scorebord-v1': sb([[90, 20, 30, 40], [5, 5, 5, 5]]) }, klaar: { 'scorebord-v1': sb([[90, 20, 30], [15, 5, 5]], { tot: 100 }), 'scorebord-v1-oud': EERDER.scorebord }, lang: { 'scorebord-v1': sb([[1250, 990, -1250, 40, 12500, 3]]) }, eerder: { ...NAMEN, 'scorebord-v1-oud': EERDER.scorebord } },
  keuren: { leeg: {}, bezig: { 'loempia-v1': lo } },
  stretch: { leeg: {}, bezig: { 'stretch-v1': { dagen: ['2026-12-24'], avond: ['2026-12-23'], geluid: true, sessie: null } } },
  sjabloon: { leeg: {} },
};
STAND.home = { leeg: {}, bezig: Object.assign({}, ...APPS.map(a => STAND[a].bezig)), klaar: Object.assign({}, ...APPS.map(a => STAND[a].klaar || STAND[a].bezig)) };
const MATEN = ['15px', '18px', '24px', '44px', '66px', '152px'];

// Een kleine server. erbij: { 'darten/index.html': tekst } plakt iets achter een bestand, alsof er een nieuwe versie online staat.
const TYPE = { html: 'text/html', js: 'text/javascript', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
const serveer = (erbij = {}) => http.createServer((q, s) => {
  let f = path.join(MAP, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { 'Content-Type': TYPE[f.split('.').pop()] || 'text/plain' }); s.end(e ? '' : Buffer.concat([d, Buffer.from(erbij[path.relative(MAP, f).replace(/\\/g, '/')] || '')])) });
}).listen(0);

async function schermen(browser, U) {
  const open = async (data, o = {}) => {
    const c = await browser.newContext({ viewport: { width: 393, height: 759 }, serviceWorkers: 'block', ...o });
    await c.addInitScript(d => { if (!sessionStorage.gevuld) { for (const k in d) localStorage[k] = typeof d[k] === 'string' ? d[k] : JSON.stringify(d[k]); sessionStorage.gevuld = 1 } }, data);
    const p = await c.newPage(); p.setDefaultTimeout(5000); p.mis = []; p.on('pageerror', e => p.mis.push(e.message));
    p.on('request', r => { if (!r.url().startsWith(U) && !r.url().startsWith('data:')) p.mis.push('verzoek naar ' + r.url()) }); return p;
  };
  const VORM = [['licht', {}], ['donker', { colorScheme: 'dark', viewport: { width: 393, height: 852 } }], ['smal', { viewport: { width: 360, height: 640 } }], ['liggend', { viewport: { width: 759, height: 393 } }]];
  const werk = [];
  for (const a in STAND) if (!alleen || a === alleen) for (const s in STAND[a]) for (const [v, o] of VORM) werk.push(async () => {
    const p = await open(STAND[a][s], o), wat = `${a}, ${s}, ${v}`;
    await p.goto(U + (a === 'home' ? '' : a + '/')); await p.evaluate(() => document.fonts.ready); ok(await p.evaluate(() => [...document.fonts].some(f => f.status === 'loaded')), `${a}: letter niet geladen`);
    const meet = () => p.evaluate(() => {
      const zicht = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden' };
      const top = document.querySelector('dialog[open]') || document, uit = { breed: document.documentElement.scrollWidth - innerWidth, klein: [], maat: [], leeg: [] };
      for (const e of top.querySelectorAll('button,a,select,input,textarea')) if (zicht(e)) {
        const r = e.getBoundingClientRect(), l = (e.closest('label') || e.closest('tr') || e).getBoundingClientRect(), n = e.id || e.className || e.textContent.trim().slice(0, 15);
        if (Math.max(r.height, l.height) < 43.5 || Math.max(r.width, l.width) < 40) uit.klein.push(`${n} ${Math.round(r.width)}x${Math.round(r.height)}`);
        if (!(e.textContent.trim() || e.getAttribute('aria-label') || e.labels?.length)) uit.leeg.push(n);
      }
      for (const e of top.querySelectorAll('*')) if (zicht(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) uit.maat.push(getComputedStyle(e).fontSize);
      uit.maat = [...new Set(uit.maat)]; return uit;
    });
    const kijk = async wat => {
      const m = await meet();
      ok(m.breed <= 0, `${wat}: ${m.breed}px te breed`); is(m.klein, [], `${wat}: te kleine knoppen`); is(m.leeg, [], `${wat}: knoppen zonder naam`);
      if (a !== 'stretch') is(m.maat.filter(x => !MATEN.includes(x)), [], `${wat}: lettergrootte buiten de reeks`);
    };
    await kijk(wat);
    if (await p.locator('#menuknop:visible').count()) {
      await p.click('#menuknop'); await kijk(wat + ', menu'); ok(await p.locator('#mdicht').isVisible(), `${wat}: menu gaat niet open`);
      await p.click('#mdicht'); ok(!await p.locator('#menu').isVisible(), `${wat}: menu gaat niet dicht`);
    }
    is(p.mis, [], `${wat}: meldingen`); await p.context().close();
  });

  // ---------- 4. Kapotte gegevens ----------
  // Elk veld een keer vervangen door iets dat er niet hoort. De app moet altijd starten, en het origineel bewaren als hij leeg begint.
  const RAAR = [null, 'x', [], {}, 7, [null], ['x'], '<img src=x onerror="window.raak=1">'], KAPOT = APPS.map(a => [a, ...Object.entries(STAND[a].bezig)[0]]).concat(Object.keys(EERDER).map(a => [a, a + '-v1-oud', EERDER[a]]), [['darten', 'spelers-v1', NAMEN['spelers-v1']], ['home', 'spelers-v1', NAMEN['spelers-v1']]]);
  for (const [a, k, basis] of KAPOT) if (!alleen || a === alleen) werk.push(async () => {
    const p = await open({}); await p.goto(U + (a === 'home' ? '' : a + '/'));
    const gevallen = [['geen json', '{"a":'], ['een getal', '5'], ['een lijst', '[1]']];
    const loop = (o, pad) => { for (const v in o) { for (const r of RAAR) { const kopie = structuredClone(basis); let d = kopie; for (const x of pad) d = d[x]; d[v] = r; gevallen.push([[...pad, v, JSON.stringify(r)].join('.'), JSON.stringify(kopie)]) } if (o[v] && typeof o[v] === 'object' && pad.length < 3 && (!Array.isArray(o) || v === '0')) loop(o[v], [...pad, v]) } };
    loop(basis, []);
    for (const [wat, tekst] of gevallen) {
      p.mis.length = 0; await p.evaluate(([k, t]) => { localStorage.clear(); window.name = ''; localStorage[k] = t }, [k, tekst]); await p.reload({ waitUntil: 'domcontentloaded' });
      const r = await p.evaluate(([k, t]) => ({ raak: window.raak, zicht: document.querySelector('main').innerText.trim().length > 20, zelfde: localStorage[k] === t || localStorage[k + '-kapot'] === t }), [k, tekst]);
      ok(!p.mis.length && r.zicht, `${k} met kapot veld ${wat}: ${p.mis[0] || 'leeg scherm'}`); ok(!r.raak, `${k}: tekst in ${wat} wordt uitgevoerd`); if (k !== 'spelers-v1') ok(r.zelfde, `${k} met kapot veld ${wat}: origineel is weg`);
    }
    await p.context().close();
  });
  if (!alleen || alleen === 'home') werk.push(async () => {
    const c = await browser.newContext(), p = await c.newPage(); await p.goto(U); // met service worker: na één bezoek werkt alles offline
    await p.waitForFunction(n => caches.open('apps-v1').then(c => c.keys()).then(k => k.length >= n), 10 + 2 * APPS.length, { timeout: 15000 }).catch(() => ok(false, 'offline: niet alles bewaard'));
    await p.waitForFunction(() => navigator.serviceWorker.controller); await c.setOffline(true);
    for (const a of ['', ...APPS.map(a => a + '/')]) await p.goto(U + a).then(async () => ok(await p.locator('main').count(), `offline: ${a || 'hoofdscherm'} is leeg`), () => ok(false, `offline: ${a || 'hoofdscherm'} opent niet`));
    await c.close();
  });

  // ---------- 7. Nieuwe versie ----------
  // Echte service worker, eigen server. Een nieuwe versie is hetzelfde bestand met een regel erachter die window.v zet.
  const online = async (data, f) => {
    const erbij = {}, server = serveer(erbij), W = `http://localhost:${server.address().port}/`, c = await browser.newContext({ viewport: { width: 393, height: 759 } }), p = await c.newPage(); p.mis = []; p.on('pageerror', e => p.mis.push(e.message));
    const nieuw = (f, v) => { erbij[f] = f.endsWith('.js') ? `\n// ${v}` : `<script>window.v=${v}</script>` }, v = () => p.evaluate(() => window.v || 0), balk = p.locator('.versie button');
    const komt = (wat, aan = true) => balk.waitFor({ state: aan ? 'visible' : 'hidden', timeout: 4000 }).then(() => ok(true), () => ok(false, `versie: ${wat}, balk ${aan ? 'komt niet' : 'blijft staan'}`));
    const bewaard = (a, v) => p.waitForFunction(([a, v]) => caches.match(a, { ignoreVary: true }).then(r => r.text()).then(t => t.includes(`window.v=${v}`)), [W + a, v], { timeout: 4000 }).then(() => ok(true), () => ok(false, `versie: ${a} niet opgehaald`));
    const terug = () => p.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')) }); // alsof je de app weer voor je neemt
    const stil = async wat => { await p.waitForTimeout(500); ok(!await balk.count(), `versie: ${wat}, balk zonder reden`) };
    await p.goto(W); await p.evaluate(d => { for (const k in d) localStorage[k] = typeof d[k] === 'string' ? d[k] : JSON.stringify(d[k]) }, data);
    await p.waitForFunction(n => navigator.serviceWorker.controller && caches.open('apps-v1').then(c => c.keys()).then(k => k.length >= n), 10 + 2 * APPS.length);
    try { await f({ W, p, nieuw, v, balk, komt, bewaard, terug, stil }) } finally { is(p.mis, [], 'versie: meldingen'); await c.close(); server.close(); server.closeAllConnections() }
  };
  if (!alleen || alleen === 'home') {
    werk.push(() => online({}, async ({ W, p, nieuw, v, balk, komt, bewaard, terug, stil }) => { // het hoofdscherm één keer openen is genoeg voor alles
      await p.goto(W); await stil('niets veranderd'); await terug(); await stil('niets veranderd, terug in de app');
      nieuw('index.html', 2); for (const a of APPS) nieuw(a + '/index.html', 2);
      await p.goto(W); is(await v(), 0, 'versie: eerst de bewaarde'); await komt('hoofdscherm'); for (const a of APPS) await bewaard(a + '/', 2);
      await balk.click(); await p.waitForFunction(() => window.v === 2); await stil('na verversen');
      for (const a of APPS) { await p.goto(W + a + '/'); is(await v(), 2, `versie: ${a} na één keer openen`) } await stil('app was al bijgewerkt');
      await p.goto(W + 'keuren/#loempia'); nieuw('keuren/index.html', 3); await terug(); await komt('keuren met # in het adres');
      await p.goto(W); await stil('hoofdscherm zelf niet veranderd'); nieuw('apps.js', 3); await terug(); await komt('alleen apps.js');
      await p.context().setOffline(true); await p.goto(W + 'loempia/'); await p.waitForURL('**/keuren/', { timeout: 5000 }).catch(() => ok(false, 'versie: oude link van loempia offline')); await stil('offline');
    }));
    werk.push(() => online({}, async ({ W, p, nieuw, v, komt }) => { // sw.js zelf is ook nieuw
      nieuw('sw.js', 2); nieuw('index.html', 2); await p.goto(W); await komt('sw.js ook nieuw'); await p.click('.versie button'); await p.waitForFunction(() => window.v === 2).catch(() => ok(false, 'versie: sw.js ook nieuw, verversen geeft de oude'));
    }));
  }
  // verversen midden in een potje: stand en invoer blijven staan
  const INVUL = { klaverjas: p => p.fill('#pa', '95'), scorebord: p => p.locator('#invoer input, main input').first().fill('12'), darten: async p => { for (const n of '60') await p.getByRole('button', { name: n, exact: true }).click() }, boerenbridge: p => p.locator('main button:text-is("+")').first().click() };
  for (const [a, s] of [...APPS.map(a => [a, 'bezig']), ['yahtzee', 'klaar']]) if (!alleen || a === alleen) werk.push(() => online(STAND[a][s], async ({ W, p, nieuw, komt, terug, balk }) => {
    await p.goto(W + a + '/'); if (a === 'stretch') { await p.click('#start'); await p.click('#pauze') } if (INVUL[a]) await INVUL[a](p);
    const beeld = () => p.evaluate(() => document.querySelector('main:not([hidden])').innerText + [...document.querySelectorAll('main input')].map(i => i.value)), eerst = await beeld(); nieuw(a + '/index.html', 2); await terug();
    if (a === 'stretch') { await balk.waitFor({ state: 'attached' }); ok(!await balk.isVisible(), 'versie: balk tijdens een oefening'); await p.click('#stop') }
    if (a === 'yahtzee' && s === 'bezig') { await balk.waitFor({ state: 'attached' }); ok(!await balk.isVisible(), 'versie: balk over de invoer'); return }
    await komt(a); const nu = a === 'stretch' ? await beeld() : eerst; ok(await p.evaluate(() => { const b = document.querySelector('.versie button').getBoundingClientRect(); scrollTo(0, 1e6); return document.querySelector('main:not([hidden])').getBoundingClientRect().bottom <= b.top + 1 }), `versie: ${a}, balk over het eind van de pagina`);
    await balk.click(); await p.waitForFunction(() => window.v === 2); await p.waitForTimeout(300); is(await beeld(), nu, `versie: ${a}, stand of invoer na verversen`);
  }));

  // Vanaf het beginscherm past het hoofdscherm op één iPhone 15, ook met alles ingevuld. In een browser staat er een knop onder.
  if (!alleen || alleen === 'home') for (const s in STAND.home) werk.push(async () => {
    const p = await open(STAND.home[s]); await p.goto(U); ok(await p.locator('#zet').isVisible(), 'hoofdscherm: knop voor het beginscherm ontbreekt in de browser');
    await p.click('#zet'); ok(await p.evaluate(() => { const r = document.getElementById('uh').getBoundingClientRect(); return r.top >= 60 && r.top < 700 }), 'hoofdscherm: uitleg niet in beeld'); await p.click('#mdicht');
    await p.addInitScript(() => Object.defineProperty(navigator, 'standalone', { value: true })); await p.reload(); await p.evaluate(() => document.fonts.ready);
    ok(!await p.locator('#zet').isVisible(), 'hoofdscherm: knop staat er ook vanaf het beginscherm'); const h = await p.evaluate(() => document.documentElement.scrollHeight); ok(h <= 759, `hoofdscherm, ${s}: ${h}px hoog, past niet op 759`);
    is(await p.evaluate(() => [...document.querySelectorAll('.regel')].filter(e => e.scrollWidth > e.clientWidth).map(e => e.textContent)), [], `hoofdscherm, ${s}: afgekapte regel`); await p.context().close();
  });

  // ---------- 5. Potjes spelen ----------
  // Met echte tikken op de knoppen, zoals aan tafel.
  const spel = (a, doe) => { if (!alleen || a === alleen) werk.push(async () => { const p = await open({}); await p.goto(U + a + '/'); try { await doe(p, k => p.evaluate(k => JSON.parse(localStorage[k] || 'null'), k || a + '-v1')) } catch (e) { ok(false, `${a} spelen: ${e.message.split('\n')[0]}`) } is(p.mis, [], `${a} spelen: meldingen`); await p.context().close() }) };
  const menu = async (p, id, keer = 1) => { await p.click('#menuknop'); for (let i = 0; i < keer; i++) await p.click('#' + id); ok(!await p.locator('#menu').isVisible(), `menu blijft open na ${id}`) };
  const stop = async (p, id) => { await p.click('#menuknop'); await p.click('#reset'); ok(await p.locator('#vraag').isVisible(), 'menu vraagt niet of je het potje bewaart'); await p.click('#' + id); ok(!await p.locator('#menu').isVisible(), `menu blijft open na ${id}`) };
  const oudVan = (p, a) => p.evaluate(a => JSON.parse(localStorage[a + '-v1-oud'] || '{"potjes":[]}').potjes, a), tabel = p => p.locator('#statrows tr').allInnerTexts().then(L => L.map(x => x.replace(/\s+/g, ' ').trim()));
  const stand = p => p.evaluate(() => [...document.querySelectorAll('.sc')].map(e => e.dataset.w));
  spel('klaverjas', async (p, S) => {
    await p.click('#goA'); await p.fill('#pa', '100'); await p.click('[data-t=ra] [data-v="20"]'); await p.reload(); is(await p.inputValue('#pb'), '62', 'klaverjas: invoer blijft na verversen');
    ok(await p.locator('main #max').count(), 'klaverjas: rondes niet op de pagina vóór het begin'); await p.click('#save'); is(await stand(p), ['120', '62'], 'klaverjas stand');
    ok(await p.locator('#menu #max').count(), 'klaverjas: rondes niet in het menu'); await p.focus('#rows button'); await p.keyboard.press('Enter'); await p.fill('#pa', '60'); await p.click('#save'); is(await stand(p), ['0', '182'], 'klaverjas ronde verbeterd');
    await menu(p, 'undo'); is(await stand(p), ['120', '62'], 'klaverjas ongedaan'); await stop(p, 'gooi'); is([(await S()).rounds, await oudVan(p, 'klaverjas')], [[], []], 'klaverjas weggegooid'); await menu(p, 'undo'); is(await stand(p), ['120', '62'], 'klaverjas nieuw potje ongedaan');
    await stop(p, 'houd'); is((await oudVan(p, 'klaverjas')).map(x => [x.n, x.t, x.r, x.v]), [[['Wij', 'Zij'], [120, 62], 1, 16]], 'klaverjas bewaard'); ok(await p.locator('#potjes li').isVisible() && await p.locator('#halfnoot').isVisible(), 'klaverjas: eerder potje niet in beeld');
    await menu(p, 'undo'); is([await stand(p), await oudVan(p, 'klaverjas')], [['120', '62'], []], 'klaverjas bewaren ongedaan');
  });
  spel('boerenbridge', async (p, S) => {
    for (let i = 0; i < 4; i++) await p.fill(`#spelers [data-n="${i}"]`, N[i]); await p.selectOption('#max', '3'); await p.selectOption('#vorm', 'op'); await p.click('#start');
    for (let r = 1; r < 4; r++) { for (let i = 0; i < 4; i++) await p.click(`#invoer [data-i="${i}"] [data-d="-1"]`); await p.click('#save'); for (let i = 0; i < r; i++) await p.click('#invoer [data-i="2"] [data-d="1"]'); await p.click('#save') }
    is(await stand(p), ['30', '30', '\u221218', '30'], 'boerenbridge stand'); is(await p.textContent('#titel'), 'Anne, Bram en Daan winnen', 'boerenbridge winnaar');
    await p.evaluate(() => { const k = 'boerenbridge-v1', j = JSON.parse(localStorage[k]); j.d = '2026-12-01'; localStorage[k] = JSON.stringify(j) }); await p.reload(); await p.click('#again'); is((await oudVan(p, 'boerenbridge'))[0].d, '2026-12-01', 'boerenbridge: datum van de laatste ronde'); is([(await S()).deler, (await S()).bezig], [1, false], 'boerenbridge: de volgende schudt'); is(await tabel(p), ['Anne 1 1 30 30', 'Bram 1 1 30 30', 'Daan 1 1 30 30', 'Chris 1 0 \u221218 \u221218'], 'boerenbridge tabel');
    is(await p.evaluate(() => JSON.parse(localStorage['spelers-v1']).namen), N.slice(0, 4), 'boerenbridge: namen onthouden'); await menu(p, 'undo'); is(await oudVan(p, 'boerenbridge'), [], 'boerenbridge uit de lijst'); is([(await S()).deler, (await S()).rondes.length], [0, 3], 'boerenbridge ongedaan');
    await p.click('#rows tr:last-child button'); await p.selectOption('#verz', '0'); await p.click('#save'); is((await stand(p))[0], '10', 'boerenbridge verzaakt');
  });
  spel('scorebord', async (p, S) => {
    for (let i = 0; i < 3; i++) await p.fill(`#spelers [data-n="${i}"]`, N[i]); await p.fill('#tot', '100'); await p.click('#start'); await p.fill('[data-p="0"]', '60'); await p.fill('[data-p="1"]', '20'); await p.click('[data-min="1"]'); await p.click('#save');
    is(await stand(p), ['60', '\u221220', '0'], 'scorebord stand'); await p.fill('[data-p="0"]', '40'); await p.click('#save'); is(await p.textContent('#titel'), 'Anne wint', 'scorebord winnaar'); await p.click('#door'); ok(await p.locator('#entry').isVisible(), 'scorebord doorspelen');
    await stop(p, 'houd'); is((await S()).bezig, false, 'scorebord nieuw potje'); is(await tabel(p), ['Anne 1 1', 'Bram 1 0', 'Chris 1 0'], 'scorebord tabel'); ok(await p.locator('main #wint').isVisible(), 'scorebord: regels niet op de pagina'); await menu(p, 'undo'); is(await stand(p), ['100', '\u221220', '0'], 'scorebord ongedaan');
  });
  spel('yahtzee', async (p, S) => {
    await p.click('#start');
    await p.evaluate(() => { let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 26; i++) { for (let k = 0; k < 5; k++) document.querySelector(`#stenen [data-o="${1 + Math.floor(R() * 6)}"]`).click(); [...document.querySelectorAll('#rows td.beurt button.open:not(:disabled)')].sort((a, b) => b.textContent - a.textContent)[0].click() } });
    ok(await p.locator('#end').isVisible(), 'yahtzee: potje niet klaar na 26 beurten'); const s = await S(); is(await stand(p), s.kaart.map(k => String(Object.keys(k).reduce((t, c) => t + (c === 'x' ? 100 * k.x : k[c]), 0) + ([1, 2, 3, 4, 5, 6].reduce((t, i) => t + k['b' + i], 0) >= 63 ? 35 : 0))), 'yahtzee stand');
    await p.click('#again'); is([(await S()).oud.length, (await S()).begin], [1, 1], 'yahtzee bewaard'); ok((await S()).oud[0].d === (await S()).d, 'yahtzee: datum van de laatste beurt'); await menu(p, 'undo'); is([(await S()).oud.length, (await S()).begin, (await S()).bezig], [0, 0, true], 'yahtzee ongedaan');
  });
  spel('darten', async (p, S) => {
    await p.selectOption('#van', '170'); await p.click('#start'); const gooi = async g => { for (const c of String(g)) await p.click(`[data-c="${c}"]`); await p.click('#save') };
    await gooi(130); await gooi(60); is(await p.textContent('#hint'), 'Uit met D20', 'darten uitgooien'); await gooi(39); is((await p.textContent('#rij')).replace(/\s+/g, ' '), 'Speler 140Speler 2110', 'darten kapot'); await gooi(10); await p.click('[data-c=over]'); await p.click('#save');
    is(await p.textContent('#wie'), 'Speler 1 wint', 'darten winnaar'); await p.click('#verder'); is([(await S()).begin, (await S()).legs.length], [1, 1], 'darten volgende leg'); await p.click('#undo'); await p.click('#undo'); is((await S()).beurten.length, 4, 'darten terug');
    await stop(p, 'houd'); is((await S()).bezig, false, 'darten nieuw potje'); is((await oudVan(p, 'darten')).map(({ d, ...x }) => x), [{ n: ['Speler 1', 'Speler 2'], v: 170, s: [130, 70], k: [2, 2], b: [130, 60], l: [0, 0] }], 'darten bewaard'); ok(!await p.locator('#stats').isVisible(), 'darten: Speler 1 staat in de tabel');
    await p.click('#undo'); is([(await S()).beurten.length, await oudVan(p, 'darten')], [4, []], 'darten bewaren ongedaan');
  });
  spel('keuren', async (p, S) => {
    await p.fill('#tn', 'Lin'); await p.click('[data-k=smaak][data-v="5"]'); await p.click('[data-k=knap][data-v="4"]'); is(await p.getAttribute('#av', 'aria-label'), 'Gemiddelde 4,5', 'keuren gemiddelde'); await menu(p, 'reset', 2); is((await S('loempia-v1')).tents[0].scores, {}, 'keuren nieuwe tocht');
    await menu(p, 'undo'); is((await S('loempia-v1')).tents[0].scores, { smaak: 5, knap: 4 }, 'keuren ongedaan'); await p.selectOption('#kies', '+'); ok(!await p.locator('#menuknop').isVisible(), 'keuren: menu bij eigen lijst'); await p.fill('#vn', 'Films'); await p.click('#vok'); is((await S()).eigen[0].naam, 'Films', 'keuren eigen lijst');
    await menu(p, 'pas'); await p.click('#vweg'); await p.click('#vweg'); is((await S()).eigen, [], 'keuren lijst weg'); await menu(p, 'heel'); is((await S()).nu, (await S()).eigen[0].id, 'keuren lijst terug');
  });
  // namen kiezen: aantikken vult het eerste lege vak, nog eens tikken haalt weg, en in het menu van het hoofdscherm haal je een naam uit de lijst
  for (const [a, leeg, max] of [['boerenbridge', 4, 8], ['scorebord', 3, 8], ['darten', 2, 6], ['yahtzee', 2, 6]]) if (!alleen || a === alleen) werk.push(async () => {
    const p = await open({ ...NAMEN, 'spelers-v1': { namen: [...N, 'Ina'] } }), S = () => p.evaluate(a => JSON.parse(localStorage[a + '-v1']).spelers, a), tik = n => p.click(`#bekend >> text="${n}"`); await p.goto(U + a + '/');
    await tik('Chris'); await tik('Anne'); is(await S(), ['Chris', 'Anne', ...Array(leeg - 2).fill('')], `${a}: namen kiezen`); await tik('Chris'); is((await S()).filter(Boolean), ['Anne'], `${a}: naam weg`);
    for (const n of N.slice(1, max)) await tik(n); is(await S(), N.slice(0, max), `${a}: ${max} spelers`); ok(await p.locator('#bekend button:disabled').count() === 9 - max, `${a}: meer dan ${max} spelers kan`);
    await p.click('#start'); is(await p.evaluate(() => JSON.parse(localStorage['spelers-v1']).namen), [...N, 'Ina'], `${a}: volgorde van de namen`); is(p.mis, [], `${a}: namen, meldingen`); await p.context().close();
  });
  if (!alleen || alleen === 'home') werk.push(async () => {
    const p = await open(STAND.home.bezig); await p.goto(U); await p.click('#menuknop'); is(await p.locator('#namen li').count(), 4, 'hoofdscherm: namen uit bestaande potjes'); await p.click('[aria-label="Bram weghalen"]');
    await p.goto(U + 'darten/'); await p.click('#menuknop'); await p.click('#reset'); await p.click('#gooi'); await p.goto(U); await p.click('#menuknop'); is(await p.locator('#namen span').allTextContents(), ['Anne', 'Bram', 'Chris', 'Daan'], 'hoofdscherm: naam komt terug als je hem gebruikt'); await p.context().close();
  });
  // yahtzee: de regels van alle drie de soorten zijn te lezen, ook tijdens een potje, en de voorbeelden kloppen (met de hand nagerekend)
  if (!alleen || alleen === 'yahtzee') werk.push(async () => {
    const HIER = { yahtzee: [5, { '3 gelijke': 19, '4 gelijke': 13, 'Full House': 25, 'Kleine straat': 30, 'Grote straat': 40, Yahtzee: 50, Chance: 20 }], yatzy: [5, { '1 paar': 10, '2 paar': 18, '3 gelijke': 12, '4 gelijke': 8, 'Kleine straat': 15, 'Grote straat': 20, 'Full House': 16, Chance: 20, Yatzy: 50 }],
      maxi: [6, { '1 paar': 10, '2 paar': 18, '3 paar': 26, '3 gelijke': 12, '4 gelijke': 8, '5 gelijke': 15, 'Kleine straat': 15, 'Grote straat': 20, 'Hele straat': 21, 'Full House': 16, Villa: 18, Toren: 30, Chance: 22, 'Maxi Yatzy': 100 }] };
    const p = await open(STAND.yahtzee.bezig); await p.goto(U + 'yahtzee/'); await p.click('#menuknop'); is(await p.textContent('#rs [aria-pressed=true]'), 'Yahtzee', 'yahtzee, regels: begint niet bij dit potje'); const voor = await p.evaluate(() => localStorage['yahtzee-v1']);
    for (const s in HIER) {
      await p.click(`[data-r=${s}]`); const L = await p.$$eval('#spelregels .v', L => L.map(l => [l.querySelector('b').textContent, l.querySelectorAll('svg').length, +(l.lastElementChild.textContent.match(/(\d+) punten|hier (\d+)/) || []).slice(1).find(Boolean)]));
      is(Object.fromEntries(L.map(l => [l[0], l[2]])), HIER[s][1], `yahtzee, regels ${s}: punten in de voorbeelden`); ok(L.every(l => l[1] === HIER[s][0]), `yahtzee, regels ${s}: aantal stenen`);
      ok(await p.evaluate(() => { const m = document.getElementById('menu'); return m.scrollWidth <= m.clientWidth && [...document.querySelectorAll('#rs button')].every(b => b.scrollWidth <= b.clientWidth && b.offsetHeight < 60) }), `yahtzee, regels ${s}: past niet in de breedte`);
    }
    is(await p.evaluate(() => localStorage['yahtzee-v1']), voor, 'yahtzee, regels: lezen verandert het potje'); await p.click('#mdicht'); await p.click('#menuknop'); is(await p.textContent('#rs [aria-pressed=true]'), 'Yahtzee', 'yahtzee, regels: opnieuw openen');
    const q = await open({}); await q.goto(U + 'yahtzee/'); await q.selectOption('#soort', 'maxi'); await q.click('#verschil'); is(await q.textContent('#rs [aria-pressed=true]'), 'Maxi Yatzy', 'yahtzee, regels: gekozen soort'); ok(await q.evaluate(() => { const r = document.getElementById('rk').getBoundingClientRect(); return r.top >= 60 && r.top < 200 }), 'yahtzee, regels: kop niet in beeld');
    is([...p.mis, ...q.mis], [], 'yahtzee, regels: meldingen'); await p.context().close(); await q.context().close();
  });
  // de smalle balk bovenin: het getal plakt niet tegen de tekst ernaast, ook niet met een lange naam en op 360 breed
  for (const a of ['boerenbridge', 'scorebord']) if (!alleen || a === alleen) werk.push(async () => {
    const d = JSON.parse(JSON.stringify(STAND[a].bezig)); d[a + '-v1'].spelers = d[a + '-v1'].spelers.map((n, i) => n + ' van de overkant ' + i); const p = await open(d, { viewport: { width: 360, height: 640 } }); await p.goto(U + a + '/'); await p.evaluate(() => { scrollTo(0, 1e6) }); await p.waitForTimeout(100);
    const g = await p.evaluate(() => { const b = id => { const r = document.createRange(); r.selectNodeContents(document.getElementById(id)); return r.getBoundingClientRect() }; return [b('mr').left - b('ms').right, 360 - b('mr').right] }); ok(g[0] >= 8 && g[1] >= 16, `${a}: smalle balk, ruimte ${g}`); await p.context().close();
  });
  // boerenbridge: in het rondeoverzicht staat wie als eerste zei, en Husselen loot eerlijk
  if (!alleen || alleen === 'boerenbridge') werk.push(async () => {
    const p = await open({ 'boerenbridge-v1': { ...STAND.boerenbridge.bezig['boerenbridge-v1'], deler: 2, rondes: [], bezig: true } }); await p.goto(U + 'boerenbridge/'); const zei = [];
    for (let j = 0; j < 5; j++) { zei.unshift(await p.textContent('#invoer .rij:has(.begint) b')); for (const el of await p.locator('#invoer .stap button:first-child').all()) await el.click(); if (await p.isDisabled('#save')) await p.locator('#invoer .stap button:last-child').last().click();
      await p.click('#save'); while (await p.isDisabled('#save')) await p.locator('#invoer .stap button:last-child').first().click(); await p.click('#save') }
    const L = await p.$$eval('#rows tr', L => L.map(r => [...r.children].map((c, i) => c.querySelector('.eerst') ? document.querySelectorAll('#kopjes th')[i].textContent : '').join('')));
    is(zei, ['Daan', 'Chris', 'Bram', 'Anne', 'Daan'], 'boerenbridge: wie eerst zegt'); is(L, zei, 'boerenbridge: wie eerst zei in het overzicht');
    const q = await open({}); await q.goto(U + 'boerenbridge/'); ok(await q.isDisabled('#hussel'), 'boerenbridge: husselen zonder namen'); for (let i = 0; i < 4; i++) await q.fill(`[data-n="${i}"]`, N[i]);
    const r = await q.evaluate(() => { const eerst = {}, orden = new Set(); let mis = 0; for (let i = 0; i < 600; i++) { document.querySelector('[data-n="2"]').focus(); document.getElementById('hussel').click(); const s = JSON.parse(localStorage['boerenbridge-v1']).spelers, z = [...document.querySelectorAll('#spelers input')].map(x => x.value); if (z.join() !== s.join() || [...s].sort().join() !== 'Anne,Bram,Chris,Daan') mis++; eerst[s[0]] = (eerst[s[0]] || 0) + 1; orden.add(s.join()) } return { eerst: Object.values(eerst), orden: orden.size, mis } });
    is([r.mis, r.orden], [0, 24], 'boerenbridge: husselen, zelfde namen en alle volgordes'); ok(r.eerst.every(x => x > 90 && x < 210), 'boerenbridge: husselen is niet eerlijk ' + r.eerst); await q.waitForFunction(() => document.getElementById('hussel').textContent === 'Husselen', null, { timeout: 3000 }).catch(() => ok(false, 'boerenbridge: knop blijft op Gehusseld'));
    is([...p.mis, ...q.mis], [], 'boerenbridge, husselen: meldingen'); await p.context().close(); await q.context().close();
  });
  // boerenbridge: een telling kiezen, de uitleg ervan, en het hoofdscherm dat hetzelfde telt
  if (!alleen || alleen === 'boerenbridge') werk.push(async () => {
    const p = await open({ 'boerenbridge-v1-oud': EERDER.boerenbridge }); await p.goto(U + 'boerenbridge/'); const S = () => p.evaluate(() => JSON.parse(localStorage['boerenbridge-v1'])), T = s => p.$$eval(s, L => L.map(e => e.textContent)), pt = s => [s.goed, s.slag, s.fout, s.nul || 0];
    is(await p.inputValue('#tel'), 'gewoon', 'telling: begint niet op Gewoon'); ok(!await p.isVisible('#goed'), 'telling: losse punten bij Gewoon'); ok(await p.evaluate(() => document.getElementById('tel').getBoundingClientRect().top < document.getElementById('start').getBoundingClientRect().top), 'telling: staat onder Beginnen');
    const gewoon = await tabel(p); ok(gewoon.length > 0, 'telling: oude potjes staan niet bij Gewoon');
    for (let i = 0; i < 4; i++) await p.fill(`#spelers [data-n="${i}"]`, N[i]); await p.selectOption('#max', '3'); await p.selectOption('#vorm', 'op');
    await p.selectOption('#tel', 'zonder'); is(pt(await S()), [10, 1, 0, 0], 'telling: zonder straf'); await p.selectOption('#tel', 'eigen'); ok(await p.isVisible('#goed'), 'telling: zelf instellen toont de punten niet'); is(pt(await S()), [10, 1, 0, 0], 'telling: zelf instellen begint anders'); await p.reload(); is(await p.inputValue('#tel'), 'eigen', 'telling: zelf instellen niet bewaard');
    await p.selectOption('#tel', 'skull'); await p.selectOption('#tel', 'eigen'); is(pt(await S()), [10, 3, 3, 0], 'telling: van Skull King naar zelf instellen'); await p.selectOption('#tel', 'skull'); is(pt(await S()), [0, 20, 10, 10], 'telling: skull king'); ok(!await p.locator('#statrows tr').count(), 'telling: oude potjes staan bij Skull King');
    await p.selectOption('#dubbel', '1'); await p.click('#verschil'); const rt = await p.evaluate(() => [document.getElementById('rt').getBoundingClientRect().top, document.querySelector('#menu .mkop').getBoundingClientRect().bottom]); ok(rt[0] >= rt[1] - 1 && rt[0] < 300, 'telling: de uitleg opent niet bij Punten ' + rt);
    is(await T('#spelregels .t:has(.tag) b'), ['Skull King.'], 'telling: label bij de verkeerde'); is(await T('#tb tbody tr'), ['2 / 2161240', '2 / 3\u221230\u221210', '0 / 0101050', '0 / 1\u221230\u221250'], 'telling: vergelijking'); await p.click('#mdicht'); await p.click('#start');
    const ronde = async (bod, slag) => { for (const [f, L] of [[0, bod], [1, slag]]) { for (let i = 0; i < 4; i++) { const r = p.locator(`#invoer [data-i="${i}"]`); if (!f) await r.locator('[data-d="-1"]').click(); const d = L[i] - (f ? bod[i] : 0); for (let k = 0; k < Math.abs(d); k++) await r.locator(`[data-d="${d < 0 ? -1 : 1}"]`).click() } await p.click('#save') } };
    ok(!(await p.textContent('#wat')).includes('dubbel'), 'telling: eerste ronde telt niet dubbel'); await ronde([0, 0, 0, 0], [1, 0, 0, 0]); is(await stand(p), ['\u221210', '10', '10', '10'], 'telling: stand na een ronde'); ok(!(await p.textContent('#wat')).includes('dubbel'), 'telling: tweede ronde telt niet dubbel'); await ronde([0, 0, 0, 0], [2, 0, 0, 0]); is(await stand(p), ['\u221230', '30', '30', '30'], 'telling: stand na twee rondes'); ok((await p.textContent('#wat')).startsWith('Telt dubbel'), 'telling: laatste ronde zegt niet dat hij dubbel telt');
    await p.goto(U); ok((await p.textContent('body')).includes('Koploper Bram, Chris en Daan'), 'telling: koploper op het hoofdscherm'); await p.goto(U + 'boerenbridge/');
    await ronde([1, 0, 0, 0], [0, 3, 0, 0]); is(await stand(p), ['\u221250', '\u221230', '90', '90'], 'telling: eindstand skull king met dubbel'); is(await p.textContent('#rows tr:first-child td small'), '\u00d72', 'telling: dubbel in het overzicht');
    is(await tabel(p), ['Chris 1 1 90 90', 'Daan 1 1 90 90', 'Bram 1 0 \u221230 \u221230', 'Anne 1 0 \u221250 \u221250'], 'telling: tabel van Skull King'); is(await p.textContent('#oudkop'), 'Alle potjes Skull King', 'telling: kop'); ok((await T('#potjes li small'))[0].includes('Skull King'), 'telling: potje zonder naam van de telling');
    await p.click('#again'); is((await oudVan(p, 'boerenbridge')).at(-1).s, 'skull', 'telling: bewaard bij het potje'); is([(await S()).dubbel, await p.inputValue('#tel')], [true, 'skull'], 'telling: blijft staan bij een nieuw potje'); await p.selectOption('#tel', 'gewoon'); is(await tabel(p), gewoon, 'telling: Skull King telt mee bij Gewoon');
    is([...p.mis], [], 'telling: meldingen'); await p.context().close();
    for (const s of ['skull', 'skullacht']) { const q = await open(STAND.boerenbridge[s]); await q.goto(U + 'boerenbridge/'); const top = Math.max(...(await stand(q)).map(x => +x.replace('\u2212', '-').replace('.', ''))); await q.goto(U); ok((await q.textContent('body')).replace('.', '').includes(String(top)), `telling, ${s}: hoofdscherm toont ${top} niet`); await q.context().close() }
  });
  // boerenbridge: een bonus per ronde telt mee in de stand, staat er zichtbaar bij, en blijft uit het gemiddelde
  if (!alleen || alleen === 'boerenbridge') werk.push(async () => {
    const p = await open({}); await p.goto(U + 'boerenbridge/'); const S = () => p.evaluate(() => JSON.parse(localStorage['boerenbridge-v1'])), T = s => p.$$eval(s, L => L.map(e => e.textContent));
    for (let i = 0; i < 4; i++) await p.fill(`#spelers [data-n="${i}"]`, N[i]); await p.selectOption('#max', '3'); await p.selectOption('#vorm', 'op'); await p.selectOption('#dubbel', '1');
    ok(!await p.isVisible('#bonussen'), 'bonus: spelers in beeld terwijl hij uit staat'); is((await S()).bonus, undefined, 'bonus: staat vanzelf aan'); await p.selectOption('#bonus', '1'); await p.selectOption('#bonus1', '5'); is((await S()).bonus, [0, 5, 0, 0], 'bonus: kiezen');
    for (let i = 0; i < 20; i++) await p.click('#hussel'); let s = await S(); is(s.bonus[s.spelers.indexOf('Bram')], 5, 'bonus: verhuist niet mee bij husselen'); const weg = s.spelers.findIndex(n => n !== 'Bram'), eruit = s.spelers[weg]; await p.click(`[data-weg="${weg}"]`); s = await S(); is([s.bonus.length, s.bonus[s.spelers.indexOf('Bram')]], [3, 5], 'bonus: speler weg'); await p.click('#erbij'); await p.fill('#spelers [data-n="3"]', eruit); is((await S()).bonus.length, 4, 'bonus: speler erbij');
    await p.reload(); s = await S(); const b = s.spelers.indexOf('Bram'), a = b ? 0 : 1; is(await p.inputValue('#bonus' + b), '5', 'bonus: niet bewaard'); await p.click('#start');
    for (let r = 1; r < 4; r++) { for (let i = 0; i < 4; i++) await p.click(`#invoer [data-i="${i}"] [data-d="-1"]`); await p.click('#save'); for (let i = 0; i < r; i++) await p.click(`#invoer [data-i="${a}"] [data-d="1"]`); await p.click('#save'); if (r === 1) { is((await stand(p))[b], '15', 'bonus: stand na een ronde'); await p.goto(U); ok(/Koploper Bram/.test(await p.textContent('body')), 'bonus: hoofdscherm telt hem niet mee'); await p.goto(U + 'boerenbridge/') } }
    is((await stand(p))[b], '55', 'bonus: eindstand, niet dubbel in de laatste ronde'); is(await p.textContent('#titel'), 'Bram wint', 'bonus: winnaar'); is(await T('.bon:not([hidden])'), ['+5 per ronde'], 'bonus: niet bij de stand'); ok(await p.isVisible('.bon:not([hidden])'), 'bonus: niet in beeld');
    is((await T('#rows small')).filter(x => x.includes('bonus')), ['+5 bonus', '+5 bonus', '+5 bonus'], 'bonus: niet in het overzicht'); ok((await tabel(p)).includes('Bram 1 1 40 40'), 'bonus: telt mee in het gemiddelde'); ok((await T('#potjes li small'))[0].includes('Bram +5 per ronde'), 'bonus: niet bij het eerdere potje');
    await p.click('#again'); is((await oudVan(p, 'boerenbridge'))[0].b[b], 5, 'bonus: niet bewaard bij het potje'); await p.selectOption('#bonus', ''); is((await S()).bonus, undefined, 'bonus: gaat niet uit'); is(p.mis, [], 'bonus: meldingen'); await p.context().close();
  });
  // op 360 breed kapt geen enkel keuzevak zijn tekst af (namen van spelers mogen dat wel)
  for (const a of APPS) if (!alleen || a === alleen) for (const s in STAND[a]) werk.push(async () => {
    const p = await open(STAND[a][s], { viewport: { width: 360, height: 640 } }); await p.goto(U + a + '/'); await p.evaluate(() => document.fonts.ready); if (await p.locator('#menuknop').isVisible()) await p.click('#menuknop');
    is(await p.evaluate(() => [...document.querySelectorAll('select')].filter(e => e.offsetWidth && !['deler', 'verz', 'begin', 'kies'].includes(e.id)).filter(e => { const w = e.offsetWidth; e.style.cssText = 'position:absolute;max-width:none'; const n = e.offsetWidth; e.style.cssText = ''; return n > w + 1 }).map(e => e.id)), [], `${a}, ${s}: afgekapt keuzevak`); await p.context().close();
  });
  // ---------- 6. Reservekopie ----------
  if (!alleen || alleen === 'home') {
    const opslag = p => p.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => !k.startsWith('kopie-v1')).sort().map(k => [k, localStorage[k]])));
    const kies = (p, tekst) => p.setInputFiles('#bestand', { name: 'k.json', mimeType: 'application/json', buffer: Buffer.from(tekst) }), meld = p => p.textContent('#kmeld');
    const DEEL = f => { navigator.canShare = o => f.soort !== 'txt' || o.files[0].type === 'text/plain'; navigator.share = async o => { if (f.soort === 'stop') throw new DOMException('', 'AbortError'); window.deeld = { naam: o.files[0].name, tekst: await o.files[0].text() } } };
    const VOL = { ...STAND.home.klaar, ...NAMEN, 'darten-v1-oud': EERDER.darten, 'keuren-v1': { nu: 'loempia', eigen: [], scores: {} }, 'darten-v1-invoer': '12' }, TERUG = { 'klaverjas-v1-terug': [JSON.stringify(kj(3))] };
    werk.push(async () => {
      const p = await open({ ...VOL, ...TERUG }); await p.addInitScript(DEEL, {}); await p.goto(U); const eerst = await opslag(p); await p.click('#menuknop'); ok((await meld(p)).includes('nog geen kopie'), 'kopie: meldt niet dat er nog geen is');
      await p.click('#kopieer'); await p.waitForFunction(() => window.deeld); const { naam, tekst } = await p.evaluate(() => window.deeld); ok(/^mijn-apps-\d{4}-\d\d-\d\d\.json$/.test(naam), 'kopie: naam ' + naam);
      is(Object.keys(JSON.parse(tekst).gegevens).sort(), Object.keys(VOL).sort(), 'kopie: welke sleutels'); await p.reload(); await p.click('#menuknop'); ok((await meld(p)).startsWith('Laatste kopie: '), 'kopie: datum van de laatste');
      // op een leeg toestel terugzetten geeft precies hetzelfde, op de stappen van Ongedaan maken na
      const q = await open({}); await q.goto(U); await q.click('#menuknop'); ok(await q.locator('#kopieer').isDisabled(), 'kopie: leeg toestel kan een kopie maken'); await kies(q, tekst); ok(!Object.keys(await opslag(q)).length, 'kopie: zet al terug zonder tweede tik');
      ok((await q.textContent('#kt')).includes('Klaverjas'), 'kopie: zegt niet wat erin zit'); await q.click('#kja'); const zonder = { ...eerst }; delete zonder['klaverjas-v1-terug']; is(await opslag(q), zonder, 'kopie: teruggezet'); is(await q.locator('.app .getal').allTextContents(), await p.locator('.app .getal').allTextContents(), 'kopie: standen op het hoofdscherm');
      for (const a of APPS) { await q.goto(U + a + '/'); ok(!await q.evaluate(() => Object.keys(localStorage).some(k => k.endsWith('-kapot'))), `kopie: ${a} keurt de gegevens af`) }
      await q.goto(U); await q.click('#menuknop'); const nu = await opslag(q); await q.click('#kterug'); is(await opslag(q), {}, 'kopie: ongedaan'); await q.click('#kterug'); is(await opslag(q), nu, 'kopie: toch weer');
      // een kopie met één app raakt de rest niet aan, en Ongedaan maken van die app gaat weg maar komt ook weer terug
      const een = JSON.stringify({ soort: 'mijn-apps', versie: 1, datum: '2026-12-20T12:00:00Z', gegevens: { 'klaverjas-v1': kj(2), 'yahtzee-v1': [], 'iets-anders': { a: 1 } } });
      await kies(p, een); is(await p.textContent('#kt'), 'Kopie van 20 december 2026 met Klaverjas. Die komt in de plaats van wat daar nu staat. De rest blijft zoals het is.', 'kopie: tekst'); await p.click('#knee'); is(await opslag(p), eerst, 'kopie: annuleren');
      await kies(p, een); await p.click('#kja'); const w = { ...eerst, 'klaverjas-v1': JSON.stringify(kj(2)) }; delete w['klaverjas-v1-terug']; delete w['klaverjas-v1-oud']; is(await opslag(p), w, 'kopie: alleen klaverjas'); await p.click('#kterug'); is(await opslag(p), eerst, 'kopie: alleen klaverjas ongedaan');
      // te weinig ruimte: alles blijft staan
      await p.evaluate(() => { const zet = Storage.prototype.setItem; let n = 0; Storage.prototype.setItem = function (k, v) { if (k === 'klaverjas-v1' && !n++) throw new DOMException('', 'QuotaExceededError'); return zet.call(this, k, v) } }); await kies(p, een); await p.click('#kja'); is(await opslag(p), eerst, 'kopie: te weinig ruimte'); ok((await meld(p)).includes('te weinig ruimte'), 'kopie: melding te weinig ruimte');
      for (const [wat, x] of [['geen json', 'hallo'], ['lijst', '[]'], ['leeg', '{}'], ['ander soort', '{"soort":"x","versie":1,"gegevens":{"klaverjas-v1":{}}}'], ['alleen onbekend', '{"soort":"mijn-apps","versie":1,"gegevens":{"x":{},"__proto__":{"a":1}}}'], ['geen gegevens', '{"soort":"mijn-apps","versie":1,"gegevens":null}'], ['nieuwere versie', '{"soort":"mijn-apps","versie":2,"gegevens":{"klaverjas-v1":{}}}']]) {
        await kies(p, x); await p.waitForFunction(() => /geen kopie van|nieuwere versie/.test(document.getElementById('kmeld').textContent)).catch(() => ok(false, `kopie: geen melding bij ${wat}`)); ok(!await p.locator('#kvraag').isVisible(), `kopie: ${wat} kan teruggezet worden`); await p.evaluate(() => { document.getElementById('kmeld').textContent = '' });
      }
      is(await opslag(p), eerst, 'kopie: vreemde bestanden'); is([...p.mis, ...q.mis], [], 'kopie: meldingen'); await p.context().close(); await q.context().close();
    });
    werk.push(async () => { // een kopie van een ander met een script in de namen: gewone tekst, ook op het hoofdscherm
      const gif = JSON.parse(JSON.stringify(VOL).replace(/"(Anne|Bram|Wij|Zij|Gouden Rol|Lin)"/g, JSON.stringify('<img src=x onerror="window.raak=1">')), (k, v) => v), p = await open({}); await p.goto(U); await p.click('#menuknop'); await kies(p, JSON.stringify({ soort: 'mijn-apps', versie: 1, datum: '<b>', gegevens: gif })); await p.click('#kja');
      for (const a of ['', ...APPS.map(a => a + '/')]) { await p.goto(U + a); await p.waitForTimeout(50); ok(!await p.evaluate(() => window.raak || document.querySelector('main img, #menu img')), `kopie: script in een naam werkt bij ${a || 'het hoofdscherm'}`) }
      is(p.mis, [], 'kopie: script, meldingen'); await p.context().close();
    });
    werk.push(async () => { // delen gestopt, alleen tekst toegestaan, en een browser zonder delen
      for (const f of ['stop', 'txt', 'geen']) { const p = await open(VOL); if (f !== 'geen') await p.addInitScript(DEEL, { soort: f }); await p.goto(U); await p.click('#menuknop'); const d = f === 'geen' ? p.waitForEvent('download') : null; await p.click('#kopieer'); if (d) ok((await d).suggestedFilename().endsWith('.json'), 'kopie: downloaden'); await p.waitForTimeout(100);
        if (f === 'txt') ok((await p.evaluate(() => window.deeld.naam)).endsWith('.txt'), 'kopie: als tekst'); is(await p.evaluate(() => !!localStorage['kopie-v1']), f !== 'stop', `kopie: onthouden bij ${f}`); await p.context().close() }
    });
    werk.push(async () => { // terugvegen naar een app die nog openstond: opnieuw lezen, maar alleen als er een kopie is teruggezet
      const p = await open(STAND.scorebord.bezig); await p.goto(U + 'scorebord/'); const veeg = () => p.evaluate(() => { window.zelfde = 1; dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })) }).then(() => p.waitForTimeout(400)).then(() => p.evaluate(() => !!window.zelfde));
      ok(await veeg(), 'kopie: app leest opnieuw zonder reden'); await p.evaluate(() => { localStorage['kopie-v1'] = '{"t":1}' }); ok(!await veeg(), 'kopie: app leest niet opnieuw na terugzetten'); await p.context().close();
    });
  }
  // het scherm blijft aan tijdens een potje, en mag weer uit als het klaar is
  for (const [a, klaar] of [['klaverjas', 1], ['boerenbridge', 1], ['yahtzee', 1], ['scorebord', 1], ['darten', 0]]) if (!alleen || a === alleen) for (const s of klaar ? ['bezig', 'klaar'] : ['bezig']) werk.push(async () => {
    const p = await open(STAND[a][s]); await p.addInitScript(() => { window.aan = 0; Object.defineProperty(navigator, 'wakeLock', { value: { request: async () => { window.aan++; const s = { released: false, release: async () => { if (!s.released) { s.released = true; window.aan-- } } }; return s } } }) });
    await p.goto(U + a + '/'); await p.click('#menuknop'); await p.click('#mdicht'); is(await p.evaluate(() => window.aan), s === 'bezig' ? 1 : 0, `${a}, ${s}: scherm aan`); await p.context().close();
  });
  const beurt = async () => { while (werk.length) { const w = werk.shift(); try { await w() } catch (e) { ok(false, e.message.split('\n').slice(0, 3).join(' ') + (/controle\.js:\d+/.exec(e.stack) || [''])[0]) } } };
  await Promise.all(rij(6, beurt));
}

(async () => {
  const start = Date.now();
  kopieen(); if (!alleen) rekenen();
  const server = serveer();
  const { chromium } = require('playwright'), browser = await chromium.launch(process.env.KANAAL ? { channel: process.env.KANAAL } : {});
  await schermen(browser, `http://localhost:${server.address().port}/`);
  await browser.close(); server.close();
  console.log(`${goed} controles goed, ${fouten.length} fout (${Math.round((Date.now() - start) / 1000)} seconden)`);
  process.exitCode = fouten.length ? 1 : 0;
})();
