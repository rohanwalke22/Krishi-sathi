/* Krishi Sathi - lets the app open without internet after the first visit.
   Change CACHE name whenever you update files so phones fetch the new ones. */
var CACHE = "krishi-sathi-v2";
var FILES = [
  "./",
  "index.html",
  "manifest.json",
  "css/style.css",
  "js/i18n.js",
  "js/i18n2.js",
  "js/crops.js",
  "js/engine.js",
  "js/storage.js",
  "js/speech.js",
  "js/ui.js",
  "js/screens.js",
  "js/app.js",
  "icons/icon-192.png",
  "icons/icon-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(FILES);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) {
            return k !== CACHE;
          })
          .map(function (k) {
            return caches.delete(k);
          })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return (
        hit ||
        fetch(e.request).catch(function () {
          return caches.match("index.html");
        })
      );
    })
  );
});
