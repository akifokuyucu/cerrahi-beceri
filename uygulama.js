"use strict";
// Cerrahi Beceri: tek sayfalık uygulama. Adres çubuğundaki #bölüm ile sayfa seçilir.

const BOLUMLER = [
  { id: "aletler", ad: "Aletler", ikon: "✂️", ozet: "Türkçe, İngilizce, kökeni", hazir: true },
  { id: "dugum", ad: "Düğüm", ikon: "🪢", ozet: "Kare, cerrah düğümü" },
  { id: "materyal", ad: "Dikiş materyali", ikon: "🧵", ozet: "İplik, numara, iğne" },
  { id: "dikis", ad: "Dikiş teknikleri", ikon: "🪡", ozet: "Üstten ve kesit animasyon", hazir: true },
  { id: "yaklasim", ad: "Yaraya yaklaşım", ikon: "🩹", ozet: "Değerlendirme → kapama" },
  { id: "bakim", ad: "Yara bakımı ve pansuman", ikon: "🧴", ozet: "İyileşme, TIME, dikiş alma" },
  { id: "akg", ad: "Arter kan gazı", ikon: "🩸", ozet: "Alma ve yorum" },
  { id: "videolar", ad: "Videolar", ikon: "▶️", ozet: "Doğrulanmış bağlantılar" },
  { id: "ilerleme", ad: "İlerleme", ikon: "✅", ozet: "Çıkış ölçütleri" },
];

const $ = (s, k = document) => k.querySelector(s);
const icerik = $("#icerik");
const baslik = $("#baslik");
const geri = $("#geri");
geri.addEventListener("click", () => { location.hash = ""; });

let durdurAnimasyon = null; // sayfa değişince animasyon döngüsünü kapatır

function goster() {
  if (durdurAnimasyon) { durdurAnimasyon(); durdurAnimasyon = null; }
  const id = location.hash.replace(/^#\/?/, "");
  const bolum = BOLUMLER.find(b => b.id === id);
  geri.hidden = !bolum;
  baslik.textContent = bolum ? bolum.ad : "Cerrahi Beceri";
  document.title = bolum ? bolum.ad + " · Cerrahi Beceri" : "Cerrahi Beceri";
  if (!bolum) anaSayfa();
  else if (id === "aletler") aletlerSayfasi();
  else if (id === "dikis") dikisSayfasi();
  else yakindaSayfasi(bolum);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", goster);

function kacis(m) {
  return String(m).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ---------- Ana sayfa ----------
function anaSayfa() {
  icerik.innerHTML = `
    <p class="giris">Dikiş ve temel cerrahi beceriler. Bir bölüm seç.</p>
    <nav class="bolumler">
      ${BOLUMLER.map(b => `
        <a class="bolum ${b.hazir ? "hazir" : "yakinda"}" href="#${b.id}">
          <span class="ikon" aria-hidden="true">${b.ikon}</span>
          <b>${b.ad}</b>
          <small>${b.ozet}</small>
          <span class="etiket">${b.hazir ? "Aç" : "Yakında"}</span>
        </a>`).join("")}
    </nav>`;
}

function yakindaSayfasi(b) {
  icerik.innerHTML = `
    <div class="yakinda-sayfa">
      <div class="ikon" aria-hidden="true">${b.ikon}</div>
      <h2>${b.ad}</h2>
      <p>Bu bölüm yakında eklenecek.</p>
      <p><a class="dugme ana" href="#">Ana sayfa</a></p>
    </div>`;
}

// ---------- Aletler: Kartlar modu ----------
let aletVerisi = null;
async function aletleriYukle() {
  if (!aletVerisi) {
    const y = await fetch("veri/aletler.json");
    if (!y.ok) throw new Error("aletler.json yüklenemedi");
    aletVerisi = await y.json();
  }
  return aletVerisi;
}

// Basit şematik çizimler. Gerçekçi görsel Faz C'nin işi.
const CIZIM = {
  bisturi: `<rect x="20" y="52" width="150" height="16" rx="5" class="metal"/>
    <path d="M170 54 L220 50 Q262 50 282 62 Q250 70 170 66 Z" class="metal"/>`,
  makas: `<circle cx="38" cy="40" r="16" class="halka"/><circle cx="38" cy="82" r="16" class="halka"/>
    <path d="M52 48 L150 62 L282 54" class="metal-cizgi"/><path d="M52 74 L150 58 L282 66" class="metal-cizgi"/>
    <circle cx="150" cy="60" r="4" class="metal"/>`,
  portegu: `<circle cx="38" cy="40" r="16" class="halka"/><circle cx="38" cy="82" r="16" class="halka"/>
    <path d="M52 48 L200 62 L270 58" class="metal-cizgi"/><path d="M52 74 L200 58 L270 62" class="metal-cizgi"/>
    <path d="M86 52 l6 -4 l6 4 l6 -4 l6 4" fill="none" stroke="var(--metal-koyu)" stroke-width="2"/>
    <circle cx="200" cy="60" r="4" class="metal"/>`,
  penset: `<path d="M20 60 L280 44" class="metal-cizgi"/><path d="M20 60 L280 76" class="metal-cizgi"/>
    <path d="M110 56 h30 M110 66 h30" stroke="var(--metal-koyu)" stroke-width="2" fill="none"/>`,
  klemp: `<circle cx="38" cy="40" r="16" class="halka"/><circle cx="38" cy="82" r="16" class="halka"/>
    <path d="M52 48 L150 62 L282 58" class="metal-cizgi"/><path d="M52 74 L150 58 L282 62" class="metal-cizgi"/>
    <path d="M86 52 l6 -4 l6 4 l6 -4 l6 4" fill="none" stroke="var(--metal-koyu)" stroke-width="2"/>
    <circle cx="150" cy="60" r="4" class="metal"/>`,
  ekartor: `<path d="M40 30 L40 60 L260 60 L260 90" class="metal-cizgi"/>
    <path d="M28 30 h24 M248 90 h24" class="metal-cizgi"/>`,
};
const cizimSvg = ad => `<svg viewBox="0 0 300 120" role="img" aria-label="Şematik alet çizimi">${CIZIM[ad] || ""}</svg>`;

async function aletlerSayfasi() {
  icerik.innerHTML = `<p class="not">Yükleniyor…</p>`;
  let veri;
  try { veri = await aletleriYukle(); }
  catch (e) { icerik.innerHTML = `<p class="not">Alet verisi yüklenemedi.</p>`; return; }
  let sira = veri.aletler.slice();
  let i = 0, cevrik = false;

  icerik.innerHTML = `
    <p class="sayac" id="sayac"></p>
    <div class="kart-sahne">
      <button class="kart" id="kart" aria-live="polite"></button>
    </div>
    <div class="dugmeler">
      <button class="dugme" id="onceki" aria-label="Önceki alet">‹ Önceki</button>
      <button class="dugme ana" id="cevir">Çevir</button>
      <button class="dugme" id="sonraki" aria-label="Sonraki alet">Sonraki ›</button>
      <button class="dugme" id="karistir">🔀 Karıştır</button>
    </div>
    <p class="not">Görseller şematik yer tutucudur. Servis ağzı adlar hastaneden hastaneye değişir.</p>`;

  const kart = $("#kart");
  function ciz() {
    const a = sira[i];
    const aile = veri.aileler[a.aile] || a.aile;
    kart.classList.toggle("cevrik", cevrik);
    kart.setAttribute("aria-label", cevrik ? a.tr : "Alet kartı, çevirmek için dokun");
    kart.innerHTML = `
      <div class="yuz on" aria-hidden="${cevrik}">
        ${cizimSvg(a.cizim)}
        <span class="etiket">${kacis(aile)}</span>
        <span class="ipucu">Bu alet ne? Dokun, çevir.</span>
      </div>
      <div class="yuz arka" aria-hidden="${!cevrik}">
        <h2>${kacis(a.tr)}</h2>
        <p class="en">${kacis(a.en)}</p>
        <dl>
          ${a.takma ? `<dt>Serviste</dt><dd>${kacis(a.takma)}</dd>` : ""}
          <dt>Aile</dt><dd>${kacis(aile)}</dd>
          <dt>Ne için</dt><dd>${kacis(a.kullanim)}</dd>
          <dt>Adın kökeni</dt><dd>${kacis(a.koken)}</dd>
        </dl>
      </div>`;
    $("#sayac").textContent = `${i + 1} / ${sira.length}`;
  }
  const git = d => { i = (i + d + sira.length) % sira.length; cevrik = false; ciz(); };
  const cevir = () => { cevrik = !cevrik; ciz(); };
  kart.addEventListener("click", cevir);
  $("#cevir").addEventListener("click", cevir);
  $("#onceki").addEventListener("click", () => git(-1));
  $("#sonraki").addEventListener("click", () => git(1));
  $("#karistir").addEventListener("click", () => {
    for (let k = sira.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [sira[k], sira[j]] = [sira[j], sira[k]]; }
    i = 0; cevrik = false; ciz();
  });
  // Kaydırma: sola / sağa parmakla geçiş
  let x0 = null;
  kart.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  kart.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 60) { e.preventDefault(); git(dx < 0 ? 1 : -1); }
  });
  ciz();
}

// ---------- Dikiş teknikleri: basit tek tek animasyonu ----------
// Teknik satırları kaynak tablodan olduğu gibi (Faz 3).
const TEKNIKLER = [
  { tr: "Basit tek tek", en: "Simple interrupted", ne: "En sık cilt kapaması, \"iş beygiri\"", dikkat: "Giriş-çıkış simetrik, kenar biraz dışa dönük (eversiyon)", hazir: true },
  { tr: "Basit devamlı (kesintisiz)", en: "Simple running / continuous" },
  { tr: "Kilitli devamlı (feston)", en: "Running locked / blanket" },
  { tr: "Dikey matris (Donati)", en: "Vertical mattress" },
  { tr: "Yatay matris (\"U\" dikiş)", en: "Horizontal mattress" },
  { tr: "Köşe dikişi (yarı gömülü yatay matris)", en: "Corner stitch / half-buried horizontal mattress" },
  { tr: "İntradermal (intrakutan, subkutiküler)", en: "Subcuticular running" },
  { tr: "Gömülü dermal", en: "Buried (deep) dermal" },
  { tr: "\"8\" dikiş", en: "Figure-of-eight" },
  { tr: "Kese ağzı", en: "Purse-string" },
  { tr: "Retansiyon dikişi", en: "Retention suture" },
  { tr: "Cilt stapleri, doku yapıştırıcısı, strip", en: "Staples, tissue adhesive, adhesive strips" },
];

// Adım yazıları animasyonu anlatan taslak metindir; onaya sunulur.
const ADIMLAR = [
  "Başlangıç: yara kenarları açık. Giriş ve çıkış noktaları yara kenarından eşit uzaklıkta.",
  "1. İğne bir kenardan cilde girer, dermisten geçip derine iner.",
  "2. İğne karşı kenarda aynı derinlik ve uzaklıktan, simetrik çıkar.",
  "3. İp çekilir; giriş tarafında kısa bir uç bırakılır.",
  "4. Düğüm atılır; kenarlar yaklaşır ve biraz dışa döner (eversiyon).",
  "5. İp uçları kesilir.",
];
const SON = ADIMLAR.length - 1;

function dikisSayfasi() {
  const t = TEKNIKLER[0];
  icerik.innerHTML = `
    <section class="teknik-bilgi">
      <h2>${kacis(t.tr)}</h2>
      <p class="en">${kacis(t.en)}</p>
      <p><b>Ne zaman:</b> ${kacis(t.ne)}</p>
      <p><b>Dikkat:</b> ${kacis(t.dikkat)}</p>
    </section>
    <div class="gorunumler">
      <figure class="gorunum">
        <svg viewBox="0 0 320 190" id="ustten" role="img" aria-label="Üstten görünüm: iğnenin giriş ve çıkış noktaları"></svg>
        <figcaption>Üstten: iğne giriş-çıkış</figcaption>
      </figure>
      <figure class="gorunum">
        <svg viewBox="0 0 320 190" id="kesit" role="img" aria-label="Kesit: cilt katmanlarında ipin yolu"></svg>
        <figcaption>Kesit: cilt katmanlarında ipin yolu</figcaption>
      </figure>
    </div>
    <p class="adim-yazi" id="adimYazi" aria-live="polite"></p>
    <div class="ilerleme-cubugu" aria-hidden="true"><span id="cubuk"></span></div>
    <div class="dugmeler">
      <button class="dugme" id="aGeri" aria-label="Bir adım geri">⏮</button>
      <button class="dugme ana" id="aOynat" aria-label="Oynat">▶ Oynat</button>
      <button class="dugme" id="aIleri" aria-label="Bir adım ileri">⏭</button>
      <button class="dugme" id="aHiz" aria-label="Hızı değiştir">Hız 1×</button>
      <button class="dugme" id="aBas" aria-label="Baştan">↺</button>
    </div>
    <p class="not">Animasyon şematiktir: "ne oluyor"u gösterir. Gerçek el hareketi için doğrulanmış video bağlantıları sonraki fazda eklenecek. Adım yazıları taslaktır.</p>
    <h3>Diğer teknikler</h3>
    <ul class="liste">
      ${TEKNIKLER.map(x => `<li class="${x.hazir ? "secili" : ""}"><span>${kacis(x.tr)}<br><small>${kacis(x.en)}</small></span><small>${x.hazir ? "Animasyon var" : "Yakında"}</small></li>`).join("")}
    </ul>`;
  durdurAnimasyon = basitTekTekAnimasyonu($("#ustten"), $("#kesit"));
}

const NS = "http://www.w3.org/2000/svg";
function el(ebeveyn, ad, oz = {}) {
  const e = document.createElementNS(NS, ad);
  for (const k in oz) e.setAttribute(k, oz[k]);
  ebeveyn.appendChild(e);
  return e;
}
const sinir = (v, a, b) => Math.max(a, Math.min(b, v));
const ara = (a, b, f) => a + (b - a) * f;
const yumusak = f => f * f * (3 - 2 * f);
const IGNE_YOLU = "M -9 0 A 9 9 0 0 1 9 0"; // kavisli iğne, merkez (0,0)

function basitTekTekAnimasyonu(ust, kes) {
  const CX = 160;

  // --- Kesit sahnesi ---
  const Y0 = 40, YE = 50, YD = 95, YB = 150; // yüzey, epidermis altı, dermis altı, yağ altı
  el(kes, "text", { x: 14, y: 48, "text-anchor": "start", class: "k-yazi" }).textContent = "epidermis";
  el(kes, "text", { x: 14, y: 76, "text-anchor": "start", class: "k-yazi" }).textContent = "dermis";
  el(kes, "text", { x: 14, y: 126, "text-anchor": "start", class: "k-yazi" }).textContent = "ciltaltı yağ";
  const katmanlar = [];
  for (const taraf of [-1, 1]) for (const [ya, yb, sinif] of [[Y0, YE, "k-epi"], [YE, YD, "k-der"], [YD, YB, "k-yag"]])
    katmanlar.push({ taraf, ya, yb, e: el(kes, "polygon", { class: sinif }) });
  // yazılar katmanların üstünde kalsın
  kes.querySelectorAll("text").forEach(t => kes.appendChild(t));
  const kIp = el(kes, "path", { class: "ip" });
  const kKuyruk = el(kes, "path", { class: "ip" });
  const kOn = el(kes, "path", { class: "ip" });
  const kDugum = el(kes, "circle", { r: 3.5, class: "dugum" });
  const kIgne = el(kes, "path", { d: IGNE_YOLU, class: "igne" });

  // --- Üstten sahne ---
  el(ust, "rect", { x: 10, y: 15, width: 300, height: 160, rx: 14, class: "k-epi" });
  const uYara = el(ust, "path", { class: "yara-cizgi" });
  const uGizli = el(ust, "path", { class: "ip-gizli" });
  const uUst = el(ust, "path", { class: "ip" });
  const uKuyruk = el(ust, "path", { class: "ip" });
  const uOn = el(ust, "path", { class: "ip" });
  const uGiris = el(ust, "circle", { r: 3, class: "nokta" });
  const uCikis = el(ust, "circle", { r: 3, class: "nokta" });
  const uDugum = el(ust, "circle", { r: 4, class: "dugum" });
  const uIgne = el(ust, "path", { d: IGNE_YOLU, class: "igne" });

  function ciz(p) {
    const c = yumusak(sinir(p - 3, 0, 1)); // kenarların yaklaşması (düğüm)
    const kes5 = sinir(p - 4, 0, 1);       // uçların kesilmesi

    // Kesit: katmanlar
    const kenar = y => CX - ara(16, 3, (y - Y0) / (YB - Y0)) * (1 - c);
    const evers = 3 * c;
    for (const k of katmanlar) {
      const xa = kenar(k.ya), xb = kenar(k.yb);
      const yaUst = k.ya === Y0 ? Y0 - evers : k.ya;
      const nokta = (x, y) => `${k.taraf < 0 ? x : 2 * CX - x},${y}`; // sağ taraf aynalanır
      const dis = k.taraf < 0 ? 10 : 310;
      k.e.setAttribute("points", [
        `${dis},${k.ya}`, nokta(xa, yaUst), nokta(xb, k.yb), `${dis},${k.yb}`,
      ].join(" "));
    }
    const xL = kenar(Y0) - 26, xR = 2 * CX - xL;
    kIp.setAttribute("d", `M ${xL} ${Y0} C ${xL - 12} 140, ${xR + 12} 140, ${xR} ${Y0}`);
    const uzun = kIp.getTotalLength();
    const s = p <= 2 ? sinir(p / 2, 0, 1) : 1;
    kIp.setAttribute("stroke-dasharray", `${uzun} ${uzun}`);
    kIp.setAttribute("stroke-dashoffset", String(uzun * (1 - s)));
    kIp.style.visibility = s > 0 ? "visible" : "hidden";

    // Kuyruk (giriş tarafındaki ip ucu): çekilince kısalır, kesilince daha da kısalır
    const kuyruk = p < 2 ? 34 : p < 3 ? ara(34, 14, p - 2) : ara(14, 6, kes5);
    const dugumVar = p > 3;
    const dx = xL + 6; // düğüm, üstten görünümdeki gibi giriş tarafında
    if (!dugumVar) {
      kKuyruk.setAttribute("d", `M ${xL} ${Y0} L ${xL - kuyruk * 0.6} ${Y0 - kuyruk}`);
      kDugum.style.visibility = "hidden";
    } else {
      const ky = Y0 - 9 - evers;
      kDugum.setAttribute("cx", dx); kDugum.setAttribute("cy", ky);
      kDugum.style.visibility = "visible";
      kDugum.style.opacity = c;
      kKuyruk.setAttribute("d", `M ${xL} ${Y0} L ${dx} ${ky} M ${xR} ${Y0} Q ${CX + 4} ${ky - 4} ${dx} ${ky}` +
        ` M ${dx} ${ky} l ${-kuyruk * 0.5} ${-kuyruk} M ${dx} ${ky} l ${kuyruk * 0.5} ${-kuyruk}`);
    }

    // İğne (kesit)
    if (p <= 2 && p > 0) {
      const nk = kIp.getPointAtLength(uzun * s);
      const nk2 = kIp.getPointAtLength(Math.min(uzun, uzun * s + 1));
      const aci = Math.atan2(nk2.y - nk.y, nk2.x - nk.x) * 180 / Math.PI;
      kIgne.setAttribute("transform", `translate(${nk.x} ${nk.y}) rotate(${aci})`);
      kIgne.style.visibility = "visible";
      kOn.setAttribute("d", "");
    } else if (p === 0) {
      kIgne.setAttribute("transform", `translate(${xL} ${Y0 - 8}) rotate(90)`);
      kIgne.style.visibility = "visible";
      kOn.setAttribute("d", "");
    } else if (p < 3) {
      const f = p - 2;
      const nx = xR + 40 * f, ny = Y0 - 32 * f;
      kIgne.setAttribute("transform", `translate(${nx} ${ny}) rotate(-40)`);
      kIgne.style.visibility = "visible";
      kOn.setAttribute("d", `M ${xR} ${Y0} L ${nx} ${ny}`);
    } else {
      kIgne.style.visibility = "hidden";
      kOn.setAttribute("d", "");
    }

    // Üstten: yara ve noktalar
    const gw = 8 * (1 - c) + 0.8;
    uYara.setAttribute("d", `M ${CX} 25 Q ${CX + 2 * gw} 95 ${CX} 165 Q ${CX - 2 * gw} 95 ${CX} 25 Z`);
    const uxL = CX - gw - 24, uxR = 2 * CX - uxL, Y = 95;
    uGiris.setAttribute("cx", uxL); uGiris.setAttribute("cy", Y);
    uCikis.setAttribute("cx", uxR); uCikis.setAttribute("cy", Y);
    uGiris.style.opacity = p > 0 ? 1 : 0.45;
    uCikis.style.opacity = p >= 2 ? 1 : 0.45;

    // İğnenin deri altındaki yolu (kesikli)
    const ix = p <= 2 ? ara(uxL, uxR, sinir(p / 2, 0, 1)) : uxR;
    uGizli.setAttribute("d", p > 0 ? `M ${uxL} ${Y} L ${ix} ${Y}` : "");
    uGizli.style.opacity = p > 3 ? 0.25 : 0.55;

    if (p <= 2) {
      uIgne.setAttribute("transform", `translate(${ix} ${Y - (p > 0 ? 0 : 6)})`);
      uIgne.style.visibility = "visible";
      uIgne.style.opacity = p > 0 ? 0.55 : 1;
      uOn.setAttribute("d", "");
    } else if (p < 3) {
      const f = p - 2;
      const nx = uxR + 30 * f, ny = Y - 45 * f;
      uIgne.setAttribute("transform", `translate(${nx} ${ny}) rotate(-60)`);
      uIgne.style.visibility = "visible"; uIgne.style.opacity = 1;
      uOn.setAttribute("d", `M ${uxR} ${Y} L ${nx} ${ny}`);
    } else {
      uIgne.style.visibility = "hidden";
      uOn.setAttribute("d", "");
    }

    if (!dugumVar) {
      uUst.setAttribute("d", "");
      uKuyruk.setAttribute("d", `M ${uxL} ${Y} L ${uxL - kuyruk * 0.5} ${Y - kuyruk}`);
      uDugum.style.visibility = "hidden";
    } else {
      // Düğüm yara hattının yanına, giriş tarafına konur
      const kx = uxL + 6;
      uUst.setAttribute("d", `M ${uxL} ${Y} L ${uxR} ${Y}`);
      uUst.style.opacity = c;
      uDugum.setAttribute("cx", kx); uDugum.setAttribute("cy", Y);
      uDugum.style.visibility = "visible"; uDugum.style.opacity = c;
      uKuyruk.setAttribute("d", `M ${kx} ${Y} l ${-kuyruk * 0.4} ${-kuyruk} M ${kx} ${Y} l ${kuyruk * 0.4} ${-kuyruk}`);
    }
  }

  // --- Oynatıcı ---
  const HIZLAR = [1, 0.5, 0.25];
  let p = 0, oynuyor = false, hiz = 0, son = 0, istek = 0;
  const ADIM_SURESI = 1600; // ms, hız 1× iken
  const yazi = $("#adimYazi"), cubuk = $("#cubuk"), oynat = $("#aOynat");

  function guncelle() {
    ciz(p);
    const adim = p === 0 ? 0 : Math.min(SON, Math.ceil(p - 1e-9));
    yazi.textContent = ADIMLAR[adim];
    cubuk.style.width = (p / SON * 100) + "%";
    oynat.textContent = oynuyor ? "⏸ Durdur" : (p >= SON ? "▶ Tekrar" : "▶ Oynat");
    oynat.setAttribute("aria-label", oynuyor ? "Durdur" : "Oynat");
    $("#aGeri").disabled = p <= 0;
    $("#aIleri").disabled = p >= SON;
  }
  function kare(t) {
    if (!oynuyor) return;
    const dt = Math.min(250, t - son); son = t; // sekme arka plandayken büyük sıçrama olmasın
    p = Math.min(SON, p + dt / ADIM_SURESI * HIZLAR[hiz]);
    if (p >= SON) oynuyor = false;
    guncelle();
    if (oynuyor) istek = requestAnimationFrame(kare);
  }
  function baslat() {
    if (p >= SON) p = 0;
    oynuyor = true; son = performance.now();
    istek = requestAnimationFrame(kare);
    guncelle();
  }
  function dur() { oynuyor = false; cancelAnimationFrame(istek); guncelle(); }
  oynat.addEventListener("click", () => (oynuyor ? dur() : baslat()));
  $("#aIleri").addEventListener("click", () => { dur(); p = Math.min(SON, Math.floor(p + 1e-9) + 1); guncelle(); });
  $("#aGeri").addEventListener("click", () => { dur(); p = Math.max(0, Math.ceil(p - 1e-9) - 1); guncelle(); });
  $("#aBas").addEventListener("click", () => { dur(); p = 0; guncelle(); });
  const hizDugme = $("#aHiz");
  hizDugme.addEventListener("click", () => {
    hiz = (hiz + 1) % HIZLAR.length;
    hizDugme.textContent = `Hız ${HIZLAR[hiz] === 1 ? "1" : HIZLAR[hiz] === 0.5 ? "½" : "¼"}×`;
  });
  guncelle();
  return () => { oynuyor = false; cancelAnimationFrame(istek); };
}

// ---------- Başlat ----------
goster();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(e => console.warn("Service worker kaydedilemedi:", e));
  });
}
