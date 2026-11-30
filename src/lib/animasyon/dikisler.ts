// @ts-nocheck
// 9–16. Dikiş teknikleri animasyonları (dikiş motoruyla). Adım yazıları: src/data/animasyonlar.ts (taslak).
import { dikisMotoru, dongu } from './dikis-motoru';
import { el, yazi, gor, ara, yumusak } from './araclar';

const L = 128, R = 192; // üstten görünümde giriş / çıkış çizgileri
const KL = 118, KR = 202; // kesitte giriş / çıkış

// 9. Basit devamlı
export function basitDevamli(svgler) {
  const Y = [50, 80, 110, 140];
  const gecis = (i) => [
    { v: 0, d: `M ${R} ${Y[i - 1]} L ${L} ${Y[i]}`, tur: 'ust' },
    { v: 0, d: `M ${L} ${Y[i]} L ${R} ${Y[i]}`, tur: 'alt' },
    { v: 1, d: `M ${KR} 40 Q 160 24 ${KL} 40`, tur: 'ust' },
    { v: 1, d: dongu(KL, KR), tur: 'alt' },
  ];
  return dikisMotoru(svgler, {
    sahneler: ['ust', 'kesit'],
    gecisler: [
      [{ v: 0, d: `M ${L} ${Y[0]} L ${R} ${Y[0]}`, tur: 'alt' }, { v: 1, d: dongu(KL, KR), tur: 'alt' }],
      gecis(1), gecis(2), gecis(3),
      [],
    ],
    dugumler: [{ v: 0, x: L - 6, y: Y[0], adim: 1 }, { v: 0, x: R + 6, y: Y[3], adim: 5 }, { v: 1, x: KL - 4, y: 34, adim: 1 }],
    kapanma: 5,
  });
}

// 10. Kilitli devamlı (feston): üstten
export function kilitliDevamli(svgler) {
  const Y = [50, 80, 110, 140];
  const gecis = (i) => [
    { v: 0, d: `M ${L} ${Y[i]} L ${R} ${Y[i]}`, tur: 'alt' },
    { v: 0, d: `M ${R} ${Y[i]} C ${R + 14} ${Y[i] - 6}, ${R + 14} ${Y[i] - 22}, ${R} ${Y[i - 1] + 4}`, tur: 'ust' },
    { v: 0, d: `M ${R} ${Y[i - 1] + 4} L ${L} ${Y[i]}`, tur: 'ust' },
  ];
  const motor = dikisMotoru(svgler, {
    sahneler: ['ust'],
    gecisler: [[{ v: 0, d: `M ${L} ${Y[0]} L ${R} ${Y[0]}`, tur: 'alt' }], gecis(1), gecis(2), gecis(3), []],
    dugumler: [{ v: 0, x: L - 6, y: Y[0], adim: 1 }, { v: 0, x: R + 6, y: Y[3], adim: 5 }],
    kapanma: 5,
  });
  const kilit = Y.slice(1).map((y) => el(svgler[0], 'circle', { cx: R, cy: y - 4, r: 4, fill: 'none', stroke: 'var(--isaret)', 'stroke-width': 1.5 }));
  return (p) => { motor(p); kilit.forEach((c, i) => gor(c, p >= i + 2)); };
}

// 11. Dikey matris (Donati): kesit; uzak-uzak derin, yakın-yakın yüzeyel
export function dikeyMatris(svgler) {
  const UL = 92, UR = 228, YL = 132, YR = 188;
  return dikisMotoru(svgler, {
    sahneler: ['kesit'],
    gecisler: [
      [{ v: 0, d: `M ${UL} 40 C ${UL - 8} 120, 140 150, 160 150`, tur: 'alt' }],
      [{ v: 0, d: `M 160 150 C 180 150, ${UR + 8} 120, ${UR} 40`, tur: 'alt' }],
      [{ v: 0, d: `M ${UR} 40 Q ${(UR + YR) / 2} 28 ${YR} 40`, tur: 'ust' }, { v: 0, d: `M ${YR} 40 C ${YR - 4} 66, 170 72, 160 72`, tur: 'alt' }],
      [{ v: 0, d: `M 160 72 C 150 72, ${YL + 4} 66, ${YL} 40`, tur: 'alt' }],
      [{ v: 0, d: `M ${YL} 40 Q ${(UL + YL) / 2} 30 ${UL + 6} 36`, tur: 'ust' }],
    ],
    dugumler: [{ v: 0, x: UL + 6, y: 34, adim: 5 }],
    kapanma: 5,
  });
}

// 12. Yatay matris (U): üstten + kesit
export function yatayMatris(svgler) {
  return dikisMotoru(svgler, {
    sahneler: ['ust', 'kesit'],
    gecisler: [
      [{ v: 0, d: `M ${L} 80 L ${R} 80`, tur: 'alt' }, { v: 1, d: dongu(KL, KR), tur: 'alt' }],
      [{ v: 0, d: `M ${R} 80 L ${R} 110`, tur: 'ust' }],
      [{ v: 0, d: `M ${R} 110 L ${L} 110`, tur: 'alt' }, { v: 1, d: `M ${KR} 40 C ${KR + 12} 132, ${KL - 12} 132, ${KL} 40`, tur: 'alt' }],
      [{ v: 0, d: `M ${L} 110 L ${L} 96`, tur: 'ust' }],
    ],
    dugumler: [{ v: 0, x: L - 4, y: 95, adim: 4 }, { v: 1, x: KL - 4, y: 34, adim: 4 }],
    kapanma: 4,
  });
}

// 13. Köşe dikişi: V biçimli yarada flep ucu, üstten
export function koseDikisi(svgler) {
  const svg = svgler[0];
  const flep = { g: null };
  const sahne = (s) => {
    el(s, 'rect', { x: 10, y: 15, width: 300, height: 160, rx: 14, class: 'k-epi' });
    const g = el(s, 'g', {});
    el(g, 'path', { d: 'M 40 52 L 168 95 L 40 138 Z', class: 'k-der', opacity: 0.55 });
    flep.g = g;
    el(s, 'path', { d: 'M 40 45 L 176 95 L 40 145', fill: 'none', class: 'kirmizi', 'stroke-width': 3 });
    yazi(s, 70, 99, 'flep', 'k-yazi', 'middle');
    return { guncelle(c) { g.setAttribute('transform', `translate(${6 * c} 0)`); } };
  };
  return dikisMotoru(svgler, {
    sahneler: [sahne],
    gecisler: [
      [{ v: 0, d: 'M 215 62 L 168 86', tur: 'alt' }],
      [{ v: 0, d: 'M 158 86 C 150 90, 150 100, 158 104', tur: 'alt' }],
      [{ v: 0, d: 'M 168 104 L 215 128', tur: 'alt' }],
      [{ v: 0, d: 'M 215 128 Q 226 95 215 62', tur: 'ust' }],
    ],
    dugumler: [{ v: 0, x: 221, y: 95, adim: 4 }],
    kapanma: 4,
  });
}

// 14. İntradermal devamlı: üstten + kesit; dermis içinde zikzak
export function intradermal(svgler) {
  const sol = 150, sag = 170;
  const isirik = (y0, y1, x) => ({ v: 0, d: `M ${x} ${y0} L ${x} ${y1}`, tur: 'alt' });
  const karsi = (x0, x1, y) => ({ v: 0, d: `M ${x0} ${y} L ${x1} ${y}`, tur: 'alt' });
  return dikisMotoru(svgler, {
    sahneler: ['ust', 'kesit'],
    gecisler: [
      [{ v: 0, d: 'M 160 8 L 160 22 L 150 30', tur: 'ust' }, { v: 1, d: 'M 100 30 Q 115 40 132 66', tur: 'alt' }],
      [isirik(30, 60, sol), karsi(sol, sag, 60), { v: 1, d: 'M 132 66 C 140 76, 180 76, 188 66', tur: 'alt' }],
      [isirik(60, 90, sag), karsi(sag, sol, 90), { v: 1, d: 'M 188 66 C 180 58, 140 58, 132 66', tur: 'alt' }],
      [isirik(90, 120, sol), karsi(sol, sag, 120), isirik(120, 150, sag)],
      [{ v: 0, d: `M ${sag} 150 L 160 168 L 160 182`, tur: 'ust' }],
    ],
    kapanma: 5,
  });
}

// 15. Gömülü dermal: kesit; düğüm derinde
export function gomuluDermal(svgler) {
  return dikisMotoru(svgler, {
    sahneler: ['kesit'],
    gecisler: [
      [{ v: 0, d: 'M 150 92 C 118 92, 118 60, 146 58', tur: 'alt' }],
      [{ v: 0, d: 'M 146 58 L 174 58', tur: 'alt' }, { v: 0, d: 'M 174 58 C 202 60, 202 92, 170 92', tur: 'alt' }],
      [{ v: 0, d: 'M 170 92 L 160 96 L 150 92', tur: 'alt' }],
      [],
    ],
    dugumler: [{ v: 0, x: 160, y: 96, adim: 3 }],
    kapanma: 3,
  });
}

// 16a. 8 dikişi: üstten
export function sekizDikis(svgler) {
  return dikisMotoru(svgler, {
    sahneler: ['ust'],
    gecisler: [
      [{ v: 0, d: `M ${L} 70 L ${R} 70`, tur: 'alt' }],
      [{ v: 0, d: `M ${R} 70 L ${L} 120`, tur: 'ust' }],
      [{ v: 0, d: `M ${L} 120 L ${R} 120`, tur: 'alt' }],
      [{ v: 0, d: `M ${R} 120 L ${L + 4} 72`, tur: 'ust' }],
    ],
    dugumler: [{ v: 0, x: L - 2, y: 70, adim: 4 }],
    kapanma: 4,
  });
}

// 16b. Kese ağzı: üstten; delik çevresinde ısırıklar, çekince büzülür
export function keseAgzi(svgler) {
  const svg = svgler[0];
  const CX = 160, CY = 95, R0 = 42;
  const delik = { e: null };
  const sahne = (s) => {
    el(s, 'rect', { x: 10, y: 15, width: 300, height: 160, rx: 14, class: 'k-epi' });
    delik.e = el(s, 'circle', { cx: CX, cy: CY, r: 22, fill: 'var(--yara)', opacity: 0.8 });
    return { guncelle(c) { delik.e.setAttribute('r', ara(22, 5, c)); } };
  };
  const n = 8, nokta = (i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [CX + R0 * Math.cos(a), CY + R0 * Math.sin(a)]; };
  const yay = (i, tur) => { const [x0, y0] = nokta(i), [x1, y1] = nokta(i + 1); return { v: 0, d: `M ${x0} ${y0} A ${R0} ${R0} 0 0 1 ${x1} ${y1}`, tur }; };
  const motor = dikisMotoru(svgler, {
    sahneler: [sahne],
    gecisler: [[yay(0, 'alt'), yay(1, 'ust')], [yay(2, 'alt'), yay(3, 'ust')], [yay(4, 'alt'), yay(5, 'ust')], [yay(6, 'alt'), yay(7, 'ust')], []],
    dugumler: [{ v: 0, x: CX, y: CY - R0, adim: 5 }],
    kapanma: 5,
  });
  const ipler = () => [...svg.querySelectorAll('path.ip'), ...svg.querySelectorAll('circle.dugum')];
  return (p) => {
    motor(p);
    const c = yumusak(Math.max(0, Math.min(1, p - 4)));
    const olcek = ara(1, 0.45, c);
    ipler().forEach((e) => e.setAttribute('transform', `translate(${CX} ${CY}) scale(${olcek}) translate(${-CX} ${-CY})`));
  };
}
