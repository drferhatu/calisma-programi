"""Ana ekran ikonlarını üretir: icon-180.png ve icon-512.png (proje klasörüne)."""
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parent.parent
S = 1024  # büyük çizip küçültüyoruz


def draw() -> Image.Image:
    im = Image.new("RGB", (S, S), "#2f6fed")
    d = ImageDraw.Draw(im)
    # açık kitap
    d.rounded_rectangle((200, 300, 500, 740), 36, fill="#ffffff")
    d.rounded_rectangle((524, 300, 824, 740), 36, fill="#ffffff")
    for y in (400, 480, 560):
        d.rounded_rectangle((250, y, 450, y + 26), 13, fill="#c9d8fb")
    # onay işareti
    d.line((580, 530, 660, 610, 780, 430), fill="#1f9d63", width=56, joint="curve")
    return im


if __name__ == "__main__":
    base = draw()
    for size in (180, 512):
        base.resize((size, size), Image.LANCZOS).save(OUT / f"icon-{size}.png")
        print("yazıldı:", OUT / f"icon-{size}.png")
