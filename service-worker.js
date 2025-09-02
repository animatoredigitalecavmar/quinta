
/* Basic offline-first service worker */
const CACHE = "cm-pwa-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/placeholder-icon.png",
  "./assets/placeholder-school.jpg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE ? caches.delete(k) : null)))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  // App shell: network falling back to cache (keeps fresh when online)
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req).then(res => {
        const resClone = res.clone();
        caches.open(CACHE).then(c => c.put(req, resClone));
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }
  // Cross-origin: just try network then cache
  e.respondWith(fetch(req).catch(()=> caches.match(req)));
});
