// Camsı görünümlerin metin kontrastını ölçer (WCAG 2.x). Kullanım: node araclar/kontrast.mjs
// Renkleri src/styles/cam.css içinden okur. Yarı saydam yüzeyler, zemindeki her renk durağının üstüne bindirilir ve
// EN KÖTÜ (en düşük) oran raporlanır. Lekeler tam opak sayıldığı için sonuç ihtiyatlıdır.
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/cam.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const koyuBas = css.indexOf('@media (prefers-color-scheme: dark)');
const koyuSon = css.indexOf('html[data-gorunum^="cam"] body {', koyuBas);
// cam-yuzen açık değişkenleri karanlık bloğundan önce tanımlıdır (ilk bölümde)
const bolumler = { acik: css.slice(0, koyuBas), koyu: css.slice(koyuBas, koyuSon) };

function degiskenler(metin, ad) {
  const m = metin.match(new RegExp(`html\\[data-gorunum="${ad}"\\]\\s*\\{([^}]*)\\}`));
  const d = {};
  for (const [, k, v] of m[1].matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) d[k] = v.trim();
  return d;
}
function renk(s) {
  s = s.trim();
  if (s.startsWith('#')) return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)).concat(1);
  const p = s.match(/rgba?\(([^)]*)\)/)[1].split(',').map(Number);
  return [p[0], p[1], p[2], p[3] ?? 1];
}
const bindir = (ust, alt) => [0, 1, 2].map((i) => ust[i] * ust[3] + alt[i] * (1 - ust[3])).concat(1);
const isik = (c) => {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
};
const oran = (a, b) => { const [x, y] = [isik(a), isik(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const enKotu = (yazi, zeminler) => Math.min(...zeminler.map((z) => oran(renk(yazi), z)));

const SIYAH = [0, 0, 0, 1], BEYAZ = [255, 255, 255, 1];
let hata = 0;
for (const ad of ['cam-a', 'cam-b', 'cam-c', 'cam-yuzen']) {
  for (const tema of ['acik', 'koyu']) {
    const d = tema === 'koyu' ? { ...degiskenler(bolumler.acik, ad), ...degiskenler(bolumler.koyu, ad) } : degiskenler(bolumler.acik, ad);
    const vurguYazi = d['vurgu-yazi'] ?? (tema === 'koyu' ? '#062320' : '#ffffff');
    // zemin durakları: taban + lekelerdeki opak renkler
    const duraklar = [renk(d.taban), ...[...d.lekeler.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => renk(m[0]))];
    const uzerinde = (y) => duraklar.map((z) => bindir(renk(d[y]), z));
    const okuma = uzerinde('okuma');
    // çubukların altından her renk geçebilir (kaydırılan içerik): uç değerler de denenir
    const cubukAlti = (y) => [...duraklar, BEYAZ, SIYAH].map((z) => bindir(renk(d[y]), z));
    const satirlar = [
      ['zemin üstü yazı (başlık, not)', Math.min(enKotu(d.yazi, duraklar), enKotu(d.soluk, duraklar))],
      ['kart: ana yazı', enKotu(d.yazi, uzerinde('kart'))],
      ['kart: soluk yazı', enKotu(d.soluk, uzerinde('kart'))],
      ['okuma yüzeyi: metin', enKotu(d.yazi, okuma)],
      ['okuma yüzeyi: soluk', enKotu(d.soluk, okuma)],
      ['okuma yüzeyi: vurgu (başlık, bağlantı)', enKotu(d.vurgu, okuma)],
      ['tablo hücresi', enKotu(d.yazi, okuma.map((z) => bindir(renk(d.hucre), z)))],
      ['tablo başlığı / ilk sütun', enKotu(d.yazi, [renk(d.yuzey2)])],
      ['animasyon adım yazısı', Math.min(enKotu(d.yazi, [renk(d.sade)]), enKotu(d.soluk, [renk(d.sade)]))],
      ['üst çubuk yazısı', enKotu(d['cubuk-yazi'], cubukAlti('cubuk'))],
      ['alt gezinme: yazı', enKotu(d.soluk, cubukAlti('gezinme'))],
      // cam-yuzen'de etkin sekme dolu vurgu rengindedir
      ['alt gezinme: etkin', ad === 'cam-yuzen' ? oran(renk(vurguYazi), renk(d.vurgu)) : enKotu(d.vurgu, cubukAlti('gezinme'))],
      ['ana düğme', oran(renk(vurguYazi), renk(d.vurgu))],
    ];
    console.log(`\n== ${ad} (${tema === 'acik' ? 'açık' : 'karanlık'})`);
    for (const [ne, r] of satirlar) {
      if (r < 4.5) hata++;
      console.log(`  ${r >= 4.5 ? 'GEÇTİ' : 'KALDI'}  ${r.toFixed(2).padStart(5)}:1  ${ne}`);
    }
  }
}
console.log(hata ? `\n${hata} ölçüm 4.5:1 altında.` : '\nBütün ölçümler 4.5:1 ve üstünde (WCAG AA).');
process.exit(hata ? 1 : 0);
