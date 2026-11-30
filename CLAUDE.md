# Cerrahi Beceri

Dikiş ve temel cerrahi beceriler için telefondan açılan, ana ekrana eklenebilen, çevrimdışı çalışan tek sayfalık statik site (PWA). Framework yok: düz HTML, CSS, JS. Veri elle yazılan JSON dosyalarında (`veri/`). Sunucu, giriş, veritabanı yok; ilerleme telefonun kendi hafızasında (localStorage) durur.

## Dosyalar
- `index.html` sayfa, `stil.css` görünüm, `uygulama.js` davranış (bölümler, kartlar, animasyon).
- `veri/aletler.json` alet kayıtları.
- `manifest.webmanifest`, `sw.js`, `simge/` PWA dosyaları. `sw.js` içindeki `SURUM` her yayında artırılır; yeni dosya eklenirse `ON_YUKLE` listesine yazılır.
- `araclar/simge_uret.py` simge PNG'lerini üretir.
- Yerel önizleme: `.claude/launch.json` (`python -m http.server 8781`).

## Kurallar
- **Depo herkese açık olacak.** Takipli dosyalara yerel yol, kişisel bilgi (gerçek ad, e-posta), hasta görüntüsü ya da hasta verisi yazılmaz. Commit kimliği: `akifokuyucu` / `38166286+akifokuyucu@users.noreply.github.com`.
- **Tıbbi içerik depo sahibinindir.** Metin, kaynak öğrenme planındaki tablodan olduğu gibi taşınır; kendiliğinden düzeltilmez, "iyileştirilmez", eklenmez. Kaynakta olmayan bilgi (ör. takma ad) uydurulmaz, boş bırakılır. Öneri varsa sorulur.
- **Video bağlantısı** yalnızca açılıp doğrulanmışsa yazılır; tahmini adres konmaz.
- **GitHub deposu açma, remote ekleme, push = yayın.** Yalnızca depo sahibi açıkça "yayınla" dediğinde.
- Görünüm değişikliği önce yerelde (mobil önizleme) gösterilir.

## Fazlar
A kaba hat (ana sayfa, 10 alet Kartlar modu, basit tek tek dikiş animasyonu, PWA) → B metin içeriği → C alet platformu (40 alet, 6 mod) → D animasyonlar → E videolar → F cila. Çıkış ölçütleri plan dosyasında.
