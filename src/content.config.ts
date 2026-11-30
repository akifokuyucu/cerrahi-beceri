import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Konu metinleri: kaynak öğrenme planından olduğu gibi taşınan Markdown.
const konular = defineCollection({
  loader: glob({ base: './src/content/konular', pattern: '**/*.md' }),
  schema: z.object({
    baslik: z.string(),
    kaynak: z.string(), // kaynak dosyadaki bölüm başlığı
  }),
});

// Dikiş teknikleri tablosu (kaynak: Faz 3). Her teknik kendi sayfasında: /dikis/<id>/
const dikisler = defineCollection({
  loader: file('src/data/dikisler.json'),
  schema: z.object({
    tr: z.string(),
    en: z.string(),
    ne: z.string(),
    dikkat: z.string(),
    animasyon: z.boolean().default(false),
  }),
});

export const collections = { konular, dikisler };
