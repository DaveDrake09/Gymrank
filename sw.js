// GymRank service worker – cachar appens skal så den startar snabbt och offline.
// Supabase-anrop går alltid direkt mot nätet (data ska vara färsk).
const CACHE = "gymrank-v2";
const SHELL = ["/", "/index.html", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;

  // Sidan och config.js: nätet först (så nya nycklar/uppdateringar slår igenom direkt)
  if (e.request.mode === "navigate" || url.pathname === "/config.js") {
    e.respondWith(
      fetch(e.request).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request.mode === "navigate" ? "/index.html" : e.request, copy)); }
        return res;
      }).catch(() => caches.match(e.request.mode === "navigate" ? "/index.html" : e.request))
    );
    return;
  }
  // Statiska filer: cache först, uppdatera i bakgrunden
  e.respondWith(
    caches.match(e.request).then((hit) => {
      const net = fetch(e.request).then((res) => {
        if (res.ok) caches.open(CACHE).then((c) => c.put(e.request, res.clone()));
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
