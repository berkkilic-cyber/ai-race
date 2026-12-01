/**
 * Store compositions for shots.js, drawn in headless Chrome so the game's own fonts and any
 * script render as in the app: a captioned store screenshot (caption band over the raw shot
 * scaled down), the Google Play feature graphic, and a contact sheet of a language's set.
 * Every output is opaque (JPEG, or PNG converted to RGB without alpha by ffmpeg).
 */
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { spawnSync } = require('node:child_process');
const { ROOT, FFMPEG, toRgbPng } = require('./lib');

/** The default theme's faces (theme.ts `themeFontFaces.neon`, loaded by src/ui/fonts.ts). */
const FONT_DIR = path.join(ROOT, 'node_modules', '@expo-google-fonts');
const FONTS = {
  Head: path.join(FONT_DIR, 'chakra-petch', '600SemiBold', 'ChakraPetch_600SemiBold.ttf'),
  Body: path.join(FONT_DIR, 'instrument-sans', '600SemiBold', 'InstrumentSans_600SemiBold.ttf'),
};
const BG = '#0b1620';
const AMBER = '#FFA726';
const GREEN = '#45FF5C';
const ICON = path.join(ROOT, 'assets', 'images', 'icon.png');

const url = (p) => pathToFileURL(p).href;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** `*word*` → the accent colour. */
const marked = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');

function fontFaces() {
  for (const f of Object.values(FONTS)) if (!fs.existsSync(f)) throw new Error(`font missing: ${f} (npm install)`);
  return Object.entries(FONTS)
    .map(([name, file]) => `@font-face{font-family:${name};src:url("${url(file)}") format("truetype");font-display:block}`)
    .join('\n');
}

/** The game's backdrop: dark blue-black with the faint plus-sign grid of the start screen. */
function backdrop(unit) {
  const c = unit / 2;
  const arm = Math.max(4, Math.round(unit / 12));
  const plus = `<svg xmlns="http://www.w3.org/2000/svg" width="${unit}" height="${unit}"><path d="M${c - arm} ${c}H${c + arm}M${c} ${c - arm}V${c + arm}" stroke="rgba(255,255,255,0.09)" stroke-width="${Math.max(1.5, unit / 60)}"/></svg>`;
  return `background-color:${BG};
    background-image:
      radial-gradient(ellipse at 50% 0%, rgba(69,255,92,0.10), rgba(69,255,92,0) 55%),
      url("data:image/svg+xml,${encodeURIComponent(plus)}");
    background-size: 100% 100%, ${unit}px ${unit}px;
    background-repeat: no-repeat, repeat;`;
}

/**
 * Shrinks every `.fit` element until it fits its width (one line). Returns each one's final
 * font size as a share of its starting size.
 */
const FIT_SCRIPT = `
  window.__fit = () => Array.from(document.querySelectorAll('.fit')).map((el) => {
    const max = el.parentElement.clientWidth * Number(el.dataset.w || 1);
    const start = parseFloat(getComputedStyle(el).fontSize);
    let size = start;
    while (el.scrollWidth > max && size > 8) { size -= 1; el.style.fontSize = size + 'px'; }
    return { text: el.textContent, ratio: size / start };
  });`;

async function render(page, html, file, { width, height }) {
  fs.writeFileSync(file, html);
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(url(file), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const fits = await page.evaluate(() => window.__fit());
  const broken = await page.evaluate(() => Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src));
  if (broken.length) throw new Error(`image did not load: ${broken.join(', ')}`);
  const png = file.replace(/\.html$/, '.png');
  await page.screenshot({ path: png, clip: { x: 0, y: 0, width, height } });
  return { png, fits };
}

function toJpeg(png, dest, q = 3) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const r = spawnSync(FFMPEG, ['-y', '-loglevel', 'error', '-i', png, '-pix_fmt', 'yuvj444p', '-q:v', String(q), dest], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`ffmpeg failed for ${dest}`);
}

/**
 * A store screenshot of exactly width x height: the caption band on top, the raw screenshot
 * below it at 75% scale with a green rim. Returns the caption fits (shares of the start size).
 */
async function captioned(page, { raw, dest, width, height, caption, lang, tmp }) {
  const band = Math.round(height * 0.215);
  const shotH = Math.round(height * 0.75);
  const bottom = height - band - shotH;
  const html = `<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8"><style>
${fontFaces()}
html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden}
body{${backdrop(Math.round(height / 9))}}
.cap{position:absolute;left:${Math.round(width * 0.06)}px;right:${Math.round(width * 0.06)}px;top:0;height:${band}px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
h1{margin:0;font-family:Head;font-weight:600;font-size:${Math.round(height * 0.112)}px;line-height:1.05;color:#fff;white-space:nowrap;letter-spacing:-0.005em}
h1 em{font-style:normal;color:${GREEN};text-shadow:0 0 ${Math.round(height * 0.03)}px rgba(69,255,92,0.35)}
p{margin:${Math.round(height * 0.008)}px 0 0;font-family:Body;font-weight:600;font-size:${Math.round(height * 0.043)}px;color:${AMBER};white-space:nowrap}
.shot{position:absolute;left:50%;top:${band}px;height:${shotH}px;transform:translateX(-50%);border-radius:${Math.round(height * 0.028)}px;
  box-shadow:0 0 0 ${Math.max(3, Math.round(height * 0.004))}px rgba(69,255,92,0.75),0 0 ${Math.round(height * 0.05)}px rgba(69,255,92,0.28),0 ${Math.round(bottom / 2)}px ${bottom}px rgba(0,0,0,0.6)}
</style><script>${FIT_SCRIPT}</script></head><body>
<div class="cap"><h1 class="fit">${marked(caption.headline)}</h1>${caption.sub ? `<p class="fit">${esc(caption.sub)}</p>` : ''}</div>
<img class="shot" src="${url(raw)}">
</body></html>`;
  const { png, fits } = await render(page, html, path.join(tmp, `cap-${path.basename(dest, '.jpg')}-${lang}-${width}.html`), { width, height });
  toJpeg(png, dest, 4);
  return fits;
}

/** Google Play feature graphic, 1024x500 PNG without alpha: icon, title, tagline and a strip of game art. */
async function featureGraphic(page, { art, dest, tagline, lang, tmp }) {
  const width = 1024;
  const height = 500;
  const tiles = art
    .map((a, i) => `<img class="tile" style="top:${-40 + i * 190}px;left:${(i % 2) * 70}px" src="${url(a)}">`)
    .join('');
  const html = `<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8"><style>
${fontFaces()}
html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden}
body{${backdrop(56)}}
.strip{position:absolute;left:520px;top:-10px;width:720px;height:640px;transform:rotate(-9deg);transform-origin:0 0}
.tile{position:absolute;width:520px;border-radius:14px;box-shadow:0 0 0 3px rgba(69,255,92,0.7),0 12px 30px rgba(0,0,0,0.7)}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,${BG} 0,${BG} 470px,rgba(11,22,32,0.6) 560px,rgba(11,22,32,0) 700px)}
.text{position:absolute;left:56px;top:0;bottom:0;width:470px;display:flex;flex-direction:column;justify-content:center}
.icon{width:132px;height:132px;border-radius:30px;box-shadow:0 0 0 3px rgba(69,255,92,0.8),0 0 40px rgba(69,255,92,0.3);margin-bottom:26px}
h1{margin:0;font-family:Head;font-weight:600;font-size:74px;line-height:1;color:#fff;white-space:nowrap}
p{margin:16px 0 0;font-family:Body;font-weight:600;font-size:30px;line-height:1.2;color:${AMBER};white-space:nowrap}
.bar{width:90px;height:6px;background:${GREEN};margin-top:22px;box-shadow:0 0 16px rgba(69,255,92,0.6)}
</style><script>${FIT_SCRIPT}</script></head><body>
<div class="strip">${tiles}</div><div class="fade"></div>
<div class="text"><img class="icon" src="${url(ICON)}"><h1 class="fit">Benchmaxxing</h1><p class="fit">${esc(tagline)}</p><div class="bar"></div></div>
</body></html>`;
  const { png, fits } = await render(page, html, path.join(tmp, `feature-${lang}.html`), { width, height });
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  toRgbPng(png, dest);
  return fits;
}

/** All of a language's captioned shots, small, on one JPEG (two rows of five). */
async function contactSheet(page, { shots, dest, title, tmp }) {
  const cols = 5;
  const tileW = 620;
  const gap = 28;
  const first = shots[0];
  const tileH = Math.round((tileW * first.height) / first.width);
  const rows = Math.ceil(shots.length / cols);
  const width = cols * tileW + (cols + 1) * gap;
  const height = 90 + rows * (tileH + 44) + (rows + 1) * gap;
  const cells = shots
    .map((s) => `<figure><img src="${url(s.file)}"><figcaption>${esc(path.basename(s.file, '.jpg'))}</figcaption></figure>`)
    .join('');
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${fontFaces()}
html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden;background:#060c12}
h1{margin:0;height:90px;line-height:90px;padding-left:${gap}px;font-family:Head;font-weight:600;font-size:40px;color:#fff}
.grid{display:grid;grid-template-columns:repeat(${cols},${tileW}px);gap:${gap}px;padding:${gap}px}
figure{margin:0}
img{display:block;width:${tileW}px;height:${tileH}px;border-radius:8px}
figcaption{height:44px;line-height:44px;font-family:Body;font-size:22px;color:#9fb3c8}
</style><script>window.__fit=()=>[]</script></head><body><h1>${esc(title)}</h1><div class="grid">${cells}</div></body></html>`;
  const { png } = await render(page, html, path.join(tmp, `sheet-${path.basename(path.dirname(dest))}.html`), { width, height });
  toJpeg(png, dest, 4);
}

module.exports = { captioned, featureGraphic, contactSheet, toJpeg };
