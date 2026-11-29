"""Draws the app icon as 32x32 pixel art and writes every size the app needs.

Run: python3 scripts/icon/build.py   (needs Pillow)
The picture: the game's monitor mascot, its screen showing a bar chart whose last bar
breaks out through the top of the frame. That is the name: the score goes up, whatever it takes.
"""
import os
from PIL import Image

N = 32
BG_TOP, BG_BOT = (20, 44, 62), (11, 22, 32)
OUT, AMBER, AMBER_D, AMBER_L = (5, 9, 13), (255, 167, 38), (201, 120, 16), (255, 204, 120)
SCREEN, GREEN, GREEN_D, TEAL = (9, 18, 27), (69, 255, 92), (30, 150, 60), (47, 214, 195)

def draw(with_bg=True):
    im = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    px = im.load()
    def rect(x0, y0, x1, y1, c):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                if 0 <= x < N and 0 <= y < N:
                    px[x, y] = c + (255,)
    if with_bg:
        for y in range(N):
            t = y / (N - 1)
            rect(0, y, N - 1, y, tuple(round(a + (b - a) * t) for a, b in zip(BG_TOP, BG_BOT)))
    # stand and base
    rect(13, 25, 18, 27, OUT); rect(14, 25, 17, 26, AMBER_D)
    rect(8, 27, 23, 29, OUT); rect(9, 28, 22, 28, AMBER)
    # monitor: outline, frame, screen
    rect(2, 5, 29, 25, OUT)
    rect(3, 6, 28, 24, AMBER)
    rect(3, 6, 28, 6, AMBER_L); rect(3, 24, 28, 24, AMBER_D)
    rect(5, 8, 26, 22, SCREEN)
    # eyes
    rect(8, 10, 10, 12, GREEN); rect(15, 10, 17, 12, GREEN)
    # bars, rising to the right
    for x, top in ((7, 20), (11, 18), (15, 16), (19, 14)):
        rect(x, top, x + 2, 22, TEAL)
    # the last bar breaks through the frame and out of the top
    rect(22, 3, 26, 22, OUT)
    rect(23, 4, 25, 22, GREEN)
    rect(25, 4, 25, 22, GREEN_D)
    # arrow head
    rect(21, 3, 27, 4, OUT); rect(22, 2, 26, 2, OUT); rect(23, 1, 25, 1, OUT); rect(24, 0, 24, 0, OUT)
    rect(22, 3, 26, 3, GREEN); rect(23, 2, 25, 2, GREEN); rect(24, 1, 24, 1, GREEN)
    return im

def save(im, path, size):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.resize((size, size), Image.NEAREST).save(path)

root = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'images')
full = draw(True)
save(full.convert('RGB'), os.path.join(root, 'icon.png'), 1024)          # iOS and default: no transparency
save(full.convert('RGB'), os.path.join(root, 'favicon.png'), 48)
# Android adaptive icon: art sits in the middle 2/3 so the launcher's mask never cuts it
fg = Image.new('RGBA', (48, 48), (0, 0, 0, 0)); fg.paste(draw(False), (8, 8))
save(fg, os.path.join(root, 'android-icon-foreground.png'), 1056)
bg = Image.new('RGB', (1, 32)); 
for y in range(32):
    t = y / 31; bg.putpixel((0, y), tuple(round(a + (b - a) * t) for a, b in zip(BG_TOP, BG_BOT)))
bg.resize((1056, 1056), Image.NEAREST).save(os.path.join(root, 'android-icon-background.png'))
mono = fg.copy(); mp = mono.load()
for y in range(48):
    for x in range(48):
        r, g, b, a = mp[x, y]
        mp[x, y] = (255, 255, 255, 255 if a and (r, g, b) not in (OUT, SCREEN) else 0)
save(mono, os.path.join(root, 'android-icon-monochrome.png'), 432)
# splash: the mascot alone on transparent
save(draw(False), os.path.join(root, 'splash-icon.png'), 512)
print('icons written')
