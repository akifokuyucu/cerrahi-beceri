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
  // --- Cerrahi iğne (kaynak: içerik taslağı 1, §1) ---
  'igne-anatomisi': {
    baslik: 'İğnenin parçaları',
    gorunumler: [{ etiket: 'İğne (3/8 daire): bir parçaya dokun', viewBox: '0 0 320 200' }],
    adimlar: [
      'İğnenin parçaları: oynat ya da çizimde bir parçaya dokun.',
      '1. Uç (Point): Dokuya ilk giren keskin kısım; uçtan gövdenin en geniş yerine kadar.',
      '2. Gövde (Body): Uç ile arka uç arası; portegü burayı tutar.',
      '3. Arka uç, kaynak yeri (Swage): İpliğin iğneye kaynaklandığı yer; en zayıf noktadır, buradan tutulmaz.',
      '4. Uzunluk (Length): Uçtan arka uca, eğri boyunca ölçülen mesafe (mm).',
      '5. Kiriş (Chord): Uçla arka uç arasındaki düz çizgi mesafesi; iğnenin dokuda ne kadar "ısırık" alacağını belirler.',
      '6. Yarıçap (Radius): İğnenin parçası olduğu dairenin yarıçapı.',
      '7. Tel çapı (Wire diameter): İğnenin kalınlığı.',
    ],
    taslak: false,
  },
  'igne-kesitleri': {
    baslik: 'Uç ve kesit tipi',
    gorunumler: [{ etiket: 'Üstten doku: iğne deliği ve dikiş çekilince yırtılma yönü' }],
    adimlar: [
      'İğne deliğinin biçimi, dikiş yaraya doğru çekilince dokunun nasıl davrandığını belirler.',
      '1. Kesici (Conventional cutting): üçgen; bir kesici kenar iç eğride. Cilt. Kesici kenar yaraya doğru baktığı için dikiş çekilince doku yaraya doğru yırtılabilir.',
      '2. Ters kesici (Reverse cutting): üçgen; kesici kenar dış eğride. Cilt, fasya, tendon. Yırtılma yönü yaradan uzağa; bu yüzden ciltte en sık kullanılan tiptir.',
      '3. Yuvarlak gövdeli (Taper point / round-bodied): yuvarlak, sivri uç. Bağırsak, damar, periton, yağ. Dokuyu keserek değil ayırarak geçer, delik küçük kalır.',
      '4. Tapercut: uç kesici, gövde yuvarlak; sert, lifli doku. Künt uçlu: yuvarlak, küt uç; karaciğer, böbrek, fasya kapama. Spatula: yassı; göz.',
    ],
    taslak: false,
  },
  egrilik: {
    baslik: 'Eğrilik ve boşluk',
    gorunumler: [{ etiket: 'Yan görünüm: aynı uzunlukta iki iğnenin dönüş alanı' }],
    adimlar: [
      'İğne eğriliğini izleyerek bilekle döndürülür; itilerek değil.',
      '1. 3/8 daire: Cilt dikişinin standart iğnesi; yüzeyel, geniş alan; bileği çevirerek geçirilir.',
      '2. 1/2 daire: Derin ve dar boşluk: bağırsak, fasya, pelvis, damar.',
      '3. Kural: boşluk ne kadar derin ve darsa eğrilik o kadar artar.',
    ],
    taslak: false,
  },
  'igne-tutma': {
    baslik: 'İğne nasıl tutulur',
    gorunumler: [{ etiket: 'Portegü ve iğne' }],
    adimlar: [
      'Yeşil: doğru tutma yeri. Kırmızı: tutulmayan yerler.',
      '1. Portegü iğneyi gövdenin arka üçte biri ile ortası arasından tutar.',
      '2. Arka uçtan tutulmaz: iğne eğilir ya da iplik kopar.',
      '3. Uca yakın tutulmaz: uç körleşir, iğne dönmez.',
      '4. Portegünün ucuyla, iğneye dik açıyla tutulur.',
      '5. İğne eğriliğini izleyerek bilekle döndürülür; itilerek değil. Zorlanırsa iğne eğilir, delik büyür.',
      '6. Güvenlik: iğne çıplak elle tutulmaz, penset ya da portegüyle alınır; kullanılan iğne açıkta bırakılmaz; ameliyat sonunda sayılır.',
    ],
    taslak: false,
  },
  'usp-olcegi': {
    baslik: 'USP kalınlık ölçeği',
    gorunumler: [{ etiket: 'İpliklerin göreli kalınlığı (büyütülmüş)', viewBox: '0 0 320 300' }],
    adimlar: [
      'USP (Amerikan Farmakopesi): sıfırdan sonra kalınlaşır (0, 1, 2…), sıfırların sayısı arttıkça incelir (2-0, 3-0… 11-0). Metrik 2 = yaklaşık 0,2 mm.',
      '1. USP 2 · metrik 5 · 0,50–0,59 mm · Kalın fasya, retansiyon',
      '2. USP 1 · metrik 4 · 0,40–0,49 mm · Karın fasyası',
      '3. USP 0 · metrik 3,5 · 0,35–0,39 mm · Fasya, büyük damar bağlama',
      '4. USP 2-0 · metrik 3 · 0,25–0,34 mm · Ciltaltı, bağlama, dren tespiti',
      '5. USP 3-0 · metrik 2 · 0,20–0,24 mm · Gövde cildi, bağırsak',
      '6. USP 4-0 · metrik 1,5 · 0,15–0,19 mm · Kol, el cildi; intradermal',
      '7. USP 5-0 · metrik 1 · 0,10–0,14 mm · Yüz',
      '8. USP 6-0 · metrik 0,7 · 0,07–0,09 mm · Yüz, ince damar',
      '9. USP 7-0 ve altı · metrik 0,5 ve altı · < 0,07 mm · Damar, mikrocerrahi',
    ],
    taslak: false,
  },
};

