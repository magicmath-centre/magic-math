/* Keeps the app installable: Chrome needs a service worker that handles fetch.
   It only ever touches this site's own GET requests. Anything else - the
   database, the sign-in call - goes straight to the network untouched, which
   is what the previous version got wrong. */
self.addEventListener('install', function () {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function (event) {
  var url;
  try { url = new URL(event.request.url); } catch (e) { return; }
  if (event.request.method !== 'GET') return;
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request).catch(function () {
      return caches.match(event.request).then(function (hit) {
        return hit || Response.error();
      });
    })
  );
});
