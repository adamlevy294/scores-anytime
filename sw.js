importScripts("./firebase-config.js");

if (self.SCORES_FIREBASE_CONFIG?.apiKey) {
  importScripts(
    "https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js",
    "https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js"
  );
  firebase.initializeApp(self.SCORES_FIREBASE_CONFIG);
  const messaging = firebase.messaging();
  messaging.onBackgroundMessage((payload) => {
    const data = payload.data || {};
    self.registration.showNotification(data.title || "ScoresAnyTime", {
      body: data.body || "",
      icon: "./assets/icon-192.png",
      badge: "./assets/icon-192.png",
      data: { url: data.url || "./" }
    });
  });
  self.addEventListener("notificationclick", (event) => {
    event.notification.close();
    const targetUrl = new URL(event.notification.data?.url || "./", self.location.origin).href;
    event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      const client = clients.find((item) => item.url.startsWith(self.location.origin));
      if (client) return client.navigate(targetUrl).then(() => client.focus());
      return self.clients.openWindow(targetUrl);
    }));
  });
}

const CACHE_NAME = "scores-anytime-shell-v24";
const APP_SHELL = [
  "./",
  "./index.html",
  "./app.js?v=20261231c",
  "./styles.css?v=20261231c",
  "./firebase-config.js",
  "./manifest.webmanifest",
  "./assets/icon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.startsWith("scores-anytime-shell-") && cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  const isAppCode = request.mode === "navigate"
    || /\.(?:html|js|css|webmanifest)$/i.test(url.pathname);

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    if (isAppCode) {
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response.ok) {
          await cache.put(request.mode === "navigate" ? "./index.html" : request, response.clone());
        }
        return response;
      } catch (error) {
        const cached = await cache.match(request) || (request.mode === "navigate" ? await cache.match("./index.html") : null);
        if (cached) return cached;
        throw error;
      }
    }

    const cachedResponse = await cache.match(request);
    if (cachedResponse) return cachedResponse;

    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
