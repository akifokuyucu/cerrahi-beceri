// Manifest derlemede üretilir: tema ve açılış zemini rengi src/data/ayarlar.ts içindeki GORUNUM'a uyar.
import type { APIRoute } from 'astro';
import { GORUNUM, GORUNUM_RENKLERI } from '../data/ayarlar';

const temel = {
  "name": "Cerrahi Beceri",
  "short_name": "Cerrahi Beceri",
  "description": "Dikiş ve temel cerrahi beceriler: aletler, dikiş materyali, dikiş teknikleri, yara bakımı. Şematik animasyonlar, internetsiz kullanım.",
  "id": "./",
  "lang": "tr",
  "dir": "ltr",
  "categories": [
    "education",
    "medical"
  ],
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "background_color": "#f4f7f6",
  "theme_color": "#0f5c57",
  "icons": [
    {
      "src": "simge/simge-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "simge/simge-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "simge/simge-maskable-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    }
  ],
  "screenshots": [
    {
      "src": "ekran/ana-sayfa.png",
      "sizes": "780x1688",
      "type": "image/png",
      "form_factor": "narrow",
      "label": "Ana sayfa: bölümler ve arama"
    },
    {
      "src": "ekran/animasyon.png",
      "sizes": "780x1688",
      "type": "image/png",
      "form_factor": "narrow",
      "label": "Adım adım animasyon: iğnenin parçaları"
    }
  ],
  "shortcuts": [
    {
      "name": "Aletler",
      "url": "./aletler/",
      "icons": [
        {
          "src": "simge/simge-192.png",
          "sizes": "192x192"
        }
      ]
    },
    {
      "name": "Dikiş teknikleri",
      "url": "./dikis/",
      "icons": [
        {
          "src": "simge/simge-192.png",
          "sizes": "192x192"
        }
      ]
    },
    {
      "name": "Yara bakımı ve pansuman",
      "url": "./bakim/",
      "icons": [
        {
          "src": "simge/simge-192.png",
          "sizes": "192x192"
        }
      ]
    }
  ]
};

export const GET: APIRoute = () => {
  const renk = GORUNUM_RENKLERI[GORUNUM];
  const manifest = { ...temel, theme_color: renk.acik, background_color: renk.zemin };
  return new Response(JSON.stringify(manifest, null, 2) + '\n', { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
};
