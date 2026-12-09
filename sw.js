const VERSION = "v4";
const CACHE = `pwa-cache:${VERSION}`;
const FILES = [
  "./",
  "./index.html",
  "./catalog.html",
  "./item.html",
  "./style.css",
  "./catalog.js",
  "./catalog-page.js",
  "./item.js",
  "./script.js",
  "./images/forest.png",
   "./images/mountains.png",
  "./images/river.png",
  "./manifest.webmanifest",
  "./images/icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE)
          .map((key) => caches.delete(key))
      )
    )
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        return cached;
      }

      return fetch(event.request);
    })
  );
});