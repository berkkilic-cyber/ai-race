#!/usr/bin/env node
/**
 * The store screenshot set: ten scenes of the full game at the App Store's iPhone landscape
 * sizes, in every ready language, raw and captioned, plus a contact sheet per language and the
 * Google Play feature graphic. No debug UI (build stamp, toasts, ad offers and buttons, debug
 * overlays hidden).
 *
 *   npm run marketing:shots            # builds dist/ if missing; REBUILD=1 rebuilds it
 *   LANGS=en SIZES=2622x1206 npm run marketing:shots
 *   COMPOSE_ONLY=1 npm run marketing:shots   # re-caption from the raw shots (after editing captions)
 *
 * Languages: LANGS, or every language src/ui/locale/registry.ts marks ready. Captions:
 * docs/marketing/screenshot-captions.json (scene → language). Output:
 *   docs/marketing/screenshots/<lang>/<size>/raw/NN-scene.jpg   the game screen as captured
 *   docs/marketing/screenshots/<lang>/<size>/NN-scene.jpg       captioned: what gets uploaded
 *   docs/marketing/screenshots/<lang>/contact-sheet.jpg         the set at a glance
 *   docs/marketing/play/feature-<lang>.png                      Google Play feature graphic
 *   docs/marketing/play/screenshots/<lang>/NN-scene.jpg         Google Play screenshots, 1920x1080
 *     (Play allows at most 2:1; the iPhone sizes are 2.17:1)
 * Files in those folders that are not part of the set are deleted.
 *
 * Sizes (App Store Connect screenshot specifications, iPhone, landscape):
 *   2622x1206  iPhone with Dynamic Island, medium display  (874x402 CSS px at 3x): required
 *   2688x1242  iPhone with Face ID, large display          (896x414 CSS px at 3x): required when
 *              no Dynamic Island (large) set is given, which covers the large phones
 * (2868x1320, Dynamic Island large, is optional and was dropped: at 956 CSS px with no insets the
 * Turkish top strip overflows its right edge, a layout issue reported to the orchestrator.)
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { ROOT, sleep, ensureBuild, serve, launch, newPage, clean, startRun, openGarage, readyLangs } = require('./lib');
const { captioned, featureGraphic, contactSheet, toJpeg } = require('./compose');

const OUT = path.join(ROOT, 'docs', 'marketing', 'screenshots');
const PLAY = path.join(ROOT, 'docs', 'marketing', 'play');
const CAPTIONS = path.join(ROOT, 'docs', 'marketing', 'screenshot-captions.json');
const ALL_SIZES = {
  '2688x1242': { width: 896, height: 414, scale: 3 },
  '2622x1206': { width: 874, height: 402, scale: 3 },
};
const SIZES = (process.env.SIZES || Object.keys(ALL_SIZES).join(',')).split(',');
const LANGS = process.env.LANGS ? process.env.LANGS.split(',') : readyLangs();
const COMPOSE_ONLY = !!process.env.COMPOSE_ONLY;
const MAP_SEEDS = [1, 2, 3, 4, 5, 6, 7, 8];
const MAP_DIFFICULTY = 'sandbox';
/** Below this player world share the map seed is searched again. */
const MAP_MIN_SHARE = 0.08;
/** Regulation or Backlash at or above this (of 100) puts the map in its red alert look. */
const MAP_MAX_METER = 55;
const MAP_TICKS = Number(process.env.MAP_TICKS || 2200);
const END_SEEDS = [2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const EVENT_ID = process.env.EVENT || 'parking-lot-gpus';
/** The sheet, the Play shots and the feature graphic are drawn from this size when it exists. */
const SHEET_SIZE = '2688x1242';
/** Google Play phone screenshots (16:9). */
const PLAY_SIZE = { width: 1920, height: 1080 };

/**
 * Store order. The first three show in search results and must sell the game alone: the most
 * colourful Garage stage, the world map, an event card.
 */
const SCENES = ['garage-town', 'map', 'event', 'trees', 'office', 'shipday', 'daily', 'end', 'founder', 'garage'];
const fileName = (id) => `${String(SCENES.indexOf(id) + 1).padStart(2, '0')}-${id}.jpg`;

/** Seeds found on an earlier pass, tried first on the next. */
const seeds = { map: null, end: null };

const advance = (page, n) => page.evaluate((t) => { for (let i = 0; i < t; i += 500) window.__game.advance(Math.min(500, t - i), { bot: true }); }, n);

async function capture(page, base, lang, sizeName, save, problems) {
  // A clean profile for every pass: the Garage scenes leave Lab Rep behind, which gives the next
  // race run perks and would change the seeded runs from one language to the next.
  await page.goto(`${base}/?lang=${lang}`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => localStorage.clear());
  // The map mid-run: of a few Sandbox runs, the one where the player holds the largest world
  // share at day ~MAP_TICKS (the bot plays a weak game; on harder levels the player's green is
  // a few dots and the share panel shows them last). Runs are not exactly repeatable (the clock
  // runs for a moment before the script stops it), so each pass tries the last good seed first.
  const mapRun = async (seed) => {
    await startRun(page, base, { seed, lang, difficulty: MAP_DIFFICULTY });
    await advance(page, MAP_TICKS);
    return page.evaluate((MAX_METER) => {
      const { state: s, pack } = window.__game.store.getState();
      const pop = Object.fromEntries(pack.regions.map((g) => [g.id, g.population]));
      const total = Object.values(pop).reduce((a, b) => a + b, 0);
      const users = (id) => Object.entries(s.labs[id].adoption || {}).reduce((a, [k, v]) => a + v * (pop[k] || 0), 0);
      const me = s.labs[s.playerLabId];
      // A run with a meter in the red tints the whole map (and the event and tree shots after
      // it) red: it counts as a poor run.
      const calm = me.regulation < MAX_METER && me.backlash < MAX_METER;
      return s.status === 'running' ? (users(s.playerLabId) / total) * (calm ? 1 : 0.25) : -1;
    }, MAP_MAX_METER);
  };
  // The first run over the bar is kept as it stands (a rerun of the same seed can come out
  // differently); the list is tried twice, and if no run clears the bar the best seed is run again.
  let share = -1;
  let used = null;
  let best = { seed: MAP_SEEDS[0], share: -1 };
  for (const seed of [...(seeds.map !== null ? [seeds.map] : []), ...MAP_SEEDS, ...MAP_SEEDS]) {
    share = await mapRun(seed);
    used = seed;
    if (share > best.share) best = { seed, share };
    if (share >= MAP_MIN_SHARE) break;
  }
  if (share < MAP_MIN_SHARE) {
    used = best.seed;
    share = await mapRun(used);
  }
  seeds.map = used;
  console.log(`${lang} ${sizeName}: map seed ${seeds.map} (${MAP_DIFFICULTY}, score ${(share * 100).toFixed(1)} (world share %, quartered when a meter is in the red))`);
  await page.evaluate(() => window.__game.store.getState().dismissEventResult());
  await sleep(2500); // launch banners and toasts finish
  await save('map');

  // An event card (a light one), on the same run, with the cash to afford either choice.
  await page.evaluate((eventId) => {
    const store = window.__game.store;
    const s = store.getState().state;
    const me = s.labs[s.playerLabId];
    const labs = { ...s.labs, [me.id]: { ...me, cash: Math.max(me.cash, 120) } };
    store.setState({ eventResult: null, state: { ...s, labs, pendingEvent: { eventId, labId: s.playerLabId } } });
  }, EVENT_ID);
  await sleep(1800);
  await save('event');
  await page.evaluate(() => {
    const store = window.__game.store;
    const s = store.getState().state;
    store.setState({ eventResult: null, state: { ...s, pendingEvent: null } });
  });
  await sleep(500);

  // The upgrade trees.
  const tabs = await page.$$('[role="tab"]');
  if (tabs[1]) await tabs[1].click();
  await sleep(1500);
  await save('trees');

  // A won end screen: the first seed whose bot run wins (full run, default level).
  let ending = null;
  // The bot wins about one run in three and runs are not exactly repeatable: the last winning
  // seed first, then the list, up to three times round.
  const endOrder = seeds.end !== null ? [seeds.end, ...END_SEEDS.filter((x) => x !== seeds.end)] : END_SEEDS;
  for (const seed of [...endOrder, ...END_SEEDS, ...END_SEEDS]) {
    await page.goto(`${base}/?autostart=1&debug=1&seed=${seed}&lang=${lang}&runLength=full`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => location.pathname === '/game' && !!window.__game, { timeout: 20000 });
    await page.evaluate(() => window.__game.store.getState().setSpeed(0));
    for (let i = 0; i < 80; i++) {
      await page.evaluate(() => window.__game.advance(500, { bot: true }));
      if (await page.evaluate(() => window.__game.store.getState().state.status === 'ended')) break;
    }
    ending = await page.evaluate(() => window.__game.store.getState().state.ending);
    if (ending && ending.kind === 'win') {
      console.log(`${lang} ${sizeName}: end seed ${seed}: ${ending.endingId}`);
      seeds.end = seed;
      break;
    }
  }
  if (!ending || ending.kind !== 'win') problems.push(`${lang} ${sizeName}: no seed won`);
  await page.waitForFunction(() => location.pathname === '/end', { timeout: 15000 });
  await clean(page);
  await sleep(3500);
  await save('end');

  // The Garage: the first stage part-filled, the Office full, the Company Town, ship day.
  await openGarage(page, base, lang);
  await page.evaluate(() => {
    window.__garage.scene('mid');
    window.__garage.freeze(true);
    window.__garage.owned({ intern: 14, gpu: 8, closet: 4, scraper: 2 });
  });
  await sleep(1500);
  await save('garage');
  await page.evaluate(() => {
    window.__garage.freeze(false);
    window.__garage.scene('office');
    window.__garage.freeze(true);
    window.__garage.owned({ intern: 120, gpu: 110, closet: 100, scraper: 100, hall: 60, chips: 4, power: 2, robotics: 1, orbital: 0, universe: 0 });
  });
  await sleep(1500);
  await save('office');
  await page.evaluate(() => {
    window.__garage.freeze(false);
    window.__garage.scene('town');
    window.__garage.freeze(true);
  });
  await sleep(1500);
  await save('garage-town');
  // Ship day at its last step: the launch choice and the "Ship it" button.
  await page.evaluate(() => {
    window.__garage.freeze(false);
    window.__garage.scene('ship');
    window.__garage.freeze(true);
    window.__garage.shipDay();
  });
  await sleep(1200);
  for (const step of ['press', 'choose']) {
    await page.click('[data-testid="garage-shipday-next"]');
    await page.waitForSelector(`[data-testid="garage-shipday-${step}"]`, { timeout: 5000 });
    await sleep(900);
  }
  await save('shipday');
  await page.evaluate(() => window.__garage.freeze(false));

  // The start screen with the daily challenge, then the founder step.
  await page.goto(`${base}/?lang=${lang}`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => localStorage.removeItem('ai-race.run.v1'));
  await page.goto(`${base}/?lang=${lang}`, { waitUntil: 'networkidle0' });
  await clean(page);
  await sleep(1000);
  const has = async (id) => !!(await page.$(`[data-testid="${id}"]`));
  if (await has('continue-new')) await page.click('[data-testid="continue-new"]');
  await page.click('[data-testid="start-dice"]');
  await sleep(600);
  if (!(await has('daily-card'))) problems.push(`${lang} ${sizeName}: no daily card on the start screen`);
  await save('daily');
  await page.click('[data-testid="start-next"]');
  await sleep(600);
  if (await has('founder-hustler')) await page.click('[data-testid="founder-hustler"]');
  await sleep(600);
  await save('founder');
}

/** Deletes the .jpg files in a folder that are not in `keep`. */
function prune(dir, keep) {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith('.jpg') && !keep.includes(f)) {
      fs.rmSync(path.join(dir, f));
      console.log(`removed ${path.relative(ROOT, path.join(dir, f))}`);
    }
  }
}

function captionFor(captions, scene, lang, problems) {
  const c = captions.scenes[scene]?.[lang] ?? null;
  if (c) return c;
  problems.push(`${lang}: no caption for ${scene}; English used`);
  return captions.scenes[scene].en;
}

async function main() {
  const captions = JSON.parse(fs.readFileSync(CAPTIONS, 'utf8'));
  for (const s of SCENES) if (!captions.scenes[s]?.en) throw new Error(`screenshot-captions.json: no English caption for ${s}`);
  for (const s of SIZES) if (!ALL_SIZES[s]) throw new Error(`unknown size ${s}`);
  console.log(`languages: ${LANGS.join(', ')}; sizes: ${SIZES.join(', ')}`);
  if (!COMPOSE_ONLY) ensureBuild();
  const server = COMPOSE_ONLY ? null : await serve();
  const base = server ? `http://127.0.0.1:${server.address().port}` : '';
  const browser = await launch();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'shots-'));
  const problems = [];
  const shrunk = [];
  try {
    const composer = await browser.newPage();
    for (const lang of LANGS) {
      for (const sizeName of SIZES) {
        const size = ALL_SIZES[sizeName];
        const dir = path.join(OUT, lang, sizeName);
        const rawDir = path.join(dir, 'raw');
        if (!COMPOSE_ONLY) {
          const page = await newPage(browser, size);
          const save = async (id) => {
            await sleep(300);
            const png = path.join(tmp, `${lang}-${sizeName}-${id}.png`);
            await page.screenshot({ path: png });
            toJpeg(png, path.join(rawDir, fileName(id)), 5);
            console.log(`saved ${path.relative(ROOT, path.join(rawDir, fileName(id)))}`);
          };
          await capture(page, base, lang, sizeName, save, problems);
          for (const e of page.errors) problems.push(`${lang} ${sizeName}: ${e}`);
          await page.close();
        }
        const width = size.width * size.scale;
        const height = size.height * size.scale;
        for (const id of SCENES) {
          const raw = path.join(rawDir, fileName(id));
          if (!fs.existsSync(raw)) throw new Error(`missing ${path.relative(ROOT, raw)} (run without COMPOSE_ONLY)`);
          const dest = path.join(dir, fileName(id));
          const fits = await captioned(composer, { raw, dest, width, height, caption: captionFor(captions, id, lang, problems), lang, tmp });
          for (const f of fits) if (f.ratio < 0.999) shrunk.push(`${lang} ${sizeName} ${id}: "${f.text}" at ${Math.round(f.ratio * 100)}%`);
          console.log(`saved ${path.relative(ROOT, dest)}`);
        }
        prune(rawDir, SCENES.map(fileName));
        prune(dir, SCENES.map(fileName));
      }
      // The contact sheet and the feature graphic, from the medium size when it was made.
      const sheetSize = SIZES.includes(SHEET_SIZE) || fs.existsSync(path.join(OUT, lang, SHEET_SIZE, 'raw', fileName(SCENES[0]))) ? SHEET_SIZE : SIZES[0];
      const [w, h] = sheetSize.split('x').map(Number);
      const sheet = path.join(OUT, lang, 'contact-sheet.jpg');
      await contactSheet(composer, { shots: SCENES.map((id) => ({ file: path.join(OUT, lang, sheetSize, fileName(id)), width: w, height: h })), dest: sheet, title: `Benchmaxxing · ${lang} · ${sheetSize}`, tmp });
      console.log(`saved ${path.relative(ROOT, sheet)}`);
      // Google Play: the longest side may be at most twice the shortest, which the iPhone sizes
      // (2.17:1) are not, so Play gets the same captioned scenes at 1920x1080.
      const playDir = path.join(PLAY, 'screenshots', lang);
      for (const id of SCENES) {
        const dest = path.join(playDir, fileName(id));
        const raw = path.join(OUT, lang, sheetSize, 'raw', fileName(id));
        const fits = await captioned(composer, { raw, dest, ...PLAY_SIZE, caption: captionFor(captions, id, lang, []), lang, tmp });
        for (const f of fits) if (f.ratio < 0.999) shrunk.push(`${lang} play ${id}: "${f.text}" at ${Math.round(f.ratio * 100)}%`);
      }
      prune(playDir, SCENES.map(fileName));
      console.log(`saved ${path.relative(ROOT, playDir)}/ (${SCENES.length} at ${PLAY_SIZE.width}x${PLAY_SIZE.height})`);
      const feature = path.join(PLAY, `feature-${lang}.png`);
      const tagline = captions.feature?.[lang]?.tagline ?? captions.feature.en.tagline;
      if (!captions.feature?.[lang]) problems.push(`${lang}: no feature tagline; English used`);
      const art = ['garage-town', 'map', 'office'].map((id) => path.join(OUT, lang, sheetSize, 'raw', fileName(id)));
      const fits = await featureGraphic(composer, { art, dest: feature, tagline, lang, tmp });
      for (const f of fits) if (f.ratio < 0.999) shrunk.push(`${lang} feature: "${f.text}" at ${Math.round(f.ratio * 100)}%`);
      console.log(`saved ${path.relative(ROOT, feature)}`);
    }
  } finally {
    await browser.close();
    if (server) await new Promise((r) => server.close(r));
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  if (shrunk.length) {
    console.log('Captions shrunk to fit (share of the normal size):');
    for (const s of shrunk) console.log(`  ${s}`);
  }
  if (problems.length) {
    console.log('Problems:');
    for (const p of problems) console.log(`  ${p}`);
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
