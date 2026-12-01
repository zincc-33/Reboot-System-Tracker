// Naikkan angka versi ini setiap kali kamu mengunggah pembaruan, agar pengguna mendapat versi terbaru.
const V = 'reboot-v1';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'hero.jpg', 'fonts/geist-400.woff2', 'fonts/geist-500.woff2', 'fonts/geist-600.woff2', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Tampilkan dari cache dulu (cepat dan bisa offline), lalu perbarui cache di latar belakang.
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(r, { ignoreSearch: true }).then(hit => {
      const net = fetch(r)
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(r, copy)); } return res; })
        .catch(() => hit || (r.mode === 'navigate' ? caches.match('index.html') : undefined));
      return hit || net;
    })
  );
});
