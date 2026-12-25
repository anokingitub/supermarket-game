// hors connexion : la page est redemandée à chaque lancement, la copie locale sert si le réseau manque
const C = 'sg-2952234224', A = ["index.html", "three.min.js", "fonts/fredoka.css", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "fonts/fredoka-latin-400-normal.woff2", "fonts/fredoka-latin-500-normal.woff2", "fonts/fredoka-latin-600-normal.woff2", "fonts/fredoka-latin-700-normal.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sg-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate' && !/privacy/.test(r.url)) {
    const net = fetch(r).then(x => { if (x.ok) { const y = x.clone(); caches.open(C).then(c => c.put('index.html', y)); } return x; });
    const wait = new Promise((_, n) => setTimeout(n, 4000));
    e.respondWith(Promise.race([net, wait]).catch(() => caches.match('index.html').then(x => x || net)));
  } else e.respondWith(caches.match(r).then(x => x || fetch(r)));
});
