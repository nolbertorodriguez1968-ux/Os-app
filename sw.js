/* Os - service worker minimo.
   No guarda copias: siempre usa la version publicada mas nueva.
   Sirve para que el telefono reconozca la app como instalable. */
self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function () {
  /* Sin cache: la red responde siempre. */
});
