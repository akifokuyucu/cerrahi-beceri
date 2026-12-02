// Service worker derleme sırasında üretilir (dist/sw.js): sayfa listesi ve alt klasör (base) buradan gelir.
// - Kurulumda tüm sayfalar ve onların kullandığı /_astro/ dosyaları önbelleğe alınır → internetsiz açılır.
// - Kullanımda önce ağ (4 sn zaman aşımı), ağ yoksa ya da yavaşsa önbellek: güncellemeler hemen görünür.
// - SURUM her derlemede değişir; eski önbellek silinir.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import aletVerisi from '../data/aletler.json';
import { BOLUMLER } from '../data/bolumler';

export const GET: APIRoute = async () => {
  const B = import.meta.env.BASE_URL;
  const dikisler = await getCollection('dikisler');
  const konular = (await getCollection('konular'))
    .filter((k) => !k.id.endsWith('/giris') && !k.id.startsWith('aletler/') && !k.id.startsWith('dikis/'));
  const sayfalar = [
    '',
    ...BOLUMLER.map((b) => `${b.id}/`),
    'aletler/kartlar/',
    'aletler/steril-alan/',
    ...aletVerisi.aletler.map((a) => `aletler/${a.id}/`),
    ...dikisler.map((d) => `dikis/${d.id}/`),
    ...konular.map((k) => `${k.id}/`),
  ];
  const dosyalar = [
    'manifest.webmanifest',
    'simge/simge.svg', 'simge/simge-48.png', 'simge/simge-192.png', 'simge/simge-512.png', 'simge/simge-maskable-512.png', 'simge/apple-touch-icon.png',
  ];
  const ON_YUKLE = [...sayfalar, ...dosyalar].map((p) => B + p);
  // Kritik: sayfa listesi dışındakiler (manifest, simgeler, derlenmiş CSS/JS) ve ana sayfa. Biri alınamazsa kurulum düşer.
  // Diğer sayfalardan biri alınamazsa o sayfa atlanır; kullanıldıkça önbelleğe girer.
  const KRITIK = [B, ...dosyalar.map((p) => B + p)];
  const SURUM = Date.now().toString(36);

  const kod = `const SURUM = ${JSON.stringify(SURUM)};
const ONBELLEK = "cerrahi-beceri-" + SURUM;
const ON_YUKLE = ${JSON.stringify(ON_YUKLE)};
const KRITIK = ${JSON.stringify(KRITIK)};
const ZAMAN_ASIMI = 4000;
const ANA = ${JSON.stringify(B)};

// Tarayıcının HTTP önbelleğini atlayarak getirir; kritikse hata fırlatır, değilse atlar.
async function al(c, u, kritik) {
  try {
    const y = await fetch(new Request(u, { cache: "reload" }));
    if (!y.ok) throw new Error(u + " " + y.status);
    await c.put(u, y.clone());
    return y;
  } catch (h) {
    if (kritik) throw h;
    return null;
  }
}

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(ONBELLEK);
    const ekler = new Set();
    // 1) Sayfalar ve dosyalar; sayfalardaki /_astro/ bağlantılarını topla
    await Promise.all(ON_YUKLE.map(async (u) => {
      const y = await al(c, u, KRITIK.includes(u));
      if (!y || !(y.headers.get("content-type") || "").includes("text/html")) return;
      const html = await y.text();
      for (const m of html.matchAll(/(?:href|src)="([^"]*\\/_astro\\/[^"]+)"/g)) ekler.add(new URL(m[1], location.origin).pathname);
    }));
    // 2) Sayfaların kullandığı derlenmiş CSS/JS: kritik
    await Promise.all([...ekler].map((u) => al(c, u, true)));
  })());
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((adlar) => Promise.all(
    adlar.filter((a) => a.startsWith("cerrahi-beceri-") && a !== ONBELLEK).map((a) => caches.delete(a)))));
  self.clients.claim();
});

// Önce ağ; ağ ZAMAN_ASIMI içinde yanıt vermezse ya da hata verirse önbellek. Önbellekte yoksa ağı beklemeye devam eder.
self.addEventListener("fetch", (e) => {
  const istek = e.request;
  if (istek.method !== "GET" || new URL(istek.url).origin !== location.origin) return;
  const ag = fetch(istek).then((yanit) => {
    if (yanit.ok) { const kopya = yanit.clone(); caches.open(ONBELLEK).then((c) => c.put(istek, kopya)); }
    return yanit;
  });
  ag.catch(() => {});
  e.waitUntil(ag.catch(() => {}));
  e.respondWith((async () => {
    try {
      const yanit = await Promise.race([ag, new Promise((r) => setTimeout(() => r(null), ZAMAN_ASIMI))]);
      if (yanit) return yanit;
    } catch (h) { /* ağ hatası: önbelleğe düş */ }
    const onbellek = await caches.match(istek, { ignoreSearch: true })
      || (istek.mode === "navigate" ? await caches.match(ANA) : null);
    if (onbellek) return onbellek;
    try { return await ag; } catch (h) { return Response.error(); }
  })());
});
`;
  return new Response(kod, { headers: { 'Content-Type': 'text/javascript; charset=utf-8' } });
};
