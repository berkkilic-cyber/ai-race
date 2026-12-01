"""Draws the app icon and writes every size the app needs.

Run: python3 scripts/icon/build.py   (needs Pillow)
The picture: the game's monitor mascot looking smug (half-closed eyes, a smirk) on a dark
blue background. Drawn at 2048 and scaled down so the edges are smooth.
"""
import os
from PIL import Image, ImageDraw, ImageFilter

S = 2048
AMBER, AMBER_L, GREEN, INK, SCREEN = (255, 167, 38), (255, 196, 96), (69, 255, 92), (5, 9, 13), (8, 16, 24)
BG_IN, BG_OUT = (34, 74, 104), (9, 18, 28)

def background():
    small = Image.new('RGB', (64, 64)); sp = small.load()
    for y in range(64):
        for x in range(64):
            d = min(1, (((x - 32) / 40) ** 2 + ((y - 26) / 40) ** 2) ** 0.5)
            sp[x, y] = tuple(round(a + (b - a) * d) for a, b in zip(BG_IN, BG_OUT))
    return small.resize((S, S), Image.BICUBIC).convert('RGBA')

def layer():
    return Image.new('RGBA', (S, S), (0, 0, 0, 0))

def mascot(shadow=True, mono=False):
    """The monitor and its face on a transparent canvas. mono: one flat colour, face cut out."""
    im = layer()
    body, hi, ink, screen, face = (AMBER, AMBER_L, INK, SCREEN, GREEN) if not mono else ((255, 255, 255),) * 3 + ((0, 0, 0), (255, 255, 255))
    if shadow and not mono:
        sh = layer(); ImageDraw.Draw(sh).rounded_rectangle((330, 470, 1800, 1700), 200, fill=(0, 0, 0, 150))
        im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(50)))
    L = layer(); d = ImageDraw.Draw(L)
    d.rounded_rectangle((280, 380, 1768, 1560), 210, fill=ink)
    d.rounded_rectangle((320, 420, 1728, 1520), 180, fill=body)
    d.rounded_rectangle((320, 420, 1728, 620), 180, fill=hi); d.rectangle((320, 520, 1728, 640), fill=body)
    d.rounded_rectangle((450, 550, 1598, 1390), 110, fill=screen if not mono else (0, 0, 0, 0))
    d.rounded_rectangle((860, 1560, 1188, 1700), 30, fill=ink)
    d.rounded_rectangle((640, 1680, 1408, 1800), 60, fill=ink)
    d.rounded_rectangle((680, 1708, 1368, 1772), 32, fill=body)
    im.alpha_composite(L)
    F = layer(); d = ImageDraw.Draw(F)
    for cx in (760, 1250):                       # half-closed eyes
        d.ellipse((cx - 120, 680, cx + 120, 920), fill=face)
        d.rectangle((cx - 140, 660, cx + 140, 790), fill=(0, 0, 0, 0))
        d.rounded_rectangle((cx - 150, 760, cx + 150, 810), 25, fill=face)
    d.arc((820, 930, 1330, 1250), 20, 120, fill=face, width=56)   # smirk
    if not mono:
        g = F.filter(ImageFilter.GaussianBlur(36)); g.putalpha(g.getchannel('A').point(lambda v: int(v * 0.9)))
        im.alpha_composite(g)
    im.alpha_composite(F)
    return im

def save(im, path, size):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.resize((size, size), Image.LANCZOS).save(path)

def inset(art, scale):
    """The art shrunk into the middle of the canvas (Android masks the outer third)."""
    out = layer(); n = round(S * scale); small = art.resize((n, n), Image.LANCZOS)
    out.alpha_composite(small, ((S - n) // 2, (S - n) // 2)); return out

root = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'images')
full = background(); full.alpha_composite(mascot())
save(full.convert('RGB'), os.path.join(root, 'icon.png'), 1024)        # iOS and default: no transparency
save(full.convert('RGB'), os.path.join(root, 'favicon.png'), 48)
save(inset(mascot(), 0.62), os.path.join(root, 'android-icon-foreground.png'), 1056)
save(background().convert('RGB'), os.path.join(root, 'android-icon-background.png'), 1056)
save(inset(mascot(mono=True), 0.62), os.path.join(root, 'android-icon-monochrome.png'), 432)
save(mascot(shadow=False), os.path.join(root, 'splash-icon.png'), 512)
print('icons written')
