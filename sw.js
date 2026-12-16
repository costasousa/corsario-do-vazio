const V = 'corsario-432fa23a9a';
const FILES = [
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./lib/three.module.js",
 "./lib/jsm/geometries/RoundedBoxGeometry.js",
 "./lib/jsm/utils/BufferGeometryUtils.js",
 "./icons/icon-180.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/icon-maskable-512.png"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  if (r.mode === 'navigate') {
    // página: rede primeiro (para receber atualizações), cache se offline ou lento
    e.respondWith(Promise.race([
      fetch(r).then(res => { const c = res.clone(); caches.open(V).then(k => k.put('./index.html', c)); return res; }),
      new Promise((_, rej) => setTimeout(rej, 3500))
    ]).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r)));
});
