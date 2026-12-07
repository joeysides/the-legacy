"""Make highlighted copies of WPILib's REV control system wiring diagram.

Source: frc-control-system-layout-rev.svg from the WPILib docs (github.com/wpilibsuite/frc-docs),
diagram courtesy of FRC Team 3161 and Stefen Acepcion, licensed CC BY 4.0. Highlights are ours.

Usage: python3 tools/wiring/highlight.py   (needs Playwright + Pillow)
Writes docs/assets/images/electrical/wiring-*.jpg
"""
import re, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent.parent
OUT = ROOT / "docs/assets/images/electrical"
SRC = (HERE / "frc-control-system-layout-rev.svg").read_text()
W, H = 2592, 1728
BLUE = "#2A35D6"

def rect_path(x1, y1, x2, y2, r=18):
    return (f"M{x1+r},{y1}H{x2-r}Q{x2},{y1} {x2},{y1+r}V{y2-r}Q{x2},{y2} {x2-r},{y2}"
            f"H{x1+r}Q{x1},{y2} {x1},{y2-r}V{y1+r}Q{x1},{y1} {x1+r},{y1}Z")

def poly_path(pts):
    return "M" + "L".join(f"{x},{y}" for x, y in pts) + "Z"

def label(x, y, text, anchor="start"):
    w = 22 * len(text) + 40
    x0 = x if anchor == "start" else x - w
    return (f'<g><rect x="{x0}" y="{y}" width="{w}" height="58" rx="29" fill="{BLUE}"/>'
            f'<text x="{x0 + w/2}" y="{y + 40}" text-anchor="middle" font-family="Roboto, Arial, sans-serif" '
            f'font-size="34" font-weight="700" fill="#fff">{text}</text></g>')

def spotlight(paths, dim=0.6):
    """Dim everything except the given shapes, and outline them."""
    holes = "".join(f'<path d="{p}" fill="black"/>' for p in paths)
    outlines = "".join(f'<path d="{p}" fill="none" stroke="{BLUE}" stroke-width="9" stroke-linejoin="round"/>' for p in paths)
    return (f'<defs><mask id="spot"><rect width="{W}" height="{H}" fill="white"/>{holes}</mask></defs>'
            f'<rect width="{W}" height="{H}" fill="#000" opacity="{dim}" mask="url(#spot)"/>{outlines}')

def fade(paths, text_pos):
    """Wash out areas we don't use."""
    out = ""
    for p, (tx, ty) in zip(paths, text_pos):
        out += f'<path d="{p}" fill="#fff" opacity="0.8"/>'
        out += (f'<text x="{tx}" y="{ty}" text-anchor="middle" font-family="Roboto, Arial, sans-serif" '
                f'font-size="40" font-weight="700" fill="#777"><tspan x="{tx}">Not used on</tspan>'
                f'<tspan x="{tx}" dy="48">our robot</tspan></text>')
    return out

def can_paths():
    """CAN wires (yellow/green strokes), skipping the pneumatic hub's."""
    out = []
    for m in re.finditer(r'<path d="([^"]+)" style="fill: none; stroke: #(d6dc27|37b04a);[^"]*"/>', SRC):
        d, col = m.group(1), m.group(2)
        if d.startswith("M995.21"):
            continue
        out.append(f'<path d="{d}" fill="none" stroke="#{col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/>')
    return ('<defs><filter id="glow" x="-5%" y="-5%" width="110%" height="110%">'
            '<feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'
            + "".join(out))

PDH = rect_path(1592, 88, 2082, 1022)
MAIN = rect_path(2158, 930, 2532, 1438)
FEED = poly_path([(1940, 1012), (2166, 1012), (2166, 1350), (2118, 1350), (2118, 1088), (1940, 1088)])
LOWCUR = rect_path(1598, 794, 1800, 952, 12)
RSL = rect_path(108, 70, 250, 285)
RSL_PORT = rect_path(322, 932, 368, 976, 8)
RIO_CAN = rect_path(232, 468, 284, 528, 8)
PDH_CAN = rect_path(1690, 925, 1800, 1005, 8)
PWM = rect_path(782, 594, 1094, 872)
PNEU = poly_path([(852, 940), (1420, 940), (1420, 1112), (2134, 1112), (2134, 1444), (852, 1444)])

IMAGES = {
    "wiring-diagram": (fade([PWM, PNEU], [(938, 740), (1320, 1370)]), None),
    "wiring-power": (spotlight([PDH, MAIN, FEED]) + label(2170, 870, "Main power") + label(1600, 30, "Power Distribution Hub"),
                     (1470, 0, 2592, 1500)),
    "wiring-can": ('<rect width="2592" height="1728" fill="#000" opacity="0.55"/>' + can_paths()
                   + spotlight([RIO_CAN, PDH_CAN], dim=0) + label(110, 400, "Start: roboRIO") + label(1560, 1030, "End: PDH"), None),
    "wiring-low-current": (spotlight([LOWCUR]) + label(1600, 722, "Low-current channels"), (1480, 560, 2120, 1060)),
    "wiring-rsl": (spotlight([RSL, RSL_PORT]) + label(262, 120, "Robot Signal Light") + label(380, 925, "roboRIO RSL port"),
                   (40, 40, 760, 1020)),
}

def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": W, "height": H})
        for name, (overlay, crop) in IMAGES.items():
            svg = SRC.replace('width="36in" height="24in"', f'width="{W}" height="{H}"').rstrip()
            assert svg.endswith("</svg>")
            svg = svg[:-6] + overlay + "</svg>"
            tmp = HERE / "_tmp.svg"
            tmp.write_text(svg)
            pg.goto(tmp.resolve().as_uri())
            pg.wait_for_timeout(800)
            png = HERE / "_tmp.png"
            pg.screenshot(path=str(png))
            im = Image.open(png).convert("RGB")
            if crop:
                im = im.crop(crop)
            im.thumbnail((2000, 2000))
            im.save(OUT / f"{name}.jpg", quality=84, optimize=True)
            print(name, im.size)
        b.close()
    for f in ("_tmp.svg", "_tmp.png"):
        (HERE / f).unlink(missing_ok=True)

if __name__ == "__main__":
    main()
