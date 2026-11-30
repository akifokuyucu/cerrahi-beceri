// Çevrimdışı kullanım için service worker.
// Önce ağ, ağ yoksa önbellek: güncellemeler hemen görünür, internet yokken son sürüm açılır.
// Dosya eklenince ON_YUKLE'ye yaz; her yayında SURUM'u artır.
const SURUM = "a1";
const ON_YUKLE = [
  "./", "./index.html", "./stil.css", "./uygulama.js", "./manifest.webmanifest",
  "./veri/aletler.json",
  "./simge/simge.svg", "./simge/simge-192.png", "./simge/simge-512.png", "./simge/apple-touch-icon.png",
];
const ONBELLEK = "cerrahi-beceri-" + SURUM;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(ON_YUKLE)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(adlar => Promise.all(
    adlar.filter(a => a !== ONBELLEK).map(a => caches.delete(a)))));
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  const istek = e.request;
  if (istek.method !== "GET" || new URL(istek.url).origin !== location.origin) return;
  e.respondWith(
    fetch(istek).then(yanit => {
      if (yanit.ok) { const kopya = yanit.clone(); caches.open(ONBELLEK).then(c => c.put(istek, kopya)); }
      return yanit;
    }).catch(() => caches.match(istek, { ignoreSearch: true })
      .then(y => y || (istek.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});
