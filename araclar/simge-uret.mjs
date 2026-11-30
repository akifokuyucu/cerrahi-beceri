// Simge üretici: tasarim/ikon/<seçenek>.svg → public/simge/ (svg + PNG'ler).
// Kullanım: npm run simge -- a-portegu   (seçenekler: a-portegu, b-dikis, c-monogram)
// Kaynak SVG tam kare zeminlidir ve içerik merkezdeki güvenli daireye sığar:
//   - maskable PNG kaynağın aynısıdır (Android kendi biçimiyle kırpar)
//   - "any" PNG ve SVG köşeleri yuvarlatılmış hâlidir
//   - apple-touch-icon saydamsız, tam karedir (iOS kendisi yuvarlatır)
// PNG çevirisi için Astro ile gelen sharp kullanılır; ayrı paket gerekmez.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const secim = process.argv[2] || 'a-portegu';
const kok = fileURLToPath(new URL('../', import.meta.url));
const kaynak = readFileSync(`${kok}tasarim/ikon/${secim}.svg`, 'utf8');
const ic = kaynak.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const yuvarlak = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><clipPath id="k"><rect width="512" height="512" rx="112"/></clipPath></defs><g clip-path="url(#k)">${ic}</g></svg>`;

const hedef = `${kok}public/simge/`;
mkdirSync(hedef, { recursive: true });
writeFileSync(hedef + 'simge.svg', yuvarlak);
const png = (svg, boyut, ad) => sharp(Buffer.from(svg), { density: 300 }).resize(boyut, boyut).png().toFile(hedef + ad);
await Promise.all([
  png(yuvarlak, 48, 'simge-48.png'),
  png(yuvarlak, 192, 'simge-192.png'),
  png(yuvarlak, 512, 'simge-512.png'),
  png(kaynak, 512, 'simge-maskable-512.png'),
  png(kaynak, 180, 'apple-touch-icon.png'),
]);
writeFileSync(hedef + 'SECILI.txt', secim + '\n');
console.log(`Simge yazıldı: ${secim}`);
