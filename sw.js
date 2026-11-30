// Önce ağdan dener (güncel sürüm), ağ yoksa önbellekten açar.
const CACHE = 'calisma-v3';
const FILES = ['./', 'index.html', 'firebase-config.js', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // Yalnızca kendi dosyalarımız ve Firebase kütüphanesi; veritabanı trafiğine dokunma.
  if (u.origin !== location.origin && u.hostname !== 'www.gstatic.com') return;
  e.respondWith(
    // Kendi dosyalarımızda tarayıcı önbelleğini atla ki yeni sürüm hemen gelsin.
    fetch(e.request, u.origin === location.origin ? { cache: 'no-cache' } : {}).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
