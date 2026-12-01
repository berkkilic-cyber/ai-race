"""App Store creative assets (new in App Store Connect, October 2026): the product page
header (3840x1646) and the search results image (3840x2560). Both optional. Opaque PNGs (no alpha).

Run: python3 scripts/marketing/creative-assets.py   (needs Pillow)
Everything that matters sits inside the centred safe area (header 1646x661, search
2168x1030), because the stores crop the edges differently per device.
"""
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
FONT = os.path.join(ROOT, 'node_modules', '@expo-google-fonts', 'chakra-petch', '700Bold', 'ChakraPetch_700Bold.ttf')
FONT_M = os.path.join(ROOT, 'node_modules', '@expo-google-fonts', 'chakra-petch', '600SemiBold', 'ChakraPetch_600SemiBold.ttf')
ROOM = os.path.join(ROOT, 'assets', 'garage', 'town-room@3x.png')
ICON = os.path.join(ROOT, 'assets', 'images', 'icon.png')
OUT = os.path.join(ROOT, 'docs', 'marketing', 'creative')
NAVY, AMBER, GREEN, WHITE = (11, 22, 32), (255, 167, 38), (69, 255, 92), (255, 255, 255)

def cover(im, w, h, focus_y=0.5):
    """Scale pixel art up with hard edges to cover w x h, then crop."""
    s = max(w / im.width, h / im.height)
    k = max(1, round(s + 0.499))
    big = im.resize((im.width * k, im.height * k), Image.NEAREST)
    x = (big.width - w) // 2
    y = int((big.height - h) * focus_y)
    return big.crop((x, y, x + w, y + h))

def rounded(im, size, radius):
    im = im.resize((size, size), Image.LANCZOS).convert('RGBA')
    m = Image.new('L', (size, size), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, size - 1, size - 1), radius, fill=255)
    im.putalpha(m)
    return im

def build(w, h, safe_w, safe_h, name, focus_y):
    bg = cover(Image.open(ROOM).convert('RGB'), w, h, focus_y)
    # darken towards the middle band so the title reads on any crop
    shade = Image.new('L', (1, h))
    for y in range(h):
        d = abs(y - h / 2) / (h / 2)
        shade.putpixel((0, y), int(205 - 95 * min(1, d * 1.15)))
    shade = shade.resize((w, h))
    bg = Image.composite(Image.new('RGB', (w, h), NAVY), bg, shade)
    im = bg.convert('RGBA')

    icon_size = int(safe_h * 0.50)
    title_font = ImageFont.truetype(FONT, int(safe_h * 0.235))
    tag_font = ImageFont.truetype(FONT_M, int(safe_h * 0.105))
    d = ImageDraw.Draw(im)
    title, tag = 'BENCHMAXXING', 'AI LAB TYCOON'
    tw = d.textlength(title, font=title_font)
    gap = int(safe_h * 0.09)
    total = icon_size + gap + tw
    if total > safe_w:                       # keep inside the safe area
        k = safe_w / total
        icon_size = int(icon_size * k); gap = int(gap * k)
        title_font = ImageFont.truetype(FONT, int(safe_h * 0.235 * k)); tag_font = ImageFont.truetype(FONT_M, int(safe_h * 0.105 * k))
        tw = d.textlength(title, font=title_font); total = icon_size + gap + tw
    x0 = (w - total) / 2
    cy = h / 2
    # icon with a soft shadow
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((x0 + 10, cy - icon_size / 2 + 22, x0 + icon_size + 10, cy + icon_size / 2 + 22), int(icon_size * 0.225), fill=(0, 0, 0, 170))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(30)))
    im.alpha_composite(rounded(Image.open(ICON), icon_size, int(icon_size * 0.225)), (int(x0), int(cy - icon_size / 2)))
    d = ImageDraw.Draw(im)
    tx = x0 + icon_size + gap
    tb = d.textbbox((0, 0), title, font=title_font); gb = d.textbbox((0, 0), tag, font=tag_font)
    block = (tb[3] - tb[1]) + int(safe_h * 0.07) + (gb[3] - gb[1])
    ty = cy - block / 2 - tb[1]
    d.text((tx + 6, ty + 8), title, font=title_font, fill=(0, 0, 0, 200))
    d.text((tx, ty), title, font=title_font, fill=WHITE)
    gy = ty + tb[3] + int(safe_h * 0.07) - gb[1]
    d.text((tx + 4, gy + 5), tag, font=tag_font, fill=(0, 0, 0, 200))
    d.text((tx, gy), tag, font=tag_font, fill=GREEN)
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name)
    im.convert('RGB').save(path, optimize=True)  # PNG: App Store Connect refused the JPEG upload
    assert total <= safe_w + 1 and icon_size <= safe_h
    print(name, im.size, 'content', int(total), 'x', icon_size, 'inside safe', safe_w, 'x', safe_h)

build(3840, 1646, 1646, 661, 'header-3840x1646.png', 0.42)
build(3840, 2560, 2168, 1030, 'search-3840x2560.png', 0.5)
