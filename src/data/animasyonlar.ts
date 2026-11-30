// Animasyonların görünümleri ve adım yazıları.
// taslak: true → adım yazıları kaynakta yok, animasyonu anlatmak için yazıldı; hekim onayı bekliyor.
// Kaynak metinden aynen alınan yazılarda taslak: false.
export interface AnimasyonTanimi {
  baslik: string;
  gorunumler: { etiket: string; viewBox?: string }[];
  adimlar: string[]; // [0] başlangıç yazısı, sonra 1..n adımlar
  taslak: boolean;
}

export const ANIMASYONLAR: Record<string, AnimasyonTanimi> = {
  'basit-tek-tek': {
    baslik: 'Basit tek tek dikiş',
    gorunumler: [{ etiket: 'Üstten: iğne giriş-çıkış' }, { etiket: 'Kesit: cilt katmanlarında ipin yolu' }],
    adimlar: [
      'Başlangıç: yara kenarları açık. Giriş ve çıkış noktaları yara kenarından eşit uzaklıkta.',
      '1. İğne bir kenardan cilde girer, dermisten geçip derine iner.',
      '2. İğne karşı kenarda aynı derinlik ve uzaklıktan, simetrik çıkar.',
      '3. İp çekilir; giriş tarafında kısa bir uç bırakılır.',
      '4. Düğüm atılır; kenarlar yaklaşır ve biraz dışa döner (eversiyon).',
      '5. İp uçları kesilir.',
    ],
    taslak: true,
  },
};
