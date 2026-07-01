const CACHE_NAME = "trivia-showdown-v1";

const APP_SHELL = [
  "/",
  "/index.html",
  "/styles.css",
  "/app.js",
  "/manifest.json",
  "/js/state.js",
  "/js/router.js",
  "/js/render.js",
  "/js/room.js",
  "/js/host.js",
  "/js/player.js",
  "/js/buzzer.js",
  "/js/scoring.js",
  "/js/final.js",
  "/js/stats.js",
  "/js/match-summary.js",
  "/data/grids/sample-grid.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
});

self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);

  // Do not cache Firebase live data requests.
  if (
    requestUrl.hostname.includes("firebaseio.com") ||
    requestUrl.hostname.includes("firestore.googleapis.com") ||
    requestUrl.hostname.includes("identitytoolkit.googleapis.com")
  ) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    })
  );
});