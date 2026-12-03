// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages adresi derleme sırasında verilir (.github/workflows/yayin.yml):
//   SITE_URL  = https://<kullanıcı>.github.io
//   SITE_BASE = /<depo-adı>
// Yerelde ikisi de boştur; site kökten ("/") açılır. Depo adı belli olunca burada sabitlenebilir.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:8781',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  output: 'static',
  // CSS hedefi: eski iOS Safari için -webkit-backdrop-filter gibi önekler derlemede silinmesin.
  vite: { build: { cssTarget: ['chrome107', 'edge107', 'firefox104', 'safari15'] } },
});
