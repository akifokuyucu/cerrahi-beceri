# Cerrahi Beceri

Dikiş ve temel cerrahi beceriler için telefondan açılan, ana ekrana eklenebilen, çevrimdışı çalışan çok sayfalı statik site (PWA). Astro 7 ile derlenir, framework entegrasyonu yok: sayfalar `.astro`, etkileşim bileşen içindeki `<script>`. Sunucu, giriş, veritabanı yok; ilerleme telefonun kendi hafızasında (localStorage) durur.

## Yapı
- `src/pages/`: `/` ana sayfa, `/aletler/` liste, `/aletler/kartlar/`, `/aletler/<id>/`, `/dikis/`, `/dikis/<id>/`, diğer bölümler `[bolum]/index.astro` ve `[bolum]/[sayfa].astro` (içerik koleksiyonundan; sayfası yoksa "yakında"). `sw.js.ts` service worker'ı derlemede üretir (sayfa listesi otomatik).
- `src/data/`: `aletler.json`, `dikisler.json` (tablo verisi), `bolumler.ts` (ana sayfa kartları).
- `src/content/konular/`: konu metinleri (Markdown); şema `src/content.config.ts`.
- `src/components/`: `AletKartlari`, `AletCizimi`, `Animasyon` (tek oynatıcı; çizimler `src/lib/animasyon/<kimlik>.ts`, adım yazıları `src/data/animasyonlar.ts`), `IcerikGovdesi` (Markdown içinde `::animasyon <kimlik>::`).
- `public/`: `manifest.webmanifest`, `simge/` (`npm run simge -- <seçenek>` ile `tasarim/ikon/<seçenek>.svg`'den üretilir; seçili olan `public/simge/SECILI.txt`).
- İç bağlantılar hep `yol()` ile (`src/lib/yol.ts`); site alt klasörde yayınlanınca bozulmasın.
- Komutlar: `npm run build` (çıktı `dist/`), önizleme `.claude/launch.json` (`astro preview`, port 8781).
- Yayın: `.github/workflows/yayin.yml` (GitHub Pages, `main` dalı; adres depo adından çıkar).

## Kurallar
- **Depo herkese açık olacak.** Takipli dosyalara yerel yol, kişisel bilgi (gerçek ad, e-posta), hasta görüntüsü ya da hasta verisi yazılmaz. Commit kimliği: `akifokuyucu` / `38166286+akifokuyucu@users.noreply.github.com`.
- **Tıbbi içerik depo sahibinindir.** Metin kaynak öğrenme planından olduğu gibi taşınır; kendiliğinden düzeltilmez, "iyileştirilmez", eklenmez. Kaynakta olmayan bilgi (ör. takma ad) uydurulmaz, boş bırakılır. Öneri varsa sorulur.
- **Video bağlantısı** yalnızca açılıp doğrulanmışsa yazılır; tahmini adres konmaz.
- **GitHub deposu açma, remote ekleme, push = yayın.** Yalnızca depo sahibi açıkça "yayınla" dediğinde.
- Görünüm değişikliği önce yerelde (mobil önizleme) gösterilir. Gereksiz paket eklenmez.

## Fazlar
A kaba hat (ana sayfa, 10 alet Kartlar modu, basit tek tek dikiş animasyonu, PWA) → B metin içeriği → C alet platformu (40 alet, 6 mod) → D animasyonlar → E videolar → F cila. Çıkış ölçütleri plan dosyasında.
