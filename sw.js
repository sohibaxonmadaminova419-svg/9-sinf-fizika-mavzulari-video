/* Fizika 9 — servis-ishchi. Versiya: a0fdb1dbf0 */
const CACHE = 'fizika9-a0fdb1dbf0';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fizika9-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;               // Firebase va boshqa tashqi so'rovlar — tarmoqqa
  if (r.mode === 'navigate') { e.respondWith(caches.match('./index.html').then(c => c || fetch(r).catch(() => caches.match('./index.html')))); return; }
  e.respondWith(caches.match(r).then(c => c || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(x => x.put(r, cp)); } return res; })));
});
