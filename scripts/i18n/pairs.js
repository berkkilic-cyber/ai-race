/**
 * The English strings files and their siblings in every other registered locale, found by
 * name so new feature files are picked up without editing this list:
 *   src/ui/strings/<x>.en.json  <->  src/ui/strings/<x>.<locale>.json   (en.json <-> <locale>.json)
 *   src/content/packs/<pack>/strings/en.json  <->  .../strings/<locale>.json
 *   src/content/packs/<pack>/**\/strings.en.json  <->  strings.<locale>.json
 * The locales are read from the registry (src/ui/locale/registry.ts, LOCALE_TABLE), so a
 * registered locale whose files are missing is reported.
 * Shared by `npm run i18n:check`, the Jest guards (src/ui/locale/__tests__) and the screen checks.
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..', '..');
const BASE_LOCALE = 'en';

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '__tests__') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

/**
 * Registered locales from the registry source, in its order: [{ code, nativeName, ready }].
 * Each entry of LOCALE_TABLE is read by its `code:` and the `ready:` that follows it.
 */
function registeredLocales(root = ROOT) {
  const src = fs.readFileSync(path.join(root, 'src', 'ui', 'locale', 'registry.ts'), 'utf8');
  const table = src.slice(src.indexOf('export const LOCALE_TABLE'));
  const out = [];
  const re = /code: '([a-z]{2,3}(?:-[A-Za-z0-9]+)?)',\s*nativeName: '([^']*)'[\s\S]*?ready: (true|false)/g;
  for (const m of table.matchAll(re)) out.push({ code: m[1], nativeName: m[2], ready: m[3] === 'true' });
  return out;
}

/** Locale codes other than English (the ones translated). */
function targetLocales(root = ROOT) {
  return registeredLocales(root)
    .map((l) => l.code)
    .filter((c) => c !== BASE_LOCALE);
}

function sibling(enFile, locale) {
  const base = path.basename(enFile);
  const dir = path.dirname(enFile);
  if (base === 'en.json') return path.join(dir, `${locale}.json`);
  return path.join(dir, base.replace(/\.en\.json$/, `.${locale}.json`));
}

/** The English strings files: [{ en, name }] with absolute paths. */
function englishFiles(root = ROOT) {
  const files = [...walk(path.join(root, 'src', 'ui', 'strings')), ...walk(path.join(root, 'src', 'content', 'packs'))];
  return files
    .filter((f) => path.basename(f) === 'en.json' || path.basename(f).endsWith('.en.json'))
    .filter((f) => f.includes(`${path.sep}strings${path.sep}`) || path.basename(f).startsWith('strings.'))
    .sort()
    .map((en) => ({ en, name: path.relative(root, en) }));
}

/** [{ en, file, name, locale }] for one locale; `file` may not exist yet. */
function localePairs(locale, root = ROOT) {
  return englishFiles(root).map(({ en, name }) => ({ en, file: sibling(en, locale), name, locale }));
}

/** Turkish pairs, as before: [{ en, tr, name }]. */
function stringPairs(root = ROOT) {
  return localePairs('tr', root).map((p) => ({ en: p.en, tr: p.file, name: p.name }));
}

const readJson = (file) => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {});

/** Placeholder names of a string, sorted and de-duplicated: "{lab} in {region}" -> "lab,region". */
const placeholders = (text) => [...new Set([...String(text).matchAll(/\{(\w+)\}/g)].map((m) => m[1]))].sort().join(',');

module.exports = { ROOT, BASE_LOCALE, registeredLocales, targetLocales, englishFiles, localePairs, stringPairs, sibling, readJson, placeholders };
