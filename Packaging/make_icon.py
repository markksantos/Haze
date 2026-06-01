#!/usr/bin/env python3
"""Generate Haze.icns from scratch.

Draws a macOS-style rounded-rect ("squircle") app icon with the half-filled
circle motif that matches the menu-bar symbol (SF Symbol circle.lefthalf.filled)
and the blue brand color from the landing page.

Output: Packaging/AppIcon.icns (plus an AppIcon.iconset working dir).
Pure PIL, no network access. Run: python3 make_icon.py
"""

import math
import os
import subprocess
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ICONSET = os.path.join(HERE, "AppIcon.iconset")
BASE = 1024  # master render size, downscaled for each slot

# Brand palette (landing page blue-400 / blue-600)
BLUE_LIGHT = (96, 165, 250)   # #60A5FA
BLUE_DARK = (37, 99, 235)     # #2563EB


def rounded_mask(size, radius):
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return mask


def vertical_gradient(size, top, bottom):
    grad = Image.new("RGB", (1, size))
    for y in range(size):
        t = y / max(size - 1, 1)
        grad.putpixel((0, y), (
            int(top[0] + (bottom[0] - top[0]) * t),
            int(top[1] + (bottom[1] - top[1]) * t),
            int(top[2] + (bottom[2] - top[2]) * t),
        ))
    return grad.resize((size, size))


def render_master():
    # Apple-style continuous-corner radius is ~22.37% of the icon size.
    radius = int(BASE * 0.2237)

    # Blue gradient tile clipped to the squircle.
    bg = vertical_gradient(BASE, BLUE_LIGHT, BLUE_DARK).convert("RGBA")
    mask = rounded_mask(BASE, radius)
    icon = Image.new("RGBA", (BASE, BASE), (0, 0, 0, 0))
    icon.paste(bg, (0, 0), mask)

    # Subtle top sheen for depth.
    sheen = Image.new("RGBA", (BASE, BASE), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sheen)
    sd.ellipse([-BASE * 0.3, -BASE * 0.65, BASE * 1.3, BASE * 0.45],
               fill=(255, 255, 255, 38))
    sheen.putalpha(Image.composite(sheen.getchannel("A"),
                                   Image.new("L", (BASE, BASE), 0), mask))
    icon = Image.alpha_composite(icon, sheen)

    # Central "half-dimmed" circle: left half bright, right half darkened —
    # the visual signature of dimming an inactive screen.
    cx = cy = BASE // 2
    r = int(BASE * 0.28)
    glyph = Image.new("RGBA", (BASE, BASE), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glyph)
    box = [cx - r, cy - r, cx + r, cy + r]
    # Full bright disc.
    gd.ellipse(box, fill=(255, 255, 255, 235))
    # Darken the right half (pieslice from -90 to 90 degrees).
    gd.pieslice(box, -90, 90, fill=(17, 24, 39, 150))
    # Crisp dividing line down the middle.
    gd.line([cx, cy - r, cx, cy + r], fill=(255, 255, 255, 90), width=max(2, BASE // 256))

    icon = Image.alpha_composite(icon, glyph)
    icon.putalpha(Image.composite(icon.getchannel("A"),
                                  Image.new("L", (BASE, BASE), 0), mask))
    return icon


def main():
    os.makedirs(ICONSET, exist_ok=True)
    master = render_master()

    # macOS iconset slots: (pixel size, filename)
    slots = [
        (16, "icon_16x16.png"),
        (32, "icon_16x16@2x.png"),
        (32, "icon_32x32.png"),
        (64, "icon_32x32@2x.png"),
        (128, "icon_128x128.png"),
        (256, "icon_128x128@2x.png"),
        (256, "icon_256x256.png"),
        (512, "icon_256x256@2x.png"),
        (512, "icon_512x512.png"),
        (1024, "icon_512x512@2x.png"),
    ]
    for px, name in slots:
        img = master.resize((px, px), Image.LANCZOS)
        img.save(os.path.join(ICONSET, name))

    icns = os.path.join(HERE, "AppIcon.icns")
    subprocess.run(["iconutil", "-c", "icns", ICONSET, "-o", icns], check=True)
    print(f"Wrote {icns}")


if __name__ == "__main__":
    main()
