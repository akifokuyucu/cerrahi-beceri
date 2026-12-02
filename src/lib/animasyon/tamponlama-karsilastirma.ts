// @ts-nocheck
// Ek karşılaştırma görünümü (numarasız, taslak): tampon sıkı / gevşek / doğru.
// Kaynaktaki 5. adım cümlesinin görselleştirmesidir; ayrı bir kaynak adımı değildir.
import { el, yazi, gor, adimi } from './araclar';

export function kur([svg]) {
  const durumlar = [
    { ad: 'Sıkı', yogun: 7, genislik: 12, renk: 'var(--yara)', agiz: 38 },
    { ad: 'Gevşek', yogun: 3, genislik: 6, renk: 'var(--isaret)', agiz: 22 },
    { ad: 'Doğru', yogun: 5, genislik: 9, renk: 'var(--olumlu)', agiz: 38 },
  ];
  const paneller = durumlar.map((d, i) => {
    const x = 8 + i * 104, cx = x + 48, g = el(svg, 'g', {});
    el(g, 'rect', { x, y: 62, width: 96, height: 100, class: 'k-der' });
    el(g, 'rect', { x, y: 56, width: 96, height: 8, class: 'k-epi' });
    // yara boşluğu (ağız gevşekte kapanmaya başlar)
    el(g, 'path', { d: `M ${cx - d.agiz} 56 C ${cx - d.agiz + 4} 110, ${cx - 14} 150, ${cx} 150 C ${cx + 14} 150, ${cx + d.agiz - 4} 110, ${cx + d.agiz} 56 Z`, fill: 'var(--zemin)' });
    // gazlı bez dolgusu
    let yol = `M ${cx - 10} 144`;
    for (let j = 0; j < d.yogun; j++) yol += ` L ${j % 2 ? cx - 22 + j : cx + 22 - j} ${140 - j * (84 / d.yogun)}`;
    el(g, 'path', { d: yol, stroke: 'var(--gazli)', 'stroke-width': d.genislik, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
    el(g, 'path', { d: yol, stroke: 'var(--soluk)', 'stroke-width': 0.8, fill: 'none' });
    yazi(g, cx, 44, d.ad, 'k-yazi-buyuk', 'middle');
    const cerceve = el(g, 'rect', { x: x - 3, y: 26, width: 102, height: 142, rx: 8, fill: 'none', stroke: d.renk, 'stroke-width': 2.5 });
    return { g, cerceve };
  });
  return function ciz(p) {
    const { k } = adimi(p);
    paneller.forEach((pn, i) => {
      const secili = k === i + 1;
      pn.g.style.opacity = k === 0 || secili ? 1 : 0.3;
      gor(pn.cerceve, secili);
    });
  };
}
