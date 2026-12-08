#!/usr/bin/env python3
"""gor_ikon.py – ikoner och og-bild för Flytkollen.
Motivet är en boll som flyter på en våg, ur spelet – ingen bokstav."""
import os
from PIL import Image, ImageDraw

BLÅ = (42, 111, 143, 255)
MÖRK = (29, 79, 102, 255)
CREME = (253, 248, 236, 255)
LJUS = (207, 230, 239, 255)
HÄR = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HÄR, "public")


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=BLÅ)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=BLÅ)
    k = S * safe
    m = (S - k) / 2
    y = m + k * 0.62
    # vattenyta
    d.rectangle([m, y, m + k, m + k], fill=MÖRK)
    # våg
    r = k * 0.09
    for i in range(4):
        cx = m + k * (0.12 + i * 0.25)
        d.ellipse([cx - r, y - r * 0.75, cx + r, y + r * 0.75], fill=CREME)
    # boll, halvt över ytan
    br = k * 0.19
    bx, by = m + k * 0.5, y - br * 0.15
    d.ellipse([bx - br, by - br, bx + br, by + br], fill=CREME, outline=MÖRK, width=max(1, int(k * 0.02)))
    d.arc([bx - br * 0.55, by - br * 0.55, bx + br * 0.55, by + br * 0.55], 200, 340,
          fill=MÖRK, width=max(1, int(k * 0.022)))
    return im.resize((size, size), Image.LANCZOS)


def og():
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), (247, 242, 230))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([60, 60, W - 60, H - 60], radius=48, fill=LJUS)
    d.rectangle([60, H - 230, W - 60, H - 60], fill=(143, 196, 221))
    r = 26
    for i in range(9):
        cx = 120 + i * 120
        d.ellipse([cx - r, H - 230 - r, cx + r, H - 230 + r], fill=(223, 242, 250))
    d.ellipse([520, H - 400, 700, H - 220], fill=(181, 83, 63), outline=(29, 79, 102), width=8)
    im.save(os.path.join(UT, "og.png"))


if __name__ == "__main__":
    icon(512).save(os.path.join(UT, "icon-512.png"))
    icon(192).save(os.path.join(UT, "icon-192.png"))
    icon(512, full_bleed=True, safe=0.72).save(os.path.join(UT, "icon-maskable-512.png"))
    icon(192, full_bleed=True, safe=0.72).save(os.path.join(UT, "icon-maskable-192.png"))
    icon(180, full_bleed=True, safe=0.74).save(os.path.join(UT, "apple-touch-icon.png"))
    icon(48).save(os.path.join(UT, "favicon-48.png"))
    icon(64).save(os.path.join(UT, "favicon.png"))
    og()
    print("ikoner och og-bild skrivna")
