const CACHE_PREFIX = "art4clue-preview-";
const CACHE = CACHE_PREFIX + "0.3.0-5";
const ARTWORKS = [
  204758, 253370, 254502, 337058, 435702, 436105, 436282, 436453, 436575,
  437245, 437310, 437372, 437536, 437826, 437881, 437903, 437986, 45434, 459016, 547802
];
const SHELL = "./index.html";
const FILES = [
  SHELL, "./style.css", "./app.js", "./logic.js", "./manifest.webmanifest",
  "./icon.svg", "./icon-192.png", "./icon-512.png", "./content.json", ...ARTWORKS.map(id => "./artworks/" + id + ".webp")
];
const urls = new Set(FILES.map(path => new URL(path, self.registration.scope).href));

self.addEventListener("install", event => {
  const requests = FILES.map(path => new Request(new URL(path, self.registration.scope), {
    cache: "reload"
  }));
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(requests)));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  const appNavigation = request.mode === "navigate" &&
    url.origin === scope.origin &&
    (url.pathname === scope.pathname || url.pathname === scope.pathname + "index.html");
  if (!appNavigation && !urls.has(url.href)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(appNavigation ? SHELL : request);
    return cached ?? fetch(request);
  })());
});
