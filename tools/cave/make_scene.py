"""Builds the pixel-art cave scene for the "take this" easter egg.
Writes docs/assets/images/cave-a.png, cave-b.png (two fire frames) and cave-sword.png.
Run from the repo root: python3 tools/cave/make_scene.py"""
from PIL import Image, ImageDraw
import random

W, H = 256, 176
OUT = "docs/assets/images/"
ROCK, ROCK_D, ROCK_L = (150, 72, 22), (84, 36, 10), (200, 112, 48)

FONT = {  # 5x7 glyphs
 "A":["01110","10001","10001","11111","10001","10001","10001"],
 "D":["11110","10001","10001","10001","10001","10001","11110"],
 "E":["11111","10000","10000","11110","10000","10000","11111"],
 "G":["01111","10000","10000","10111","10001","10001","01111"],
 "H":["10001","10001","10001","11111","10001","10001","10001"],
 "I":["11111","00100","00100","00100","00100","00100","11111"],
 "K":["10001","10010","10100","11000","10100","10010","10001"],
 "L":["10000","10000","10000","10000","10000","10000","11111"],
 "N":["10001","11001","10101","10011","10001","10001","10001"],
 "O":["01110","10001","10001","10001","10001","10001","01110"],
 "R":["11110","10001","10001","11110","10100","10010","10001"],
 "S":["01111","10000","10000","01110","00001","00001","11110"],
 "T":["11111","00100","00100","00100","00100","00100","00100"],
 "U":["10001","10001","10001","10001","10001","10001","01110"],
 "'":["00100","00100","01000","00000","00000","00000","00000"],
 "!":["00100","00100","00100","00100","00100","00000","00100"],
 ".":["00000","00000","00000","00000","00000","00000","00100"],
 " ":["00000"]*7,
}

def text(d, s, y):
    w = len(s) * 7 - 1
    x0 = (W - w) // 2
    for i, ch in enumerate(s):
        for r, row in enumerate(FONT[ch]):
            for c, v in enumerate(row):
                if v == "1":
                    d.rectangle([x0 + i*7 + c, y + r*1, x0 + i*7 + c, y + r*1], fill=(252, 252, 252))

def rocks(img, box):
    x0, y0, x1, y1 = box
    d = ImageDraw.Draw(img)
    d.rectangle([x0, y0, x1 - 1, y1 - 1], fill=ROCK)
    rnd = random.Random(4329 + x0 * 7 + y0)
    for _ in range((x1 - x0) * (y1 - y0) // 18):
        x, y = rnd.randrange(x0, x1), rnd.randrange(y0, y1)
        L = rnd.randint(2, 6)
        d.line([x, y, min(x1 - 1, x + rnd.choice([-1, 0, 1])), min(y1 - 1, y + L)], fill=ROCK_D)
        if rnd.random() < 0.35:
            d.point((min(x1 - 1, x + 1), y), fill=ROCK_L)

FIRE = [  # 12x16 flame, two frames; o=orange r=red y=yellow
 [".....r......","....rr......","....ro.r....","...roo.rr...","...rooorr...","..roooyor...","..rooyyoor..",".rrooyyoorr.",".rooyyyyoor.","rrooyyyyoorr","rooyyyyyyoor","rooyyyyyyoor",".roooyyyoor.",".rroooooorr.","..rrroorrr..","....rrrr...."],
 ["......r.....","......rr....","....r.or....","...rr.oor...","...rrooor...","...royooor..","..rooyyoor..",".rrooyyoorr.",".rooyyyyoor.","rrooyyyyoorr","rooyyyyyyoor","rooyyyyyyoor",".rooyyyooor.",".rroooooorr.","..rrroorrr..","....rrrr...."],
]
COL = {"r": (216, 40, 0), "o": (252, 116, 32), "y": (252, 216, 120)}

def fire(img, x, y, f):
    for r, row in enumerate(FIRE[f]):
        for c, ch in enumerate(row):
            if ch in COL:
                img.putpixel((x + c, y + r), COL[ch])

SAGE = [  # 16x16 original old sage: white hair and beard, team-blue robe
 "......WWWW......",".....WWWWWW.....","....WSSSSSSW....","....WSkSSkSW....","....WSSSSSSW....",
 "...BWWWWWWWWB...","..BBWWWWWWWWBB..","..BBBWWWWWWBBB..",".SBBBBWWWWBBBBS.",".SBBBBBWWBBBBBS.",
 "..BBBBBBBBBBBB..","..BBBBbBBbBBBB..","..BBBBbBBbBBBB..",".BBBBBbBBbBBBBB.",".BBBBBbBBbBBBBB.",".bbbbbbbbbbbbbb."]
HERO = [  # 16x20 adventurer seen from behind: musketeer hat with plume, black tunic
 "..........pp....",".........ppP....","....hhhhhpPh....","...hhhhhhhhhh...","hhhhhhhhhhhhhhhh",
 ".hhhhhhhhhhhhhh.","....rrrrrrrr....","....rrrrrrrr....",".....rrrrrr.....","...TTTTTTTTTT...",
 "..TTTTTTTTTTTT..",".STTTTTTTTTTTTS.",".STTTTTTTTTTTTS.",".S.tttttttttt.S.","...TTTTTTTTTT...",
 "...TTTTTTTTTT...","....LLL..LLL....","....LLL..LLL....","....ooo..ooo....","...oooo..oooo..."]
SPR = {"W": (240, 240, 240), "S": (252, 188, 140), "k": (0, 0, 0), "B": (60, 76, 240), "b": (0, 7, 143),
       "p": (252, 252, 252), "P": (77, 91, 255), "h": (26, 26, 26), "r": (120, 64, 24), "T": (20, 20, 20),
       "t": (138, 138, 138), "L": (78, 78, 78), "o": (110, 58, 20)}

def sprite(rows, outline=None):
    im = Image.new("RGBA", (len(rows[0]) + 2, len(rows) + 2), (0, 0, 0, 0))
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch in SPR:
                im.putpixel((c + 1, r + 1), SPR[ch] + (255,))
    if outline:  # light edge so the black hat and tunic show on the black cave floor
        src = im.copy()
        for y in range(im.height):
            for x in range(im.width):
                if src.getpixel((x, y))[3] == 0 and any(
                        0 <= x + dx < im.width and 0 <= y + dy < im.height and src.getpixel((x + dx, y + dy))[3]
                        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                    im.putpixel((x, y), outline + (255,))
    return im

def hopper():
    h = Image.open(OUT + "hopper-head.png").convert("RGBA").resize((28, 28), Image.BOX)
    h = h.quantize(24).convert("RGBA")
    a = h.split()[3].point(lambda v: 255 if v > 110 else 0)
    h.putalpha(a)
    return h

def scene(f):
    img = Image.new("RGB", (W, H), (0, 0, 0))
    rocks(img, (0, 0, W, 16))
    rocks(img, (0, 16, 32, H))
    rocks(img, (W - 32, 16, W, H))
    rocks(img, (32, H - 32, 112, H))
    rocks(img, (144, H - 32, W - 32, H))
    d = ImageDraw.Draw(img)
    text(d, "IT'S DANGEROUS TO GO", 34)
    text(d, "ALONE! TAKE THIS.", 46)
    fire(img, 66, 70, f)
    fire(img, 178, 70, 1 - f)
    img.paste(sage, (119, 66), sage)
    img.paste(hero, (119, 153), hero)
    return img

sage = sprite(SAGE)
hero = sprite(HERO, outline=(110, 110, 110))
scene(0).save(OUT + "cave-a.png", optimize=True)
scene(1).save(OUT + "cave-b.png", optimize=True)

# The team sword, standing blade-up like the one on offer
s = Image.open(OUT + "sword.png").convert("RGBA").rotate(-90, expand=True)
s = s.crop(s.getbbox())
s.thumbnail((80, 400), Image.LANCZOS)
s.save(OUT + "cave-sword.png", optimize=True)
print("done", s.size)
