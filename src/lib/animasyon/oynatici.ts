// @ts-nocheck
// Ortak oynatıcı: oynat/durdur, adım ileri-geri, hız (1×, ½×, ¼×), baştan.
// p = 0 başlangıç, p = n n. adımın sonu. Her animasyon yalnızca ciz(p) verir.
const HIZLAR = [1, 0.5, 0.25];
const HIZ_ADI = ['1', '½', '¼'];
const ADIM_SURESI = 1600; // ms, hız 1× iken

export function oynatici(kok, adimlar, ciz) {
  const SON = adimlar.length - 1;
  const $ = (s) => kok.querySelector(s);
  const yaziEl = $('[data-adim-yazi]'), cubuk = $('[data-cubuk]'), oynat = $('[data-oynat]');
  const sayac = $('[data-adim-sayac]');
  const geri = $('[data-geri]'), ileri = $('[data-ileri]'), bas = $('[data-bas]'), hizD = $('[data-hiz]');
  let p = 0, oynuyor = false, hiz = 0, son = 0, istek = 0;
  let gosterilenAdim = -1, gosterilenEtiket = ''; // aria-live yalnız değişince yazılsın

  function guncelle() {
    ciz(p);
    const adim = p === 0 ? 0 : Math.min(SON, Math.ceil(p - 1e-9));
    // Adım yazısı (aria-live) yalnız adım değişince yazılır; oynatma sırasında her karede yeniden yazılmaz.
    if (adim !== gosterilenAdim) {
      gosterilenAdim = adim;
      yaziEl.textContent = adimlar[adim];
      if (sayac) sayac.textContent = adim === 0 ? `${SON} adım` : `Adım ${adim} / ${SON}`;
    }
    cubuk.style.width = (SON ? (p / SON) * 100 : 100) + '%';
    const etiket = oynuyor ? 'Durdur' : p >= SON ? 'Tekrar' : 'Oynat';
    if (etiket !== gosterilenEtiket) {
      gosterilenEtiket = etiket;
      oynat.textContent = (oynuyor ? '⏸ ' : '▶ ') + etiket;
      oynat.setAttribute('aria-label', etiket);
    }
    geri.disabled = p <= 0;
    ileri.disabled = p >= SON;
    kok.querySelectorAll('[data-adim-no]').forEach((li) => li.classList.toggle('secili', Number(li.dataset.adimNo) === adim));
  }
  function kare(t) {
    if (!oynuyor) return;
    const dt = Math.min(250, t - son); son = t; // sekme arka plandayken büyük sıçrama olmasın
    p = Math.min(SON, p + (dt / ADIM_SURESI) * HIZLAR[hiz]);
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
  function adimaGit(n) { dur(); p = sinirla(n); guncelle(); }
  const sinirla = (n) => Math.max(0, Math.min(SON, n));

  oynat.addEventListener('click', () => (oynuyor ? dur() : baslat()));
  ileri.addEventListener('click', () => adimaGit(Math.floor(p + 1e-9) + 1));
  geri.addEventListener('click', () => adimaGit(Math.ceil(p - 1e-9) - 1));
  bas.addEventListener('click', () => adimaGit(0));
  hizD.addEventListener('click', () => {
    hiz = (hiz + 1) % HIZLAR.length;
    hizD.textContent = `Hız ${HIZ_ADI[hiz]}×`;
  });
  guncelle();
  return { adimaGit };
}
