// İkon seçeneklerinin 512 px PNG önizlemelerini üretir: tasarim/ikon/onizleme/<seçenek>.png
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const klasor = fileURLToPath(new URL('../tasarim/ikon/', import.meta.url));
mkdirSync(klasor + 'onizleme', { recursive: true });
for (const ad of ['a-portegu', 'b-dikis', 'c-monogram']) {
  const svg = readFileSync(klasor + ad + '.svg');
  await sharp(svg, { density: 300 }).resize(512, 512).png().toFile(klasor + 'onizleme/' + ad + '.png');
}
console.log('Önizlemeler yazıldı.');
