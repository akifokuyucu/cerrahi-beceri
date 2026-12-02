// @ts-nocheck
// 6. USP kalınlık ölçeği: 2'den 7-0'a ipliklerin göreli kalınlığı (büyütülmüş), metrik karşılığı.
import { el, yazi, gor, adimi, kismi } from './araclar';

// Kaynak tablodaki çap aralıklarının ortası (mm); 2-0: 0,30–0,34; çizgi kalınlığı = çap × 40 (büyütme)
export const USP = [
  ['2', '5', 0.545], ['1', '4', 0.445], ['0', '3,5', 0.37], ['2-0', '3', 0.32], ['3-0', '2', 0.22],
  ['4-0', '1,5', 0.17], ['5-0', '1', 0.12], ['6-0', '0,7', 0.08], ['7-0 ve altı', '0,5 ve altı', 0.05],
];

export function kur([svg]) {
  yazi(svg, 12, 18, 'USP', 'k-yazi', 'start');
  yazi(svg, 70, 18, 'metrik', 'k-yazi', 'start');
  yazi(svg, 300, 18, 'göreli kalınlık (büyütülmüş)', 'k-yazi', 'end');
  const satirlar = USP.map(([usp, metrik, cap], i) => {
    const y = 40 + i * 29;
    const a = yazi(svg, 12, y + 4, usp, 'k-yazi-buyuk', 'start');
    const b = yazi(svg, 70, y + 4, metrik, 'k-yazi-buyuk', 'start');
    const cizgi = el(svg, 'path', { d: `M 125 ${y} L 300 ${y}`, class: 'ip', 'stroke-width': Math.max(1.2, cap * 40), 'stroke-linecap': 'butt' });
    return { a, b, cizgi };
  });
  return function ciz(p) {
    const { k, f } = adimi(p);
    satirlar.forEach((s, i) => {
      const n = i + 1;
      const acik = k >= n || k === 0;
      kismi(s.cizgi, k === 0 ? 1 : k > n ? 1 : k === n ? f : 0);
      const op = k === 0 || k === n ? 1 : 0.45;
      [s.a, s.b, s.cizgi].forEach((e) => (e.style.opacity = acik ? op : 0.2));
    });
  };
}
