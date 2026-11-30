// @ts-nocheck
// 2. İğne anatomisi: parçaya dokununca o adıma gider. Adımlar: uç, gövde, arka uç, uzunluk, kiriş, yarıçap, tel çapı.
import { el, yazi, kismi, gor, adimi, yayYolu, nokta } from './araclar';

export function kur([svg], baglam) {
  const CX = 160, CY = 175, R = 120, A0 = -157.5, A1 = -22.5; // 3/8 daire; sol uç arka uç, sağ uç sivri uç
  const aci = (t) => A0 + (A1 - A0) * t; // t: arka uçtan (0) uca (1)

  el(svg, 'path', { d: yayYolu(CX, CY, R, A0, A1), class: 'igne', 'stroke-width': 6 });
  // iplik arka uçtan çıkar
  const [sx, sy] = nokta(CX, CY, R, A0);
  el(svg, 'path', { d: `M ${sx} ${sy} q -14 18 -34 22 t -10 30`, class: 'ip' });
  const [ux, uy] = nokta(CX, CY, R, A1);
  el(svg, 'path', { d: `M ${ux - 3} ${uy - 4} L ${ux + 4} ${uy + 7} L ${ux + 6} ${uy - 3} Z`, fill: 'var(--igne)' });

  // vurgu yolları
  const parca = (t0, t1) => el(svg, 'path', { d: yayYolu(CX, CY, R, aci(t0), aci(t1)), class: 'vurgu-cizgi', 'stroke-width': 10, opacity: 0.85 });
  const vUc = parca(0.82, 1), vGovde = parca(0.1, 0.82), vArka = parca(0, 0.1);
  const vUzun = el(svg, 'path', { d: yayYolu(CX, CY, R + 16, A0, A1), class: 'vurgu-cizgi', 'stroke-width': 2.5 });
  const vKiris = el(svg, 'path', { d: `M ${sx} ${sy} L ${ux} ${uy}`, class: 'vurgu-cizgi', 'stroke-width': 2.5 });
  const cember = el(svg, 'circle', { cx: CX, cy: CY, r: R, class: 'ince' });
  const [tx, ty] = nokta(CX, CY, R, -90);
  const vYari = el(svg, 'path', { d: `M ${CX} ${CY} L ${tx} ${ty}`, class: 'vurgu-cizgi', 'stroke-width': 2.5 });
  const merkez = el(svg, 'circle', { cx: CX, cy: CY, r: 3, class: 'isaret' });
  // tel çapı: büyüteç
  const [gx, gy] = nokta(CX, CY, R, aci(0.62));
  const buyutec = el(svg, 'g', {});
  el(buyutec, 'circle', { cx: gx + 40, cy: gy + 52, r: 24, fill: 'var(--yuzey)', stroke: 'var(--isaret)', 'stroke-width': 2 });
  el(buyutec, 'line', { x1: gx + 6, y1: gy + 8, x2: gx + 24, y2: gy + 34, stroke: 'var(--isaret)', 'stroke-width': 1.5 });
  el(buyutec, 'rect', { x: gx + 22, y: gy + 45, width: 36, height: 14, fill: 'var(--igne)', rx: 2 });
  el(buyutec, 'path', { d: `M ${gx + 62} ${gy + 45} v 14 M ${gx + 59} ${gy + 45} h 6 M ${gx + 59} ${gy + 59} h 6`, stroke: 'var(--isaret)', 'stroke-width': 1.5 });

  const etiket = (x, y, m, anchor = 'middle') => yazi(svg, x, y, m, 'isaret-yazi', anchor);
  const eUc = etiket(ux + 6, uy + 24, 'uç', 'end');
  const eGovde = etiket(CX, 42, 'gövde');
  const eArka = etiket(sx + 4, sy + 24, 'arka uç', 'start');
  const eUzun = etiket(CX, 30, 'uzunluk (eğri boyunca)');
  const eKiris = etiket(CX, sy - 6, 'kiriş (düz çizgi)');
  const eYari = etiket(CX + 6, 120, 'yarıçap', 'start');
  const eTel = etiket(gx + 40, gy + 90, 'tel çapı');

  // dokunma alanları: parçaya dokun → o adım
  const alan = (t0, t1, n) => {
    const a = el(svg, 'path', { d: yayYolu(CX, CY, R, aci(t0), aci(t1)), stroke: 'transparent', 'stroke-width': 26, fill: 'none', style: 'cursor:pointer' });
    a.addEventListener('click', () => baglam.adimaGit(n));
  };
  alan(0.82, 1, 1); alan(0.1, 0.82, 2); alan(0, 0.1, 3);

  return function ciz(p) {
    const { k, f } = adimi(p);
    gor(vUc, k === 1); gor(eUc, k === 1 || k === 0);
    gor(vGovde, k === 2); gor(eGovde, k === 2 || k === 0);
    gor(vArka, k === 3); gor(eArka, k === 3 || k === 0);
    kismi(vUzun, k === 4 ? f : 0); gor(eUzun, k === 4);
    kismi(vKiris, k === 5 ? f : 0); gor(eKiris, k === 5);
    gor(cember, k === 6, 0.7); gor(merkez, k === 6); kismi(vYari, k === 6 ? f : 0); gor(eYari, k === 6);
    gor(buyutec, k === 7, f); gor(eTel, k === 7);
  };
}
