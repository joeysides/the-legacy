"""Builds the phone home-screen icon (apple-touch-icon.png, 180x180) from the
full-resolution logo files, so it stays sharp. Usage (from the repo root):
    python3 tools/icon/make_icon.py
Needs Pillow, numpy, scipy and fontTools (with brotli) for the Revamped font."""
import io
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage
from fontTools.ttLib import TTFont

S = 1024                      # master size; scaled down at the end
BG = np.array([0, 0, 0])
WHITE = np.array([245, 245, 245])
DARK = np.array([38, 38, 40])
BLUE = np.array([45, 58, 235])
BLUE_TEXT = (77, 91, 255)     # #4D5BFF, the site's dark-mode blue

def recolor(path, plume=False):
    """Inverted line art: black outlines -> white, white fills -> dark gray;
    with plume=True the gray plume becomes team blue."""
    im = np.array(Image.open(path).convert("RGBA")).astype(float)
    lum = im[..., :3].mean(-1) / 255.0
    out = WHITE + (DARK - WHITE) * lum[..., None]
    if plume:
        gray = (im[..., 3] > 200) & (lum > 0.45) & (lum < 0.70)
        lab, n = ndimage.label(gray)
        sizes = ndimage.sum(gray, lab, range(1, n + 1))
        keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 2000])
        mask = ndimage.binary_dilation(keep, iterations=14)
        mid = 0.57
        lo = np.clip(lum / mid, 0, 1)[..., None]
        hi = np.clip((lum - mid) / (1 - mid), 0, 1)[..., None]
        pl = np.where(lum[..., None] <= mid, WHITE + (BLUE - WHITE) * lo, BLUE + (WHITE - BLUE) * hi)
        soft = ndimage.gaussian_filter(mask.astype(float), 3)[..., None]
        out = out * (1 - soft) + pl * soft
    rgba = np.dstack([out, im[..., 3]]).clip(0, 255).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")

def fit(img, w):
    h = round(img.height * w / img.width)
    return img.resize((w, h), Image.LANCZOS)

canvas = Image.new("RGBA", (S, S), (0, 0, 0, 255))

hat = fit(recolor("docs/assets/downloads/Roboteers-Musketeer-Hat.png", plume=True), 900)
sword = fit(recolor("docs/assets/downloads/Roboteers-Sword.png").transpose(Image.FLIP_LEFT_RIGHT), 860)

f = TTFont("docs/assets/fonts/Revamped.woff2"); f.flavor = None
buf = io.BytesIO(); f.save(buf); buf.seek(0)
font = ImageFont.truetype(buf, 250)
text = "4329"
tb = ImageDraw.Draw(canvas).textbbox((0, 0), text, font=font)
tw, th = tb[2] - tb[0], tb[3] - tb[1]

gap = 30
total = hat.height + gap + sword.height + gap + th
y = (S - total) // 2
canvas.alpha_composite(hat, ((S - hat.width) // 2, y)); y += hat.height + gap
canvas.alpha_composite(sword, ((S - sword.width) // 2, y)); y += sword.height + gap
glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
ImageDraw.Draw(glow).text(((S - tw) // 2 - tb[0], y - tb[1]), text, font=font, fill=BLUE_TEXT + (150,))
canvas.alpha_composite(glow.filter(ImageFilter.GaussianBlur(14)))
ImageDraw.Draw(canvas).text(((S - tw) // 2 - tb[0], y - tb[1]), text, font=font, fill=BLUE_TEXT)

canvas = canvas.convert("RGB")
canvas.save("tools/icon/icon-1024.png")
canvas.resize((180, 180), Image.LANCZOS).save("docs/assets/images/apple-touch-icon.png", optimize=True)
print("wrote docs/assets/images/apple-touch-icon.png")
