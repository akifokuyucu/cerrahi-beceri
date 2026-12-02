// @ts-nocheck
// 5. İğne tutma: portegünün iğneyi tuttuğu yer; arka uçtan ve uçtan tutmanın sonucu; dik açı; bilekle döndürme.
import { el, yazi, gor, adimi, yayYolu, nokta, ara, yumusak } from './araclar';

export function kur([svg]) {
  const CX = 170, CY = 165, R = 92, A0 = -157.5, A1 = -22.5;
  const aci = (t) => A0 + (A1 - A0) * t;
  const sahne = el(svg, 'g', {});
  const bolge = (t0, t1, s) => el(sahne, 'path', { d: yayYolu(CX, CY, R, aci(t0), aci(t1)), class: s, 'stroke-width': 12, opacity: 0.35 });
  const zArka = bolge(0, 0.1, 'kirmizi'), zDogru = bolge(0.33, 0.5, 'yesil'), zUc = bolge(0.85, 1, 'kirmizi');
  const igne = el(sahne, 'path', { class: 'igne', 'stroke-width': 4 });
  const ip = el(sahne, 'path', { class: 'ip' });
  const kopuk = el(sahne, 'path', { class: 'kirmizi', 'stroke-width': 3 });
  const portegu = el(sahne, 'g', {});
  el(portegu, 'path', { d: 'M 0 -4 L 120 -10 M 0 4 L 120 10', class: 'metal-cizgi', 'stroke-width': 5 });
  el(portegu, 'rect', { x: -6, y: -6, width: 16, height: 12, rx: 2, class: 'metal' });
  const dikIsaret = el(sahne, 'path', { class: 'yesil', 'stroke-width': 1.8 });
  const tepsi = el(svg, 'g', {});
  el(tepsi, 'rect', { x: 70, y: 120, width: 180, height: 50, rx: 8, fill: 'var(--yuzey2)', stroke: 'var(--cizgi)' });
  el(tepsi, 'path', { d: yayYolu(130, 160, 22, -157.5, -22.5), class: 'igne', 'stroke-width': 2.5 });
  el(tepsi, 'path', { d: yayYolu(190, 160, 22, -157.5, -22.5), class: 'igne', 'stroke-width': 2.5 });
  yazi(tepsi, 160, 112, 'kullanılan iğne açıkta bırakılmaz; ameliyat sonunda sayılır', 'isaret-yazi', 'middle');
  const etiket = yazi(svg, 160, 22, '', 'isaret-yazi', 'middle');
  yazi(sahne, nokta(CX, CY, R + 14, aci(0.02))[0], nokta(CX, CY, R + 14, aci(0.02))[1], 'arka uç', 'k-yazi', 'end');
  yazi(sahne, nokta(CX, CY, R + 12, aci(0.98))[0], nokta(CX, CY, R + 12, aci(0.98))[1], 'uç', 'k-yazi', 'start');

  function yerlestir(t, egik, donus, bukulme) {
    // iğne (bükülme: arka uçta kırılma), iplik, portegü
    const a0 = A0 + donus, a1 = A1 + donus;
    igne.setAttribute('d', yayYolu(CX, CY, R, a0, a1));
    igne.setAttribute('transform', bukulme ? `rotate(${-14 * bukulme} ${nokta(CX, CY, R, a0 + (a1 - a0) * 0.1).join(' ')})` : '');
    const [sx, sy] = nokta(CX, CY, R, a0);
    ip.setAttribute('d', `M ${sx} ${sy} q -16 10 -30 30 t -8 30`);
    const [px, py] = nokta(CX, CY, R, a0 + (a1 - a0) * t);
    const radyal = (Math.atan2(CY - py, CX - px) * 180) / Math.PI; // merkeze doğru = iğneye dik
    portegu.setAttribute('transform', `translate(${px} ${py}) rotate(${radyal + egik})`);
    const r = 12, b = radyal;
    const [ax, ay] = [px + r * Math.cos((b * Math.PI) / 180), py + r * Math.sin((b * Math.PI) / 180)];
    const tg = b + 90;
    dikIsaret.setAttribute('d', `M ${ax} ${ay} l ${8 * Math.cos((tg * Math.PI) / 180)} ${8 * Math.sin((tg * Math.PI) / 180)}`);
  }
  zArka.setAttribute('class', 'kirmizi'); zUc.setAttribute('class', 'kirmizi');

  return function ciz(p) {
    const { k, f } = adimi(p);
    const g = yumusak(f);
    gor(sahne, k !== 6); gor(tepsi, k === 6, g);
    gor(zDogru, k === 1 || k === 4 || k === 0, 1); gor(zArka, k === 2 || k === 0, 1); gor(zUc, k === 3 || k === 0, 1);
    gor(dikIsaret, k === 4 && f > 0.5);
    gor(kopuk, k === 2 && f > 0.6);
    let t = 0.42, egik = 0, donus = 0, buk = 0;
    if (k === 1) t = ara(0.6, 0.42, g);
    if (k === 2) { t = ara(0.42, 0.05, Math.min(1, f * 2)); buk = Math.max(0, f * 2 - 1); }
    if (k === 3) { t = ara(0.42, 0.92, Math.min(1, f * 2)); donus = f > 0.5 ? 4 * Math.sin((f - 0.5) * 40) * (1 - f) : 0; }
    if (k === 4) egik = f < 0.5 ? 40 : ara(40, 0, (f - 0.5) * 2);
    if (k === 5) donus = 55 * g;
    yerlestir(t, egik, donus, buk);
    const [sx, sy] = nokta(CX, CY, R, A0);
    kopuk.setAttribute('d', `M ${sx - 12} ${sy + 4} l 10 10 M ${sx - 2} ${sy + 4} l -10 10`);
    etiket.textContent = ['', 'gövdenin arka üçte biri ile ortası arasından tutar', 'arka uçtan tutulmaz: iğne eğilir ya da iplik kopar', 'uca yakın tutulmaz: uç körleşir, iğne dönmez', 'iğneye dik açıyla tutulur', 'eğriliğini izleyerek bilekle döndürülür; itilerek değil', ''][k] ?? '';
  };
}
