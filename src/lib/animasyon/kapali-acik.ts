// @ts-nocheck
// 20. Kapalı ↔ açık pansuman: üç tip yan yana, kesit.
import { el, yazi, gor, adimi } from './araclar';

export function kur([svg]) {
  const paneller = [];
  const baslik = ['Kapalı', 'Açık', 'Açık yara'];
  for (let i = 0; i < 3; i++) {
    const x = 8 + i * 104, g = el(svg, 'g', {});
    const w = 96, cx = x + w / 2;
    el(g, 'rect', { x, y: 70, width: w, height: 10, class: 'k-epi' });
    el(g, 'rect', { x, y: 80, width: w, height: 40, class: 'k-der' });
    el(g, 'rect', { x, y: 120, width: w, height: 40, class: 'k-yag' });
    if (i < 2) {
      el(g, 'line', { x1: cx, y1: 70, x2: cx, y2: 140, stroke: 'var(--yara)', 'stroke-width': 1.2 });
      el(g, 'path', { d: `M ${cx - 12} 70 C ${cx - 16} 110, ${cx + 16} 110, ${cx + 12} 70`, class: 'ip', 'stroke-width': 2 });
    } else {
      el(g, 'path', { d: `M ${cx - 26} 70 C ${cx - 26} 120, ${cx - 10} 145, ${cx} 145 C ${cx + 10} 145, ${cx + 26} 120, ${cx + 26} 70 Z`, fill: 'var(--zemin)' });
      el(g, 'path', { d: `M ${cx - 20} 74 C ${cx - 20} 116, ${cx - 8} 139, ${cx} 139 C ${cx + 8} 139, ${cx + 20} 116, ${cx + 20} 74 Z`, class: 'gazli' });
    }
    if (i !== 1) el(g, 'rect', { x: cx - 34, y: 56, width: 68, height: 12, rx: 3, class: 'ortu' });
    yazi(g, cx, 40, baslik[i], 'k-yazi-buyuk', 'middle');
    const cerceve = el(g, 'rect', { x: x - 3, y: 26, width: w + 6, height: 140, rx: 8, fill: 'none', stroke: 'var(--vurgu)', 'stroke-width': 2.5 });
    paneller.push({ g, cerceve });
  }
  return function ciz(p) {
    const { k } = adimi(p);
    paneller.forEach((pn, i) => {
      const secili = k === i + 1;
      pn.g.style.opacity = k === 0 || secili ? 1 : 0.3;
      gor(pn.cerceve, secili);
    });
  };
}
