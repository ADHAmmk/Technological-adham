const CACHE_NAME = "adham-pwa-v1";
const APP_SHELL = [
  "./Adham web.png",
  "./Screenshot 2026-05-18 142209.png",
  "./Screenshot 2026-05-18 142233.png",
  "./Screenshot 2026-05-18 142255.png",
  "./Screenshot 2026-05-18 142456.png",
  "./Screenshot 2026-05-18 142522.png",
  "./Screenshot 2026-05-18 142606.png",
  "./Screenshot 2026-05-18 142635.png",
  "./Screenshot 2026-05-18 142654.png",
  "./Screenshot 2026-05-18 142712.png",
  "./Screenshot 2026-05-18 142740.png",
  "./Screenshot 2026-05-18 142755.png",
  "./WhatsApp_Image_2026-11-17_at_7.35.56_PM-removebg-preview.png",
  "./adham-photo.jpg",
  "./adham-photo.png",
  "./download.jpg",
  "./favicon-16x16.png",
  "./go.css",
  "./ht.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./m.html",
  "./manifest.webmanifest",
  "./sitmap.xml",
  "./غع.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("adham-pwa-") && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Keep external resources such as Google Fonts and Font Awesome available
  // offline after they have been successfully downloaded once.
  if (url.origin !== self.location.origin) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && (response.ok || response.type === "opaque")) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      } catch (error) {
        return cached || Response.error();
      }
    })());
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      } catch (error) {
        return (await caches.match(request)) ||
               (await caches.match("./index.html")) ||
               Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
      }
      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
