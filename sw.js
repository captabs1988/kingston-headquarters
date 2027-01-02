// Lets Headquarters open with no WiFi. It always asks for the newest version first and uses the saved copy only if that fails or takes over 4 seconds.
const CACHE = "kingston-hq-v6", FILES = ["./", "index.html", "hq.js", "hq.css", "owners/", "docs/", "vendors/", "here/", "icon.png", "barlow-condensed-latin-600-normal.woff2", "barlow-condensed-latin-700-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("kingston-hq-") && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;      // the apps inside and Google are never touched
  const saved = () => caches.match(e.request, { ignoreSearch: true });
  const fresh = fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; });
  const slow = new Promise(ok => setTimeout(ok, 4000)).then(saved).then(r => r || fresh);
  e.respondWith(Promise.race([fresh, slow]).catch(() => saved().then(r => r || Response.error())));
});
