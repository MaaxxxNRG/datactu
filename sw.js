/* Datactu a rejoint nimporte-quoi.fr : ce fichier efface l'ancienne copie hors ligne */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.map(c => caches.delete(c)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll({ type: "window" })).then(c => c.forEach(x => x.navigate(x.url)))));
