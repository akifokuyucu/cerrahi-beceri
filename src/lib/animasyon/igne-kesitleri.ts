// @ts-nocheck
// 3. İğne kesitleri (üstten doku): iğne deliğinin biçimi ve dikiş çekilince yırtılma yönü.
import { el, yazi, gor, adimi, ara } from './araclar';

export function kur([svg]) {
  const HX = 200, HY = 95, YX = 70; // delik merkezi, yara hattı
  el(svg, 'rect', { x: 10, y: 15, width: 300, height: 160, rx: 14, class: 'k-epi' });
  el(svg, 'path', { d: `M ${YX} 25 Q ${YX + 8} 95 ${YX} 165 Q ${YX - 8} 95 ${YX} 25 Z`, class: 'yara-cizgi' });
  yazi(svg, YX, 186, 'yara', 'k-yazi', 'middle');
  // iplik: delikten yaraya doğru çekilir
  const ip = el(svg, 'path', { class: 'ip' });
  const ok = el(svg, 'path', { d: '', class: 'ip' });
  yazi(svg, 130, 80, 'çekiş yönü', 'k-yazi', 'middle');

  const kesici = el(svg, 'polygon', { fill: 'var(--igne)' });
  const ters = el(svg, 'polygon', { fill: 'var(--igne)' });
  const yuvarlak = el(svg, 'circle', { cx: HX, cy: HY, fill: 'var(--igne)' });
  const yirtik = el(svg, 'path', { class: 'vurgu-cizgi', 'stroke-width': 2.5 });
  // yırtık: delikten başlayan zikzak çizgi
  const zikzak = (x0, uzunluk, yon) => { let d = `M ${x0} ${HY}`; for (let i = 1; i <= Math.max(1, Math.round(uzunluk / 6)); i++) d += ` L ${x0 + yon * Math.min(uzunluk, i * 6)} ${HY + (i % 2 ? 5 : -5)}`; return d; };
  const lifler = el(svg, 'g', {});
  const lifYollari = [-18, -10, 10, 18].map((dy) => el(lifler, 'path', { class: 'ince', 'stroke-dasharray': 'none', 'stroke-width': 1.5 }));
  const isaret = yazi(svg, HX, 150, '', 'isaret-yazi', 'middle');

  // diğer tipler (son adım)
  const digerleri = el(svg, 'g', {});
  const kutu = (x, ad) => { yazi(digerleri, x, 150, ad, 'k-yazi-buyuk', 'middle'); };
  el(digerleri, 'path', { d: 'M 50 95 l 18 -9 h 22 a 9 9 0 0 1 0 18 h -22 Z', fill: 'var(--igne)' }); kutu(75, 'tapercut');
  el(digerleri, 'path', { d: 'M 140 86 h 30 a 9 9 0 0 1 0 18 h -30 a 9 9 0 0 1 0 -18 Z', fill: 'var(--igne)' }); kutu(160, 'künt uçlu');
  el(digerleri, 'rect', { x: 225, y: 90, width: 50, height: 10, rx: 2, fill: 'var(--igne)' }); kutu(250, 'spatula');
  const digerZemin = el(svg, 'rect', { x: 10, y: 15, width: 300, height: 160, rx: 14, class: 'k-epi' });
  svg.insertBefore(digerZemin, digerleri);

  return function ciz(p) {
    const { k, f } = adimi(p);
    const cek = k >= 1 && k <= 3 ? Math.max(0, (f - 0.35) / 0.65) : 0; // adımın ikinci yarısında çekilir
    ip.setAttribute('d', `M ${HX - 14} ${HY} L ${ara(YX + 30, YX + 12, cek)} ${HY}`);
    ok.setAttribute('d', `M 118 ${HY - 6} l -8 6 l 8 6`);
    gor(digerZemin, k === 4); gor(digerleri, k === 4);
    gor(kesici, k === 1); gor(ters, k === 2); gor(yuvarlak, k === 3 || k === 0);
    const kay = 6 * cek;
    // kesici: tepe yaraya (sola) bakar → yırtık yaraya doğru
    kesici.setAttribute('points', `${HX - 16 - kay},${HY} ${HX + 12},${HY - 14} ${HX + 12},${HY + 14}`);
    // ters kesici: düz taban yaraya bakar, tepe dışa → yırtık yaradan uzağa
    ters.setAttribute('points', `${HX + 16},${HY} ${HX - 12},${HY - 14} ${HX - 12},${HY + 14}`);
    yuvarlak.setAttribute('r', k === 3 ? ara(2, 9, Math.min(1, f * 1.6)) * (1 - 0.35 * cek) : 9);
    if (k === 1) {
      yirtik.setAttribute('d', cek > 0 ? zikzak(HX - 16, 55 * cek, -1) : '');
      isaret.textContent = cek > 0.2 ? 'yaraya doğru yırtılabilir' : '';
    } else if (k === 2) {
      yirtik.setAttribute('d', cek > 0 ? zikzak(HX + 16, 22 * cek, 1) : '');
      isaret.textContent = cek > 0.2 ? 'yırtılma yönü yaradan uzağa' : '';
    } else {
      yirtik.setAttribute('d', '');
      isaret.textContent = k === 3 && f > 0.4 ? 'doku ayrılır, delik küçük kalır' : '';
    }
    gor(lifler, k === 3);
    lifYollari.forEach((l, i) => {
      const dy = [-18, -10, 10, 18][i];
      const it = (dy > 0 ? 1 : -1) * ara(0, 10 - Math.abs(dy) * 0.3, k === 3 ? Math.min(1, f * 1.6) : 0);
      l.setAttribute('d', `M ${HX - 60} ${HY + dy} C ${HX - 20} ${HY + dy}, ${HX - 15} ${HY + dy + it}, ${HX} ${HY + dy + it} S ${HX + 20} ${HY + dy}, ${HX + 60} ${HY + dy}`);
    });
  };
}
