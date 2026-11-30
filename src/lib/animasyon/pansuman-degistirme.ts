// @ts-nocheck
// 17. Pansuman değiştirme (kapalı pansuman): 9 adımlı sahne, üstten.
import { el, yazi, gor, adimi, ara, yumusak } from './araclar';

export function kur([svg]) {
  el(svg, 'rect', { x: 10, y: 15, width: 300, height: 160, rx: 14, class: 'k-epi' });
  // kesi hattı ve dikişler
  el(svg, 'line', { x1: 130, y1: 45, x2: 130, y2: 145, class: 'kirmizi', 'stroke-width': 2 });
  for (let y = 52; y <= 140; y += 14) el(svg, 'line', { x1: 122, y1: y, x2: 138, y2: y, class: 'ip', 'stroke-width': 1.6 });
  // dren
  el(svg, 'circle', { cx: 215, cy: 125, r: 5, fill: 'var(--yara)' });
  el(svg, 'path', { d: 'M 215 125 C 240 125, 260 140, 305 150', class: 'ince', 'stroke-dasharray': 'none', 'stroke-width': 5 });
  yazi(svg, 215, 145, 'dren', 'k-yazi', 'middle');

  const steril = el(svg, 'rect', { x: 230, y: 25, width: 70, height: 55, rx: 4, class: 'steril', opacity: 0.8 });
  const sterilYazi = yazi(svg, 265, 56, 'steril alan', 'k-yazi', 'middle');
  const eski = el(svg, 'g', {});
  el(eski, 'rect', { x: 105, y: 35, width: 50, height: 120, rx: 4, class: 'gazli' });
  el(eski, 'rect', { x: 100, y: 45, width: 60, height: 8, class: 'ortu' });
  el(eski, 'rect', { x: 100, y: 137, width: 60, height: 8, class: 'ortu' });
  el(eski, 'ellipse', { cx: 130, cy: 100, rx: 10, ry: 18, fill: 'var(--isaret)', opacity: 0.25 });
  const yeni = el(svg, 'g', {});
  el(yeni, 'rect', { x: 98, y: 28, width: 64, height: 134, rx: 6, class: 'gazli' });
  el(yeni, 'rect', { x: 92, y: 28, width: 76, height: 134, rx: 8, fill: 'none', stroke: 'var(--ortu)', 'stroke-width': 5 });
  const buyutec = el(svg, 'g', {});
  el(buyutec, 'circle', { cx: 0, cy: 0, r: 16, fill: 'none', stroke: 'var(--isaret)', 'stroke-width': 2.5 });
  el(buyutec, 'line', { x1: 11, y1: 11, x2: 24, y2: 24, stroke: 'var(--isaret)', 'stroke-width': 3 });
  const gazli = el(svg, 'rect', { width: 14, height: 14, rx: 2, class: 'gazli' });
  const iz = el(svg, 'path', { class: 'vurgu-cizgi', 'stroke-width': 2, opacity: 0.7 });
  const tepsi = el(svg, 'g', {});
  el(tepsi, 'rect', { x: 18, y: 120, width: 70, height: 48, rx: 6, fill: 'var(--yuzey2)', stroke: 'var(--cizgi)' });
  el(tepsi, 'rect', { x: 24, y: 128, width: 16, height: 14, class: 'gazli' });
  el(tepsi, 'rect', { x: 46, y: 124, width: 10, height: 22, rx: 3, class: 'ortu' });
  el(tepsi, 'rect', { x: 62, y: 130, width: 20, height: 12, class: 'steril' });
  yazi(tepsi, 53, 162, 'malzeme', 'k-yazi', 'middle');
  const eldiven = yazi(svg, 20, 30, '', 'isaret-yazi', 'start');
  const kayit = el(svg, 'g', {});
  el(kayit, 'rect', { x: 230, y: 30, width: 60, height: 76, rx: 4, fill: 'var(--yuzey)', stroke: 'var(--cizgi)' });
  for (let i = 0; i < 5; i++) el(kayit, 'line', { x1: 238, y1: 44 + i * 12, x2: 282 - (i % 2) * 12, y2: 44 + i * 12, stroke: 'var(--soluk)', 'stroke-width': 2 });

  // temizleme hareketi: f → gazlı bez konumu (önce hat üstü yukarıdan aşağı, sonra iki yan içten dışa, sonra dren çevresi)
  function temizlik(f) {
    if (f < 0.45) { const g = (f / 0.45) * 3; const i = Math.floor(Math.min(2.999, g)); return [130, ara(45, 145, g - i), `M 130 45 L 130 ${ara(45, 145, g - i)}`]; }
    if (f < 0.75) { const g = (f - 0.45) / 0.3; const sag = g > 0.5; const h = (g % 0.5) * 2; return [sag ? ara(140, 175, h) : ara(120, 85, h), 95, ''] }
    const a = ((f - 0.75) / 0.25) * Math.PI * 4, r = ara(8, 24, (f - 0.75) / 0.25);
    return [215 + r * Math.cos(a), 125 + r * Math.sin(a), ''];
  }

  return function ciz(p) {
    const { k, f } = adimi(p);
    const g = yumusak(f);
    gor(tepsi, k === 1 || k === 0, k === 1 ? g : 1);
    eldiven.textContent = k === 2 ? 'el hijyeni · temiz eldiven' : k === 5 ? 'el hijyeni · steril eldiven' : '';
    // eski pansuman 3. adımda soyulur
    const soy = k > 3 ? 1 : k === 3 ? g : 0;
    gor(eski, soy < 1 && k < 4);
    eski.setAttribute('transform', `translate(${-80 * soy} ${10 * soy}) rotate(${-20 * soy} 130 95)`);
    eski.style.opacity = 1 - 0.6 * soy;
    gor(buyutec, k === 4);
    buyutec.setAttribute('transform', `translate(${ara(120, 145, Math.sin(f * Math.PI))} ${ara(50, 140, f)})`);
    gor(steril, k >= 5 && k <= 7); gor(sterilYazi, k >= 5 && k <= 7);
    const temiz = k === 6 || k === 7;
    gor(gazli, temiz);
    if (temiz) {
      const [x, y, d] = temizlik(f);
      gazli.setAttribute('x', x - 7); gazli.setAttribute('y', y - 7);
      gazli.style.opacity = k === 7 ? 0.6 : 1;
      iz.setAttribute('d', d);
    } else iz.setAttribute('d', '');
    gor(yeni, k >= 8, k === 8 ? g : 1);
    gor(kayit, k === 9, g);
  };
}
