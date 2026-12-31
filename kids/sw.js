const CACHE = 'huddle-kids-a9e771fdea';
const FILES = ["./","./assets/index-DTBU4mXm.js","./assets/esm-BEC1t3kE.js","./assets/esm-BiUfBwUk.js","./assets/web-BAP47qX0.js","./assets/web-CYTaDQ_v.js","./assets/alara-BNLUq9jU.webp","./assets/alara-B_3_Fe64.webp","./assets/ayra-6ghVmuLd.webp","./assets/ayra-C-_MJ3iW.webp","./assets/fredoka-latin-wght-normal-DM6njrJ3.woff2","./assets/head-alara-DCXvngFJ.webp","./assets/head-ayra-D-pn19Pv.webp","./assets/head-izel-ELnWDWsR.webp","./assets/index-CYInWW-l.css","./assets/izel-C0DQNYE8.webp","./assets/izel-D3NtSZ7Z.webp","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./manifest.webmanifest"];
// Only this app's old copies are cleared: the other apps at the same address keep theirs for when there's no signal.
const MINE = /^(huddle-kids-|huddle-[0-9a-f]{10}$)/;
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && MINE.test(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
// A tapped "Your turn" alert brings the app's tab back (or opens it).
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((all) =>
      all.length ? all[0].focus() : self.clients.openWindow('./')
    )
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // The page itself comes from the network first, so a new version shows on the very next visit; the saved copy
  // is only for when there's no connection. Everything else has a hashed name, so the saved copy is always right.
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./', copy)); }
          return res;
        })
        .catch(() => caches.match('./'))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) =>
      hit || fetch(e.request).catch(() => caches.match('./'))
    )
  );
});
