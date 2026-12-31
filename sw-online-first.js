// Internet primeiro; a cópia guardada só é usada sem conexão
// (ou se a rede demorar mais de 3 segundos e já houver cópia).
const CACHE = `${self.registration.scope}online`;
const MVP = "https://jerryl4b.github.io/mvp/mvp.css";

async function guardado(request) {
  const cache = await caches.open(CACHE);
  return (await cache.match(request))
    || (await caches.match(request, { ignoreSearch: true }))
    || (request.mode === "navigate"
      ? caches.match(new URL("index.html", self.registration.scope).href, { ignoreSearch: true })
      : undefined);
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const doApp = request.url.startsWith(self.registration.scope) || request.url === MVP;
  if (request.method !== "GET" || !doApp) return;

  const rede = fetch(request, { cache: "no-cache" }).then(async (response) => {
    if (response.ok || response.type === "opaque") {
      const cache = await caches.open(CACHE);
      await cache.put(request, response.clone());
    }
    return response;
  });
  event.waitUntil(rede.catch(() => {}));

  const lenta = new Promise((resolve) => setTimeout(resolve, 3000))
    .then(() => guardado(request))
    .then((copia) => copia || rede);

  event.respondWith(
    Promise.race([rede, lenta]).catch(async () => (await guardado(request)) || Response.error())
  );
});
