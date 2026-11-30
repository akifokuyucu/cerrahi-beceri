// @ts-nocheck
// 1. Basit tek tek dikiş: üstten (svg 0) ve kesit (svg 1). Adım yazıları: src/data/animasyonlar.ts
import { el, sinir, ara, yumusak, IGNE_YOLU } from './araclar';

export function kur([ust, kes]) {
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

  return ciz;
}
