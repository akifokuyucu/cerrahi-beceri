// Sitenin genel ayarları.

/** İçerik sayfalarının başındaki "taslak, hekim onayı bekliyor" etiketi. Metinler onaylanınca false yapılır. */
export const TASLAK_ETIKETI = true;

/** Her sayfanın altındaki uyarı. */
export const UYARI = 'Eğitim amaçlıdır; kurumunuzun protokolü ve sorumlu hekimin kararı esastır.';

// ---------------- Görünüm ----------------
/**
 * Sitenin görünümü. Tek değiştirilecek yer burasıdır.
 *  'duz'   : mevcut düz görünüm
 *  'cam-a' : hafif cam (yumuşak degrade, yarı saydam kartlar)
 *  'cam-b' : belirgin cam (renkli zemin lekeleri, buzlu üst ve alt çubuk)
 *  'cam-c' : koyu cam (koyu zemin, parlak ince kenarlar; açık temada karşılığı var)
 *  'cam-yuzen' : yüzen cam (kapsül üst ve alt çubuk, gruplu sıkışık listeler)
 * Yerelde önizlerken derlemeden denemek için adrese ?gorunum=cam-a eklenebilir (yalnız localhost).
 */
export type Gorunum = 'duz' | 'cam-a' | 'cam-b' | 'cam-c' | 'cam-yuzen';
export const GORUNUM: Gorunum = 'cam-yuzen';

/** Her görünümün telefon durum çubuğu (theme-color) ve açılış zemini renkleri. src/styles/cam.css ile uyumlu tutulur. */
export const GORUNUM_RENKLERI: Record<Gorunum, { acik: string; koyu: string; zemin: string }> = {
  'duz': { acik: '#0f5c57', koyu: '#0d1716', zemin: '#f4f7f6' },
  'cam-a': { acik: '#12655f', koyu: '#122825', zemin: '#eaf3f4' },
  'cam-b': { acik: '#14665f', koyu: '#0b3a35', zemin: '#eef3f6' },
  'cam-c': { acik: '#f4f8f9', koyu: '#0a1214', zemin: '#0a1012' },
  'cam-yuzen': { acik: '#bfe9e2', koyu: '#0c2422', zemin: '#cfe0f2' },
};
