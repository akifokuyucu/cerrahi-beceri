// @ts-nocheck
// Dikiş animasyonları için ortak motor. Bir dikiş, adım adım ipin geçişleri olarak tanımlanır:
//   gecisler[adım] = [{ v: görünüm sırası, d: SVG yolu, tur: 'ust' (cilt üstünde, görünür) | 'alt' (cilt altında) }]
// Bir adımın geçişleri o adım içinde sırayla çizilir; iğne çizilen geçişin ucunda ilerler.
// kapanma: kenarların yaklaştığı adım (düğüm). dugumler: [{ v, x, y, adim }].
import { el, kismi, gor, igneYolda, adimi, dilim, yumusak, IGNE_YOLU, kesitKur, usttenKur } from './araclar';

export const SAHNE = {
  ust: (svg) => usttenKur(svg),
  kesit: (svg) => kesitKur(svg),
  bos: (svg) => { el(svg, 'rect', { x: 10, y: 15, width: 300, height: 160, rx: 14, class: 'k-epi' }); return { guncelle() {} }; },
};

export function dikisMotoru(svgler, { sahneler, gecisler, dugumler = [], kapanma = 0, ek }) {
  const sahne = sahneler.map((s, i) => (typeof s === 'function' ? s(svgler[i]) : SAHNE[s](svgler[i])));
  const ogeler = gecisler.map((adim) =>
    adim.map((g) => {
      const e = el(svgler[g.v], 'path', { d: g.d, class: 'ip' });
      if (g.tur === 'alt' && sahneler[g.v] !== 'kesit') { e.style.opacity = 0.5; e.style.strokeWidth = 1.8; }
      return { ...g, e };
    }),
  );
  const dugumEl = dugumler.map((d) => ({ ...d, e: el(svgler[d.v], 'circle', { cx: d.x, cy: d.y, r: 4, class: 'dugum' }) }));
  const igneler = svgler.map((s) => el(s, 'path', { d: IGNE_YOLU, class: 'igne' }));

  return function ciz(p) {
    const { k, f } = adimi(p);
    const c = kapanma ? yumusak(dilim(p, kapanma - 1, kapanma)) : 0;
    sahne.forEach((s) => s.guncelle(c));
    const aktif = svgler.map(() => null);
    ogeler.forEach((adim, j) => {
      const n = j + 1;
      adim.forEach((g, i) => {
        let fr = 0;
        if (k === 0) fr = 0;
        else if (n < k) fr = 1;
        else if (n === k) fr = Math.max(0, Math.min(1, f * adim.length - i));
        kismi(g.e, fr);
        if (fr > 0 && fr < 1) aktif[g.v] = [g.e, fr];
      });
    });
    igneler.forEach((ig, v) => {
      gor(ig, !!aktif[v]);
      if (aktif[v]) igneYolda(ig, aktif[v][0], aktif[v][1]);
    });
    dugumEl.forEach((d) => gor(d.e, k >= d.adim && k > 0, k === d.adim ? f : 1));
    if (ek) ek(p, k, f, c);
  };
}

// Kesit görünümünde basit bir döngü (basit tek tek gibi): giriş xL, çıkış xR, derinlik y
export const dongu = (xL, xR, y = 140) => `M ${xL} 40 C ${xL - 12} ${y}, ${xR + 12} ${y}, ${xR} 40`;
