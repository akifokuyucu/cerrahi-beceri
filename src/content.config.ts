import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Konu metinleri: src/content/konular/<bölüm>/<sayfa>.md → /<bölüm>/<sayfa>/
// "giris.md" bölümün ana sayfasındaki giriş metnidir, ayrı sayfa olmaz.
// Metinde tek başına bir satır "::animasyon <kimlik>::" o yere animasyon koyar.
const konular = defineCollection({
  loader: glob({ base: './src/content/konular', pattern: '**/*.md' }),
  schema: z.object({
    baslik: z.string(),
    ozet: z.string().optional(),
    sira: z.number().default(100),
    kaynaklar: z.array(z.string()).default([]), // src/data/kaynaklar.ts kimlikleri
    taslak: z.boolean().default(true),          // metin hekim onayı bekliyor mu
  }),
});

// Dikiş teknikleri tablosu. Her teknik kendi sayfasında: /dikis/<id>/
const dikisler = defineCollection({
  loader: file('src/data/dikisler.json'),
  schema: z.object({
    tr: z.string(),
    en: z.string(),
    ne: z.string(),
    dikkat: z.string(),
    taslak: z.boolean().default(true), // hekim onayı bekliyor mu (false = onaylı)
    animasyon: z.string().optional(), // src/data/animasyonlar.ts kimliği
    // Sayfa başlıkları (içerik eklendikçe doldurulur; boşsa "hazırlanıyor" yazar)
    iplikIgne: z.string().optional(),
    hatalar: z.array(z.string()).default([]),
    fark: z.string().optional(),
  }),
});

export const collections = { konular, dikisler };
