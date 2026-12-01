// ikon: src/components/Ikon.astro içindeki ad
export interface Bolum { id: string; ad: string; ikon: string; ozet: string; hazir?: boolean }

/** Alt gezinme çubuğundaki kısayollar (kısa ad, ikon) */
export const ALT_GEZINME = [
  { yol: '', ad: 'Ana sayfa', ikon: 'ev' },
  { yol: 'aletler/', ad: 'Aletler', ikon: 'makas' },
  { yol: 'dikis/', ad: 'Dikiş', ikon: 'igne' },
  { yol: 'materyal/', ad: 'Materyal', ikon: 'makara' },
  { yol: 'bakim/', ad: 'Bakım', ikon: 'bandaj' },
];

export const BOLUMLER: Bolum[] = [
  { id: 'aletler', ad: 'Aletler', ikon: 'makas', ozet: 'Türkçe, İngilizce, kökeni', hazir: true },
  { id: 'dugum', ad: 'Düğüm', ikon: 'dugum', ozet: 'Kare, cerrah düğümü', hazir: true },
  { id: 'materyal', ad: 'Dikiş materyali', ikon: 'makara', ozet: 'İplik, numara, iğne', hazir: true },
  { id: 'dikis', ad: 'Dikiş teknikleri', ikon: 'igne', ozet: 'Üstten ve kesit animasyon', hazir: true },
  { id: 'yaklasim', ad: 'Yaraya yaklaşım', ikon: 'yaklasim', ozet: 'Değerlendirme → kapama', hazir: true },
  { id: 'bakim', ad: 'Yara bakımı ve pansuman', ikon: 'bandaj', ozet: 'Pansuman, tamponlama, dikiş alma', hazir: true },
  { id: 'akg', ad: 'Arter kan gazı', ikon: 'damla', ozet: 'Alma ve yorum', hazir: true },
  { id: 'videolar', ad: 'Videolar', ikon: 'oynat', ozet: 'Doğrulanmış bağlantılar' },
  { id: 'ilerleme', ad: 'İlerleme', ikon: 'onay', ozet: 'Öğrenilenleri işaretle' },
];
