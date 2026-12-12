/* Lumi Service Worker: App offline nutzbar. Bei jeder Veröffentlichung VERSION hochzählen. */
const VERSION = 'lumi-v23';
const FILES = ['./', 'index.html', 'config.js', 'manifest.json', 'vendor/supabase.js', 'vendor/barcode/ponyfill.js', 'vendor/barcode/zxing_reader.wasm', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  'fonts/fraunces-latin-500-normal.woff2', 'fonts/fraunces-latin-600-normal.woff2',
  'fonts/dm-sans-latin-400-normal.woff2', 'fonts/dm-sans-latin-500-normal.woff2', 'fonts/dm-sans-latin-700-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate' || u.pathname.endsWith('config.js');
  if (page) {
    // Seite und Zugangsdaten: erst Netz (damit Updates ankommen), offline aus dem Speicher.
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  }
});
