export interface Bolum { id: string; ad: string; ikon: string; ozet: string; hazir?: boolean }

export const BOLUMLER: Bolum[] = [
  { id: 'aletler', ad: 'Aletler', ikon: '✂️', ozet: 'Türkçe, İngilizce, kökeni', hazir: true },
  { id: 'dugum', ad: 'Düğüm', ikon: '🪢', ozet: 'Kare, cerrah düğümü' },
  { id: 'materyal', ad: 'Dikiş materyali', ikon: '🧵', ozet: 'İplik, numara, iğne', hazir: true },
  { id: 'dikis', ad: 'Dikiş teknikleri', ikon: '🪡', ozet: 'Üstten ve kesit animasyon', hazir: true },
  { id: 'yaklasim', ad: 'Yaraya yaklaşım', ikon: '🩹', ozet: 'Değerlendirme → kapama' },
  { id: 'bakim', ad: 'Yara bakımı ve pansuman', ikon: '🧴', ozet: 'Pansuman, tamponlama, dikiş alma', hazir: true },
  { id: 'akg', ad: 'Arter kan gazı', ikon: '🩸', ozet: 'Alma ve yorum' },
  { id: 'videolar', ad: 'Videolar', ikon: '▶️', ozet: 'Doğrulanmış bağlantılar' },
  { id: 'ilerleme', ad: 'İlerleme', ikon: '✅', ozet: 'Öğrenilenleri işaretle' },
];
