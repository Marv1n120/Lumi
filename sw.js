/* Lumi Service Worker: App offline nutzbar. Bei jeder Veröffentlichung VERSION hochzählen. */
const VERSION = 'lumi-v146';
const MODEL = 'lumi-modell-1'; // Gesichtsmodell und Texterkennung (vendor/mediapipe, vendor/ocr): eigener Speicher, bleibt beim Versionswechsel
const FILES = ['./', 'index.html', 'config.js', 'manifest.json', 'vendor/supabase.js', 'vendor/barcode/ponyfill.js', 'vendor/barcode/zxing_reader.wasm', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  'fonts/fraunces-latin-500-normal.woff2', 'fonts/fraunces-latin-600-normal.woff2',
  'fonts/dm-sans-latin-400-normal.woff2', 'fonts/dm-sans-latin-500-normal.woff2', 'fonts/dm-sans-latin-700-normal.woff2',
  'fonts/pixelify-sans-latin-400-normal.woff2', 'fonts/pixelify-sans-latin-600-normal.woff2',
  'tierheim/index.html', 'tierheim/art.js', 'tierheim/art2.js', 'tierheim/world.js', 'tierheim/scenes.js', 'tierheim/game.js', 'tierheim/td.js', 'tierheim/more.js', 'tierheim/more2.js', 'tierheim/more3.js', 'tierheim/more4.js', 'tierheim/more5.js', 'tierheim/more6.js', 'tierheim/more7.js', 'tierheim/more8.js', 'tierheim/more9.js', 'tierheim/more10.js', 'tierheim/more11.js', 'tierheim/more12.js', 'tierheim/more13.js', 'tierheim/more14.js', 'tierheim/more15.js', 'tierheim/hd.js', 'tierheim/hd2.js', 'tierheim/snd.js', 'tierheim/dorf2.js', 'tierheim/wetter.js', 'tierheim/kirche.js', 'tierheim/geschichten.js', 'tierheim/natur.js', 'tierheim/ausbau.js', 'tierheim/tagesablauf.js', 'tierheim/haus3d.js', 'tierheim/spielstand.js', 'tierheim/museum2.js', 'tierheim/laden2.js', 'tierheim/musik.js', 'tierheim/kommen.js', 'tierheim/wald2.js', 'tierheim/wald3.js', 'tierheim/wochen.js', 'tierheim/dorflumi.js', 'tierheim/uhr.js', 'tierheim/innen.js', 'tierheim/schick.js', 'tierheim/vielfalt.js', 'tierheim/raetsel.js', 'tierheim/launen.js', 'tierheim/gfx.js', 'tierheim/kueste.js', 'tierheim/stadt.js', 'tierheim/stadt2.js', 'tierheim/ketten.js', 'tierheim/gesund.js', 'tierheim/rechnung.js', 'tierheim/kochen.js', 'tierheim/hilde.js', 'tierheim/figuren.js', 'tierheim/welt.js', 'tierheim/haus.js', 'tierheim/dorfwelt.js', 'tierheim/strandwelt.js', 'tierheim/stadtwelt.js', 'tierheim/verbind.js','tierheim/dorfdeko.js','tierheim/schatten.js','tierheim/abbruch.js','tierheim/sicht.js','tierheim/napf.js','tierheim/verfolgen.js','tierheim/farbe.js','tierheim/hof2.js','tierheim/gehege.js','tierheim/raeume.js', 'tierheim/stadtdeko.js', 'tierheim/strandeko.js', 'tierheim/musik/1-morgen.mp3', 'tierheim/musik/2-teestunde.mp3', 'tierheim/musik/3-regen.mp3', 'tierheim/musik/4-abendlicht.mp3', 'tierheim/musik/5-nebel.mp3', 'tierheim/musik/6-scheune.mp3', 'tierheim/musik/7-mitternacht.mp3'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== MODEL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate' || u.pathname.endsWith('config.js');
  if (u.pathname.includes('/vendor/mediapipe/') || u.pathname.includes('/vendor/ocr/')) {
    // Gesichtsmodell erst bei Bedarf laden, dann aus dem Speicher (auch offline)
    e.respondWith(caches.open(MODEL).then(c => c.match(e.request).then(r => r || fetch(e.request).then(x => { if (x.ok) c.put(e.request, x.clone()); return x; }))));
    return;
  }
  if (page) {
    // Seite und Zugangsdaten: erst Netz (damit Updates ankommen), offline aus dem Speicher.
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match(u.pathname.includes('/tierheim/') ? 'tierheim/index.html' : 'index.html'))));
  } else {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  }
});
