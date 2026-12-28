// Norsk Grammatikk – offline support.
// Network first, so updates show up right away; the saved copy is used when offline.
// Norsk Flashcards lives on the same address and shares the cache storage:
// only this app's own caches (norsk-grammatikk-…) are ever deleted here.
const PRE = 'norsk-grammatikk-', CACHE = PRE + '/*VERSION*/';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PRE) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const save = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
const saved = req => caches.open(CACHE).then(c => c.match(req));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // The page: network first, saved copy when offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => save('./index.html', res)).catch(() => saved('./index.html')));
    return;
  }

  // Google Fonts: saved copy first, refreshed in the background.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(saved(req).then(hit => {
      const net = fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; });
      if (hit) { net.catch(() => {}); return hit; }
      return net;
    }));
    return;
  }

  // Manifest and icons: network first, saved copy when offline.
  if (url.origin === self.location.origin)
    e.respondWith(fetch(req).then(res => save(req, res)).catch(() => saved(req)));
});
