// @ts-nocheck
// 19. Açık yara tamponlama (kesit): kaynaktaki 9 adım. Sıkı / gevşek / doğru karşılaştırması: tamponlama-karsilastirma.ts
// 5. ve 6. adımda gazlı bez TEK PARÇA bir yol olarak çizilir: tünelin dibinden başlar, tabandan yukarı doldurur,
// ucu yaranın dışında kalır (parça unutulmasın).
import { el, yazi, gor, adimi, ara, yumusak } from './araclar';

export const bosluk = (agiz) => `M 10 40 H ${160 - agiz} C ${150 - agiz} 90, 120 150, 160 152 C 200 150, ${170 + agiz} 90, ${160 + agiz} 40 H 310 V 185 H 10 Z`;

/** Tek parça gazlı bez: tünel dibi → tünel ağzı → taban → zikzak dolgu → dışarıda kalan uç. */
export function tekParcaYol() {
  const tunel = 'M 280 148 C 250 150, 220 140, 192 128';
  const baglanti = 'C 175 138, 150 148, 140 146';
  let zikzak = '';
  for (let i = 0; i < 9; i++) zikzak += ` L ${i % 2 ? 140 - i * 2.5 : 180 + i * 2.5} ${140 - i * 11}`;
  const uc = ' L 200 14';
  return { d: `${tunel} ${baglanti}${zikzak}${uc}`, parcalar: [`${tunel}`, `M 192 128 ${baglanti}${zikzak}`, 'M 200 52 L 200 14'] };
}

export function kur([svg]) {
  const doku = el(svg, 'path', { d: bosluk(48), class: 'k-der' });
  el(svg, 'path', { d: 'M 10 40 H 112 M 208 40 H 310', stroke: 'var(--cilt-ust)', 'stroke-width': 8 });
  el(svg, 'path', { d: 'M 192 128 C 220 140, 250 150, 280 148', stroke: 'var(--zemin)', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' });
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

  // Tek parça gazlı bez (tek <path>); görünen kısım bir "pencere" olarak ayarlanır
  const { d, parcalar } = tekParcaYol();
  const dolgu = el(svg, 'path', { d, stroke: 'var(--gazli)', 'stroke-width': 11, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  const dolguKenar = el(svg, 'path', { d, stroke: 'var(--soluk)', 'stroke-width': 0.8, fill: 'none' });
  const olc = (pd) => { const t = el(svg, 'path', { d: pd }); const u = t.getTotalLength(); t.remove(); return u; };
  const L1 = olc(parcalar[0]), L2 = olc(parcalar[1]), L3 = olc(parcalar[2]);
  const TOPLAM = dolgu.getTotalLength();
  function pencere(bas, son) {
    const goster = son - bas > 0.5;
    for (const e of [dolgu, dolguKenar]) {
      e.style.strokeDasharray = `0 ${Math.max(0, bas)} ${Math.max(0, son - bas)} ${TOPLAM}`;
      e.style.strokeDashoffset = '0';
      e.style.visibility = goster ? 'visible' : 'hidden';
    }
  }

  const ortu = el(svg, 'rect', { x: 95, y: 22, width: 130, height: 16, rx: 4, class: 'ortu' });
  const kayit = yazi(svg, 160, 16, '', 'isaret-yazi', 'middle');

  return function ciz(p) {
    const { k, f } = adimi(p);
    const g = yumusak(f);
    doku.setAttribute('d', bosluk(48));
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

    // 5. adım: tabandan yukarı doldurma (+ dışarıda kalan uç); 6. adım: aynı parça tünelin dibine uzanır
    const dolum = k === 5 ? g : k > 5 ? 1 : 0;
    const tunelDolum = k === 6 ? g : k > 6 ? 1 : 0;
    pencere(L1 * (1 - tunelDolum), L1 + (L2 + L3) * dolum);

    gor(ortu, k >= 7);
    kayit.textContent = k === 9 ? 'günde bir ya da iki kez, ya da hekim istemine göre' : '';
  };
}
