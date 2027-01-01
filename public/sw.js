/* Service worker simples: app shell offline + cache de assets estáticos. */
const CACHE = "vendeplay-v40";
const SHELL = [
  "/",
  "/revisar",
  "/perfil",
  "/onboarding",
  "/manifest.webmanifest",
  "/icons/favicon-64.png",
  "/images/logo-3d-96.webp",
  "/images/logo-3d-256.webp",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      const old = (await caches.keys()).filter((k) => k !== CACHE);
      await Promise.all(old.map((k) => caches.delete(k)));
      await self.clients.claim();
      // Só numa atualização (havia cache de uma versão anterior): quem estava com a página
      // antiga aberta recebe a nova na hora. Na primeira visita não recarrega nada.
      if (!old.length) return;
      const tabs = await self.clients.matchAll({ type: "window" });
      // Sem esperar: a página nova só carrega depois que este service worker termina de ativar
      setTimeout(() => tabs.forEach((t) => t.navigate(t.url).catch(() => undefined)), 0);
    })(),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || url.pathname === "/version.json") return;

  // Navegação: rede primeiro, cache como fallback offline.
  // cache "no-cache": mesmo quando o Chrome reabre uma aba antiga, pergunta ao servidor se há página nova.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(new Request(req, { cache: "no-cache" }))
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("/"))),
    );
    return;
  }

  // Assets: cache primeiro
  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && (req.url.includes("/_next/static/") || req.url.includes("/icons/") || req.url.includes("/images/"))) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
