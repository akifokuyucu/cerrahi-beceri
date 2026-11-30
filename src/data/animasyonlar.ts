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
  // --- Yara bakımı (kaynak: içerik taslağı 1, §4) ---
  'pansuman-degistirme': {
    baslik: 'Pansuman değiştirme: adım adım',
    gorunumler: [{ etiket: 'Üstten: dikişli kesi ve dren' }],
    adimlar: [
      "Kapalı pansuman değiştirme: 9 adım.",
      "1. Hazırlık: Neden değiştiriliyor (planlı mı, ıslandı mı, akıntı mı)? Hastaya açıkla, gerekirse ağrı kesici. Malzeme: steril pansuman seti, serum fizyolojik, gazlı bez, yeni örtü, temiz ve steril eldiven, atık torbası.",
      "2. El hijyeni, temiz eldiven.",
      "3. Eski pansumanı çıkar: flasteri cilde paralel, kıl yönünde, cildi bastırarak soy. Yapışmışsa serumla ıslat, çekme. İç yüzüne bak (akıntının rengi, miktarı, kokusu). Eldivenle birlikte at.",
      "4. Yarayı değerlendir: Kenarlar bir arada mı, ayrılma var mı? Kızarıklık (ne kadar genişlikte), ısı artışı, şişlik, sertlik, ağrı artışı; Akıntı: seröz (berrak, sarımsı), serosanginöz (açık pembe), sanginöz (kan), pürülan (bulanık, koyu, kokulu); Dikiş ya da stapler yerinde mi, cilde gömülmüş mü?",
      "5. El hijyeni, steril alan aç, steril eldiven (ya da steril penset: ANTT).",
      "6. Temizle: temizden kirliye. Kesi hattının üstünden tek yönde, yukarıdan aşağıya; her silişte yeni gazlı bez. Sonra hattın iki yanı, içten dışa. Dren çevresi içten dışa daireler çizerek.",
      "7. Kurula, aynı sırayla.",
      "8. Yeni pansuman: kesiyi her yandan birkaç santimetre aşacak boyda; gergin değil, cilde düz.",
      "9. Kayıt: tarih ve saat, yaranın görünümü, akıntı, yapılan işlem, bir sonraki değişim.",
    ],
    taslak: false,
  },
  'temizleme-yonu': {
    baslik: 'Temizleme yönü',
    gorunumler: [{ etiket: 'Üstten: kesi hattı ve dren' }],
    adimlar: [
      "Temizle: temizden kirliye.",
      "1. Kesi hattının üstünden tek yönde, yukarıdan aşağıya; her silişte yeni gazlı bez.",
      "2. Sonra hattın iki yanı, içten dışa.",
      "3. Dren çevresi içten dışa daireler çizerek.",
    ],
    taslak: false,
  },
  tamponlama: {
    baslik: 'Açık yara tamponlama',
    gorunumler: [{ etiket: 'Kesit: yara boşluğu' }],
    adimlar: [
      "Açık yaranın tamponlanması (ıslak-nemli gazlı bez).",
      "1. Eski tamponu steril pensetle çıkar; yapışmışsa serumla ıslat. Çıkan parça sayısını say.",
      "2. Boşluğu serum fizyolojikle yıka.",
      "3. Boşluğu değerlendir: derinlik, cep ya da tünel, taban dokusunun rengi (kırmızı granülasyon, sarı fibrin, siyah nekroz), koku.",
      "4. Gazlı bezi serumla ıslat ve sık: nemli olmalı, damlamamalı. Fazla ıslak bez çevre cildi maserasyona uğratır.",
      "5. Pensetle tabandan başlayarak boşluğa yerleştir; tüm yüzeylere değsin, ne sıkı ne gevşek. Fazla sıkı tampon kanlanmayı bozar, gevşek tampon üstün erken kapanmasına yol açar.",
      "6. Tünel ya da cep varsa tek parça kullan, ucu dışarıda kalsın (parça unutulmasın).",
      "7. Üstüne emici kuru örtü.",
      "8. Kayıt: konulan parça sayısı. Derinliği 1 cm'den fazla olan boşlukta çıkan ve giren parça sayısı mutlaka yazılır.",
      "9. Sıklık: genellikle günde bir ya da iki kez, ya da hekim istemine göre.",
      "10. Fazla sıkı tampon kanlanmayı bozar.",
      "11. Gevşek tampon üstün erken kapanmasına yol açar.",
      "12. Tüm yüzeylere değsin, ne sıkı ne gevşek.",
    ],
    taslak: false,
  },
  'kapali-acik': {
    baslik: 'Kapalı ↔ açık pansuman',
    gorunumler: [{ etiket: 'Üç tip yan yana (kesit)' }],
    adimlar: [
      "Bu terimler kliniklere göre farklı kullanılır.",
      "1. Kapalı pansuman. Ne: Kapatılmış yaranın üstü steril örtüyle kapatılır. Nerede: Cerrahi kesilerin çoğu, ilk 48 saat. Amaç: Yarayı dış kirden, sürtünmeden korumak; akıntıyı emmek. Dikkat: Islanır ya da gevşerse değiştirilir; flaster cildi zedelemesin.",
      "2. Açık pansuman. Ne: Kapatılmış yara örtüsüz bırakılır. Nerede: Yüz, saçlı deri; ilk 24–48 saatten sonra kuru ve akıntısız yara. Amaç: Yarayı izlemek kolay; yüzde pansumana gerek yok. Dikkat: Sürtünme ve kirlenme; hasta yarayı kurcalamasın.",
      "3. Açık yaranın pansumanı. Ne: Kapatılmamış (sekonder iyileşen) yara tamponlanır ve örtülür. Nerede: Apse boşluğu, açılmış yara, pilonidal sinüs (açık bırakılan), kirli yara. Amaç: Boşluğu tabandan doldurmak, akıntıyı almak, kenarların erken kapanmasını önlemek. Dikkat: Gazlı bez sayısı; tampon ne çok sıkı ne gevşek.",
    ],
    taslak: false,
  },
};
