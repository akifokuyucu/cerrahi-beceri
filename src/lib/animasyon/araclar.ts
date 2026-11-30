// @ts-nocheck
// Animasyonların ortak çizim yardımcıları. Koordinatlar viewBox birimidir (genelde 320×190).

export const NS = 'http://www.w3.org/2000/svg';

export function el(ebeveyn, ad, oz = {}) {
  const e = document.createElementNS(NS, ad);
  for (const k in oz) {
    // CSS sınıfı bu iki özelliği ezer; çizimde verilen değer geçerli olsun diye satır içi stil olarak yazılır
    if (k === 'stroke-width' || k === 'stroke-dasharray') e.style.setProperty(k, String(oz[k]));
    else e.setAttribute(k, oz[k]);
  }
  ebeveyn.appendChild(e);
  return e;
}
export const sinir = (v, a, b) => Math.max(a, Math.min(b, v));
export const ara = (a, b, f) => a + (b - a) * f;
export const yumusak = (f) => f * f * (3 - 2 * f);
/** p'nin [a, b] aralığındaki yerel ilerlemesi (0..1) */
export const dilim = (p, a, b) => sinir((p - a) / (b - a), 0, 1);
export const IGNE_YOLU = 'M -9 0 A 9 9 0 0 1 9 0'; // kavisli iğne, merkez (0,0)

export function yazi(svg, x, y, metin, sinif = 'k-yazi', anchor = 'start') {
  const t = el(svg, 'text', { x, y, class: sinif, 'text-anchor': anchor });
  t.textContent = metin;
  return t;
}

/** Yolun f kadarını çizer (0 = hiç, 1 = tamamı). */
export function kismi(yol, f) {
  const u = yol.getTotalLength();
  yol.setAttribute('stroke-dasharray', `${u} ${u}`);
  yol.setAttribute('stroke-dashoffset', String(u * (1 - sinir(f, 0, 1))));
  yol.style.visibility = f > 0 ? 'visible' : 'hidden';
}

/** Öğeyi göster/gizle, saydamlığını ayarla. */
export function gor(e, acik, opak = 1) {
  e.style.visibility = acik ? 'visible' : 'hidden';
  e.style.opacity = acik ? opak : 0;
}

/** İğneyi (x, y) noktasına, yolun teğetine göre yerleştirir. */
export function igneYolda(igne, yol, f) {
  const u = yol.getTotalLength();
  const a = yol.getPointAtLength(u * sinir(f, 0, 1));
  const b = yol.getPointAtLength(Math.min(u, u * sinir(f, 0, 1) + 1));
  const aci = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  igne.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${aci})`);
}

/**
 * Cilt kesiti: iki yanda epidermis, dermis, ciltaltı yağ; ortada V biçimli yara.
 * guncelle(c): c = 0 açık yara, 1 kapanmış (kenarlar hafif dışa döner).
 */
export function kesitKur(svg, { etiketler = true, yaraYok = false } = {}) {
  const CX = 160, Y0 = 40, YE = 50, YD = 95, YB = 150;
  const katmanlar = [];
  for (const taraf of [-1, 1])
    for (const [ya, yb, s] of [[Y0, YE, 'k-epi'], [YE, YD, 'k-der'], [YD, YB, 'k-yag']])
      katmanlar.push({ taraf, ya, yb, e: el(svg, 'polygon', { class: s }) });
  if (etiketler) {
    yazi(svg, 14, 48, 'epidermis');
    yazi(svg, 14, 76, 'dermis');
    yazi(svg, 14, 126, 'ciltaltı yağ');
  }
  const acik = yaraYok ? 0 : 1;
  const kenar = (y, c) => CX - ara(16, 3, (y - Y0) / (YB - Y0)) * (1 - c) * acik;
  function guncelle(c) {
    const evers = 3 * c * acik;
    for (const k of katmanlar) {
      const xa = kenar(k.ya, c), xb = kenar(k.yb, c);
      const yaUst = k.ya === Y0 ? Y0 - evers : k.ya;
      const n = (x, y) => `${k.taraf < 0 ? x : 2 * CX - x},${y}`;
      const dis = k.taraf < 0 ? 10 : 310;
      k.e.setAttribute('points', [`${dis},${k.ya}`, n(xa, yaUst), n(xb, k.yb), `${dis},${k.yb}`].join(' '));
    }
  }
  guncelle(0);
  return { CX, Y0, YE, YD, YB, kenar, guncelle, katmanlar };
}

/**
 * Üstten cilt: dikdörtgen deri ve dikey yara hattı (x = 160, y 25–165).
 * guncelle(c) yara genişliğini döndürür.
 */
export function usttenKur(svg) {
  const CX = 160;
  el(svg, 'rect', { x: 10, y: 15, width: 300, height: 160, rx: 14, class: 'k-epi' });
  const yara = el(svg, 'path', { class: 'yara-cizgi' });
  function guncelle(c) {
    const gw = 8 * (1 - c) + 0.8;
    yara.setAttribute('d', `M ${CX} 25 Q ${CX + 2 * gw} 95 ${CX} 165 Q ${CX - 2 * gw} 95 ${CX} 25 Z`);
    return gw;
  }
  guncelle(0);
  return { CX, guncelle, yara };
}

/** p'den o anki adımı (k) ve adım içindeki ilerlemeyi (f, 0..1) çıkarır. k = 0 başlangıç. */
export function adimi(p) {
  if (p <= 0) return { k: 0, f: 1 };
  const k = Math.ceil(p - 1e-9);
  return { k, f: sinir(p - (k - 1), 0, 1) };
}

/** Çember yayı yolu: merkez (cx, cy), yarıçap r, a0 → a1 derece (SVG yönü: 0° sağ, 90° aşağı). */
export function yayYolu(cx, cy, r, a0, a1) {
  const n = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = n(a0), [x1, y1] = n(a1);
  const buyuk = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const yon = a1 > a0 ? 1 : 0;
  return `M ${x0} ${y0} A ${r} ${r} 0 ${buyuk} ${yon} ${x1} ${y1}`;
}
export const nokta = (cx, cy, r, a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
