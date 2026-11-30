// @ts-nocheck
// 18. Temizleme yönü (üstten): kesi hattı tek yön, iki yanı içten dışa, dren çevresi dairesel.
import { el, yazi, gor, adimi, kismi } from './araclar';

export function kur([svg]) {
  el(svg, 'rect', { x: 10, y: 15, width: 300, height: 160, rx: 14, class: 'k-epi' });
  el(svg, 'line', { x1: 130, y1: 40, x2: 130, y2: 150, class: 'kirmizi', 'stroke-width': 2 });
  for (let y = 48; y <= 144; y += 14) el(svg, 'line', { x1: 123, y1: y, x2: 137, y2: y, class: 'ip', 'stroke-width': 1.5 });
  el(svg, 'circle', { cx: 230, cy: 100, r: 5, fill: 'var(--yara)' });
  yazi(svg, 230, 82, 'dren', 'k-yazi', 'middle');

  const ok = (d) => el(svg, 'path', { d, class: 'vurgu-cizgi', 'stroke-width': 2.5, 'marker-end': 'url(#ok-ucu)' });
  const defs = el(svg, 'defs', {});
  const m = el(defs, 'marker', { id: 'ok-ucu', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' });
  el(m, 'path', { d: 'M 0 0 L 10 5 L 0 10 z', fill: 'var(--isaret)' });
  // her kimlik sayfada bir kez olmalı; birden çok animasyon aynı sayfadaysa çakışmasın
  const kimlik = 'ok-ucu-' + Math.random().toString(36).slice(2, 7);
  m.setAttribute('id', kimlik);
  const okla = (d) => { const o = ok(d); o.setAttribute('marker-end', `url(#${kimlik})`); return o; };

  const hat = [okla('M 130 42 L 130 148'), okla('M 128 42 L 128 148'), okla('M 132 42 L 132 148')];
  hat[1].setAttribute('transform', 'translate(-6 0)'); hat[2].setAttribute('transform', 'translate(6 0)');
  const yanlar = [];
  for (const y of [55, 80, 105, 130]) { yanlar.push(okla(`M 120 ${y} L 80 ${y}`)); yanlar.push(okla(`M 140 ${y} L 180 ${y}`)); }
  let d = 'M 238 100';
  for (let i = 1; i <= 60; i++) { const a = (i / 60) * Math.PI * 4, r = 8 + (i / 60) * 22; d += ` L ${230 + r * Math.cos(a)} ${100 + r * Math.sin(a)}`; }
  const spiral = okla(d);
  const etiket = yazi(svg, 160, 170, '', 'isaret-yazi', 'middle');

  return function ciz(p) {
    const { k, f } = adimi(p);
    hat.forEach((h, i) => kismi(h, k > 1 || k === 0 ? (k === 0 ? 0 : 1) : k === 1 ? Math.max(0, Math.min(1, f * 3 - i)) : 0));
    yanlar.forEach((y, i) => kismi(y, k > 2 ? 1 : k === 2 ? Math.max(0, Math.min(1, f * 8 - i)) : 0));
    kismi(spiral, k === 3 ? f : 0);
    etiket.textContent = ['', 'her silişte yeni gazlı bez', 'hattın iki yanı içten dışa', 'dren çevresi içten dışa'][k];
  };
}
