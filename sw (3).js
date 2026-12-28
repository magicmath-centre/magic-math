/* Keeps the app installable: Chrome needs a service worker that handles fetch.
   It fetches normally and only falls back to a cached copy when the line is down. */
self.addEventListener('install', function () {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(function () {
      return caches.match(event.request).then(function (hit) {
        return hit || Response.error();
      });
    })
  );
});
