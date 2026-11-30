// @ts-nocheck
// 4. Eğrilik ve boşluk (yan görünüm): aynı uzunlukta 3/8 ve 1/2 daire iğnenin derin, dar boşluğun tabanında dönüşü.
import { el, yazi, gor, adimi, yayYolu, yumusak } from './araclar';

export function kur([svg]) {
  const SOL = 133, SAG = 187, TABAN = 140, CX = 160;
  el(svg, 'path', { d: `M 10 40 H ${SOL} V ${TABAN} H ${SAG} V 40 H 310 V 185 H 10 Z`, class: 'k-der' });
  yazi(svg, CX, 30, 'derin ve dar boşluk', 'k-yazi', 'middle');
  const UZUNLUK = Math.PI * 22; // iki iğnenin yay uzunluğu aynı

  function igne(acikAci) {
    const r = UZUNLUK / ((acikAci * Math.PI) / 180);
    const cy = TABAN - r * Math.cos(((acikAci / 2) * Math.PI) / 180); // uçlar tabanda olacak biçimde merkez
    return { r, cy, acikAci };
  }
  const i38 = igne(135), i12 = igne(180);
  const alan38 = el(svg, 'circle', { cx: CX, cy: i38.cy, r: i38.r, class: 'ince' });
  const alan12 = el(svg, 'circle', { cx: CX, cy: i12.cy, r: i12.r, class: 'ince' });
  const y38 = el(svg, 'path', { class: 'igne', 'stroke-width': 3.5 });
  const y12 = el(svg, 'path', { class: 'igne', 'stroke-width': 3.5 });
  const carpma = [SOL, SAG].map((x) => el(svg, 'circle', { cx: x, cy: i38.cy, r: 6, class: 'kirmizi' }));
  const etiket = yazi(svg, CX, 178, '', 'isaret-yazi', 'middle');

  // iğneyi döndür: başta boşlukta (üst yarı), sonunda tabanın içinde (alt yarı)
  function konum(yol, i, f) {
    const orta = -90 + 180 * yumusak(f);
    yol.setAttribute('d', yayYolu(CX, i.cy, i.r, orta - i.acikAci / 2, orta + i.acikAci / 2));
  }

  return function ciz(p) {
    const { k, f } = adimi(p);
    gor(y38, k === 1 || k === 3); gor(alan38, k === 1 || k === 3, 0.9);
    gor(y12, k === 2 || k === 3); gor(alan12, k === 2 || k === 3, 0.9);
    konum(y38, i38, k === 1 ? f : k === 3 ? 1 : 0);
    konum(y12, i12, k === 2 ? f : k === 3 ? 1 : 0);
    alan38.setAttribute('class', k === 1 || k === 3 ? 'kirmizi' : 'ince');
    alan12.setAttribute('class', k === 2 || k === 3 ? 'yesil' : 'ince');
    carpma.forEach((c) => gor(c, k === 1 && f > 0.3 && f < 0.75));
    etiket.textContent = k === 1 ? '3/8: dönüş alanı duvara çarpar' : k === 2 ? '1/2: dönüş alanı boşluğa sığar' : k === 3 ? 'kırmızı 3/8 · yeşil 1/2' : '';
  };
}
