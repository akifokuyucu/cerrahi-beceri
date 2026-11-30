// @ts-nocheck — eski tek sayfa sürümünden taşındı; davranış aynı.
// Basit tek tek dikiş animasyonu: üstten ve kesit görünüm, 6 adım. Düğmeler kök öğe içinde data-* ile bulunur.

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

export function basitTekTekAnimasyonu(kok) {
  const ust = kok.querySelector("[data-ustten]"), kes = kok.querySelector("[data-kesit]");
  const $ = (s) => kok.querySelector(s);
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
  const yazi = $("[data-adim-yazi]"), cubuk = $("[data-cubuk]"), oynat = $("[data-oynat]");

  function guncelle() {
    ciz(p);
    const adim = p === 0 ? 0 : Math.min(SON, Math.ceil(p - 1e-9));
    yazi.textContent = ADIMLAR[adim];
    cubuk.style.width = (p / SON * 100) + "%";
    oynat.textContent = oynuyor ? "⏸ Durdur" : (p >= SON ? "▶ Tekrar" : "▶ Oynat");
    oynat.setAttribute("aria-label", oynuyor ? "Durdur" : "Oynat");
    $("[data-geri]").disabled = p <= 0;
    $("[data-ileri]").disabled = p >= SON;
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
  $("[data-ileri]").addEventListener("click", () => { dur(); p = Math.min(SON, Math.floor(p + 1e-9) + 1); guncelle(); });
  $("[data-geri]").addEventListener("click", () => { dur(); p = Math.max(0, Math.ceil(p - 1e-9) - 1); guncelle(); });
  $("[data-bas]").addEventListener("click", () => { dur(); p = 0; guncelle(); });
  const hizDugme = $("[data-hiz]");
  hizDugme.addEventListener("click", () => {
    hiz = (hiz + 1) % HIZLAR.length;
    hizDugme.textContent = `Hız ${HIZLAR[hiz] === 1 ? "1" : HIZLAR[hiz] === 0.5 ? "½" : "¼"}×`;
  });
  guncelle();
  return () => { oynuyor = false; cancelAnimationFrame(istek); };
}

