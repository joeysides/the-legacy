"""Prepares the component photos for Electrical -> Components.
Usage: python3 tools/components/process_images.py "<folder with the original PNGs>"
Writes trimmed, resized WebP files to docs/assets/images/components/."""
import sys, os
from PIL import Image

SRC = sys.argv[1]
OUT = "docs/assets/images/components/"
os.makedirs(OUT, exist_ok=True)

NAMES = {  # original file -> web name
    "Battery.png": "battery", "CANCoder (Angle).png": "cancoder-angle", "CANCoder (Top).png": "cancoder-top",
    "Falcon500.png": "falcon-500", "Kraken x44.png": "kraken-x44", "Kraken x60.png": "kraken-x60",
    "Limelight (Angle).png": "limelight-angle", "Limelight (Top).png": "limelight-top",
    "MainBreaker (Angle).png": "main-breaker-angle", "MainBreaker (Top).png": "main-breaker-top",
    "MPM (Angle).png": "mpm-angle", "MPM (Top).png": "mpm-top", "navX.png": "navx",
    "Neo 1.0 & 1.1.png": "neo", "Neo550.png": "neo-550", "PDH (Angle).png": "pdh-angle", "PDH (Top).png": "pdh-top",
    "Pigeon (Top).png": "pigeon", "REV Through Bore Encoder.png": "rev-through-bore",
    "RoboRIO (Angle).png": "roborio-angle", "RoboRIO (Top).png": "roborio-top", "RPM.png": "rpm", "RSL.png": "rsl",
    "SparkMAX.png": "spark-max", "Systemcore (Angle).png": "systemcore-angle", "Systemcore (Top).png": "systemcore-top",
    "TalonFXS (Angle).png": "talon-fxs-angle", "TalonFXS (Top).png": "talon-fxs-top",
    "Thrifty Absolute Magnetic Encoder.png": "thrifty-encoder", "VH-109 Radio.png": "vh-109",
    "VRM.png": "vrm", "WCP Through Bore Encoder.png": "wcp-through-bore",
    "x44 Powerpole Board.png": "kraken-x44-powerpole", "x60 Powerpole Board.png": "kraken-x60-powerpole",
}

for src, name in NAMES.items():
    im = Image.open(os.path.join(SRC, src)).convert("RGBA")
    box = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    if box:
        im = im.crop(box)
    im.thumbnail((640, 640), Image.LANCZOS)
    im.save(OUT + name + ".webp", "WEBP", quality=86, method=6)

# The overview picture: kept at full width (hotspot positions are percentages of it)
im = Image.open(os.path.join(SRC, "Component Scale.png")).convert("RGB")
im.save(OUT + "component-scale.webp", "WEBP", quality=88, method=6)
print("done", len(NAMES) + 1, "images")
