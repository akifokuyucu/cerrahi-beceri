"""Simge PNG'lerini üretir: public/simge/simge-192.png, simge-512.png, simge-maskable-512.png, apple-touch-icon.png.
Çizim public/simge/simge.svg ile aynı: koyu yeşil zemin, beyaz kavisli iğne ve ip. Çalıştır: python araclar/simge_uret.py
"""
from pathlib import Path
from PIL import Image, ImageDraw

KOK = Path(__file__).resolve().parent.parent / "public" / "simge"
ZEMIN = (15, 92, 87, 255)
BEYAZ = (255, 255, 255, 255)
IP = (159, 226, 216, 255)


def ciz(boyut: int, kenar_bosluk: float, yuvarlak: bool) -> Image.Image:
    olcek = 4  # kenar yumuşatma için büyük çiz, sonra küçült
    n = boyut * olcek
    img = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if yuvarlak:
        d.rounded_rectangle([0, 0, n - 1, n - 1], radius=int(n * 0.22), fill=ZEMIN)
    else:
        d.rectangle([0, 0, n, n], fill=ZEMIN)
    # içerik 0..1 birim kutuda, kenar boşluğuyla ölçeklenir
    m = n * kenar_bosluk
    s = n - 2 * m
    P = lambda x, y: (m + x * s, m + y * s)
    w = max(2, int(s * 0.055))
    # kavisli iğne: yarım daire yayı
    x0, y0 = P(0.18, 0.22)
    x1, y1 = P(0.82, 0.86)
    d.arc([x0, y0, x1, y1], start=180, end=360, fill=BEYAZ, width=w)
    # iğne ucu
    ux, uy = P(0.82, 0.54)
    d.polygon([(ux - w * 1.1, uy - w * 0.2), (ux + w * 1.1, uy - w * 0.2), (ux, uy + w * 1.8)], fill=BEYAZ)
    # iğne gözü
    gx, gy = P(0.18, 0.54)
    d.ellipse([gx - w * 0.9, gy - w * 0.9, gx + w * 0.9, gy + w * 0.9], outline=BEYAZ, width=max(1, w // 2))
    # ip: gözden aşağı kıvrılan çizgi
    noktalar = [P(0.18, 0.56), P(0.24, 0.70), P(0.38, 0.74), P(0.50, 0.68), P(0.62, 0.74), P(0.76, 0.80)]
    d.line(noktalar, fill=IP, width=max(2, int(w * 0.6)), joint="curve")
    return img.resize((boyut, boyut), Image.LANCZOS)


def main() -> None:
    KOK.mkdir(exist_ok=True)
    ciz(192, 0.14, True).save(KOK / "simge-192.png")
    ciz(512, 0.14, True).save(KOK / "simge-512.png")
    ciz(512, 0.24, False).save(KOK / "simge-maskable-512.png")  # Android maske güvenli alanı
    ciz(180, 0.16, False).convert("RGB").save(KOK / "apple-touch-icon.png")  # iOS saydamlık istemez
    print("Simgeler yazıldı:", ", ".join(p.name for p in sorted(KOK.glob("*.png"))))


if __name__ == "__main__":
    main()
