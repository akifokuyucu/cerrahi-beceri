# Cerrahi Beceri

Dikiş ve temel cerrahi becerileri anlatan, telefona uygulama gibi eklenebilen ve internetsiz de açılan eğitim sitesi.
Tıp öğrencisi, intörn ve yeni asistan için genel bir başvuru kaynağıdır.

**Site:** <https://akifokuyucu.github.io/cerrahi-beceri/>

> Eğitim amaçlıdır; kurumunuzun protokolü ve sorumlu hekimin kararı esastır.

## İçerik

- **Aletler:** Türkçe ve İngilizce adı, kullanımı ve adın kökeniyle 36 alet; kart modu; steril alan
- **Dikiş materyali:** iğne (parçalar, eğrilik, uç ve kesit, tutma), iplik kalınlığı (USP ve metrik), iplik maddeleri
- **Dikiş teknikleri:** 12 teknik; adım adım, üstten ve kesit görünümlü şematik animasyonlar
- **Yaraya yaklaşım**, **yara bakımı ve pansuman**, **arter kan gazı**, **düğüm**

Animasyonlar şematiktir: "ne oluyor"u gösterir, gerçek el hareketinin yerini tutmaz.
İçerik sayfalarında "taslak" etiketi bulunur; etiket, metin bir hekim tarafından gözden geçirilene kadar durur.

## Kaynaklar

Metinler, her sayfanın altındaki "Kaynaklar" bölümünde listelenen yayınlara dayanır. Kaynaklarda aralık ya da
görüş ayrılığı olan yerler metinde belirtilir; kesin değer için üretici prospektüsüne ve kurum protokolüne bakılır.

## Yerelde çalıştırma

Node.js 22.12 ya da üstü gerekir.

```
npm install
npm run dev        # geliştirme sunucusu
npm run build      # statik site, dist/ klasörüne
npm run preview    # derlenen siteyi önizle
```

Simgeler `tasarim/ikon/` içindeki SVG'lerden üretilir: `npm run simge -- a-portegu`.

Yayın, `main` dalına gönderilince GitHub Actions ile otomatik yapılır (`.github/workflows/yayin.yml`).
Site alt klasörde yayınlandığı için bağlantılar `src/lib/yol.ts` üzerinden yazılır.

## Lisans

- Kod: [MIT](LICENSE)
- Metin ve çizimler: [CC BY-NC-SA 4.0](LICENSE-ICERIK.md)

Yazar: `akifokuyucu`
