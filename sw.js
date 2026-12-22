/* Datactu : la page marche hors ligne, les données du jour sont toujours rechargées en priorité */
const VERSION = "datactu-v52";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "favicon-32.png", "apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  /* l'audio du podcast passe directement par le réseau : lecture par morceaux et pas de fichier de 30 Mo en cache */
  if (url.pathname.endsWith(".mp3") || url.host.endsWith("ausha.co")) return;
  const fresh = url.origin === location.origin && (url.pathname.endsWith("data.js") || url.pathname.endsWith("podcast.js") || url.pathname.endsWith("podcast-infos.js") || url.pathname.endsWith("urls.json") || req.mode === "navigate");
  if (fresh) {
    /* « no-cache » : on redemande toujours au serveur si la page a changé, sans attendre la fin du cache de 10 minutes */
    e.respondWith(fetch(url.href, { cache: "no-cache", credentials: "same-origin" }).then(r => { const c = r.clone(); caches.open(VERSION).then(k => k.put(req, c)); return r; }).catch(() => caches.match(req).then(r => r || caches.match("index.html"))));
  } else if (url.origin === location.origin && /^\/podcast\/.+\.(jpe?g|png|webp)$/.test(url.pathname)) {
    /* pochettes : le réseau d'abord (une pochette remplacée s'affiche tout de suite), le cache seulement hors ligne */
    e.respondWith(fetch(req).then(n => { if (n.ok && (n.headers.get("content-type") || "").startsWith("image/")) { const c = n.clone(); caches.open(VERSION).then(k => k.put(req, c)); } return n; }).catch(() => caches.match(req)));
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(n => { if (n.ok && (url.origin === location.origin || url.host.includes("fonts.g"))) { const c = n.clone(); caches.open(VERSION).then(k => k.put(req, c)); } return n; })));
  }
});
