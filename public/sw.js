// Chrome, Edge and Android only offer to install a site when a service worker
// controls the page. It caches nothing: results change live, so every request
// goes straight to the network.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
