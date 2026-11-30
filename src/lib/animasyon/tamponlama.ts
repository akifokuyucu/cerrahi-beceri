// @ts-nocheck
// 19. Açık yara tamponlama (kesit): tabandan doldurma; sıkı / gevşek / doğru karşılaştırması.
import { el, yazi, gor, adimi, kismi, ara, yumusak } from './araclar';

export function kur([svg]) {
  // doku ve boşluk; sağ altta tünel
  const bosluk = (agiz) => `M 10 40 H ${160 - agiz} C ${150 - agiz} 90, 120 150, 160 152 C 200 150, ${170 + agiz} 90, ${160 + agiz} 40 H 310 V 185 H 10 Z`;
  const doku = el(svg, 'path', { d: bosluk(48), class: 'k-der' });
  el(svg, 'path', { d: 'M 10 40 H 112 M 208 40 H 310', stroke: 'var(--cilt-ust)', 'stroke-width': 8 });
  const tunel = el(svg, 'path', { d: 'M 192 128 C 220 140, 250 150, 280 148', stroke: 'var(--zemin)', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' });
  yazi(svg, 286, 166, 'tünel', 'k-yazi', 'end');
  // taban dokusu renkleri (değerlendirme)
  const taban = el(svg, 'g', {});
  el(taban, 'path', { d: 'M 128 140 Q 160 156 192 140', stroke: '#d64545', 'stroke-width': 6, fill: 'none' });
  el(taban, 'path', { d: 'M 120 115 Q 124 128 128 138', stroke: '#e3c14b', 'stroke-width': 6, fill: 'none' });
  el(taban, 'circle', { cx: 196, cy: 112, r: 4, fill: '#222' });
  const tabanYazi = yazi(svg, 160, 175, 'kırmızı granülasyon · sarı fibrin · siyah nekroz', 'k-yazi', 'middle');

  const eskiTampon = el(svg, 'path', { d: 'M 125 60 Q 160 70 195 60 L 195 140 Q 160 150 125 140 Z', class: 'gazli' });
  const sayac = yazi(svg, 250, 30, '', 'isaret-yazi', 'middle');
  const damlalar = [0, 1, 2, 3].map(() => el(svg, 'circle', { r: 3, fill: 'var(--steril)' }));
  const serit = el(svg, 'rect', { x: 230, y: 55, width: 60, height: 16, rx: 3, class: 'gazli' });
  // tabandan yukarı zikzak dolgu
  let d = 'M 140 146';
  for (let i = 0; i < 9; i++) { const y = 140 - i * 11; d += ` L ${i % 2 ? 140 - i * 2.5 : 180 + i * 2.5} ${y}`; }
  const dolgu = el(svg, 'path', { d, stroke: 'var(--gazli)', 'stroke-width': 11, fill: 'none', 'stroke-linejoin': 'round' });
  const dolguKenar = el(svg, 'path', { d, stroke: 'var(--soluk)', 'stroke-width': 0.8, fill: 'none' });
  const tunelSerit = el(svg, 'path', { d: 'M 280 148 C 250 150, 220 140, 192 128 C 175 118, 175 60, 186 30', stroke: 'var(--gazli)', 'stroke-width': 6, fill: 'none' });
  const ortu = el(svg, 'rect', { x: 95, y: 22, width: 130, height: 16, rx: 4, class: 'ortu' });
  const kayit = yazi(svg, 160, 16, '', 'isaret-yazi', 'middle');
  const kenar = el(svg, 'path', { class: 'kirmizi', 'stroke-width': 3 });

  return function ciz(p) {
    const { k, f } = adimi(p);
    const g = yumusak(f);
    // boşluk ağzı: gevşekte kapanmaya başlar
    doku.setAttribute('d', bosluk(k === 11 ? ara(48, 22, g) : 48));
    gor(eskiTampon, k <= 1, k === 1 ? 1 - g : 1);
    eskiTampon.setAttribute('transform', k === 1 ? `translate(0 ${-60 * g})` : '');
    sayac.textContent = k === 1 ? `çıkan parça: ${f > 0.6 ? 1 : 0}` : k === 8 ? 'konulan parça: 1' : '';
    damlalar.forEach((c, i) => {
      const yik = k === 2, sik = k === 4 && f < 0.6;
      gor(c, yik || sik);
      const t = (f * 3 + i * 0.25) % 1;
      if (yik) { c.setAttribute('cx', 150 + i * 7); c.setAttribute('cy', ara(30, 140, t)); }
      if (sik) { c.setAttribute('cx', 245 + i * 10); c.setAttribute('cy', ara(75, 110, t)); }
    });
    gor(taban, k === 3); gor(tabanYazi, k === 3);
    gor(serit, k === 4);
    serit.setAttribute('transform', k === 4 ? `translate(${30 * g} 0) scale(${1 - 0.3 * g} 1)` : '');
    const dolu = k === 5 ? g : k >= 6 && k <= 9 ? 1 : k === 10 || k === 12 ? 1 : k === 11 ? 0.45 : 0;
    kismi(dolgu, dolu); kismi(dolguKenar, dolu);
    const kalin = k === 10 ? 16 : 11;
    dolgu.style.strokeWidth = kalin;
    kismi(tunelSerit, k === 6 ? g : k >= 7 && k <= 9 ? 1 : 0);
    gor(ortu, k >= 7 && k <= 9);
    kayit.textContent = k === 9 ? 'genellikle günde 1–2 kez' : k === 10 ? 'fazla sıkı' : k === 11 ? 'gevşek: üst erken kapanır' : k === 12 ? 'doğru: ne sıkı ne gevşek' : '';
    kenar.setAttribute('d', k === 10 ? 'M 112 44 C 98 90, 118 152, 160 156 C 202 152, 222 90, 208 44' : '');
    kenar.setAttribute('class', 'kirmizi');
  };
}
