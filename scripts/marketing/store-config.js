#!/usr/bin/env node
/**
 * Writes store.config.json, the file `eas metadata:push` sends to App Store Connect, from
 * docs/marketing/store-locales.json (name, subtitle, keywords per language) and the
 * descriptions in docs/marketing/STORE.md. Run: node scripts/marketing/store-config.js
 *
 * Descriptions: English and Turkish have their own; every other language uses the English
 * one until the game itself ships in that language (a Spanish page should not promise a
 * Spanish game). The age-rating answers are left out on purpose: the owner gives those in
 * App Store Connect.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const dir = path.join(root, 'docs', 'marketing');
const SITE = 'https://airace.bkpersonalprojects.com';
const store = fs.readFileSync(path.join(dir, 'STORE.md'), 'utf8');
const { locales } = JSON.parse(fs.readFileSync(path.join(dir, 'store-locales.json'), 'utf8'));

/** The quoted block after the nth occurrence of a bold label in STORE.md, as plain text. */
function quoted(label, nth) {
  let at = -1;
  for (let i = 0; i <= nth; i++) at = store.indexOf(label, at + 1);
  if (at < 0) throw new Error(`STORE.md: no "${label}" number ${nth + 1}`);
  const lines = store.slice(at).split('\n').slice(1);
  const out = [];
  let started = false;
  for (const line of lines) {
    if (line.startsWith('>')) {
      started = true;
      out.push(line.replace(/^> ?/, ''));
    } else if (started) break;
  }
  return out.join('\n').trim();
}

const text = {
  en: { description: quoted('**Description**', 0), promoText: quoted('**Promotional text**', 0), releaseNotes: quoted("**What's New", 0) },
  tr: { description: quoted('**Description**', 1), promoText: quoted('**Promotional text**', 1), releaseNotes: quoted('**Yenilikler', 0) },
};

/** A translated description file (docs/marketing/store-description.<lang>.md), if that language has one. */
function translated(lang) {
  const file = path.join(dir, `store-description.${lang}.md`);
  if (!fs.existsSync(file)) return null;
  const md = fs.readFileSync(file, 'utf8');
  const blocks = [];
  let cur = null;
  for (const line of md.split('\n')) {
    if (line.startsWith('>')) {
      if (!cur) blocks.push((cur = []));
      cur.push(line.replace(/^> ?/, ''));
    } else cur = null;
  }
  const texts = blocks.map((b) => b.join('\n').trim());
  if (texts.length < 3) throw new Error(`${file}: expected three quoted blocks (description, promotional text, what's new), found ${texts.length}`);
  const byLength = [...texts].sort((x, y) => y.length - x.length);
  const description = byLength[0];
  const rest = texts.filter((x) => x !== description);
  if ([...description].length > 4000) throw new Error(`${file}: description over 4,000 characters`);
  const promoText = rest.find((x) => [...x].length <= 170);
  if (!promoText) throw new Error(`${file}: no promotional text of 170 characters or fewer`);
  return { description, promoText, releaseNotes: rest.find((x) => x !== promoText) };
}

/**
 * The ten captioned screenshots of a language, as paths from the project root, for the
 * 6.5-inch iPhone slot (2688x1242). Languages without their own set get none: the App Store
 * then shows the primary language's screenshots.
 */
function screenshots(lang) {
  const rel = path.join('docs', 'marketing', 'screenshots', lang, '2688x1242');
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) return null;
  const files = fs.readdirSync(abs).filter((f) => /^\d\d-.*\.(jpg|png)$/.test(f)).sort();
  if (files.length === 0) return null;
  if (files.length > 10) throw new Error(`${rel}: ${files.length} screenshots, Apple allows 10`);
  return { APP_IPHONE_65: files.map((f) => path.posix.join(...rel.split(path.sep), f)) };
}

const info = {};
for (const l of locales) {
  for (const code of l.locale.split(',').map((c) => c.trim())) {
    const t = code === 'tr' ? text.tr : (l.kind === 'translation' && translated(code.split('-')[0])) || text.en;
    info[code] = {
      title: l.name,
      subtitle: l.subtitle,
      description: t.description,
      keywords: l.keywords.split(','),
      promoText: t.promoText,
      releaseNotes: t.releaseNotes,
      supportUrl: `${SITE}/`,
      marketingUrl: `${SITE}/`,
      privacyPolicyUrl: `${SITE}/privacy.html`,
    };
    const shots = l.kind === 'translation' ? screenshots(code.split('-')[0]) : null;
    if (shots) info[code].screenshots = shots;
  }
}

const config = {
  configVersion: 0,
  apple: {
    // Must be the app's version: the tool refuses to touch the version (and so never creates the
    // languages) without it.
    version: require(path.join(root, 'app.json')).expo.version,
    copyright: `${new Date().getFullYear()} Benchmaxxing`,
    categories: [['GAMES', 'GAMES_STRATEGY', 'GAMES_SIMULATION']],
    info,
  },
};
fs.writeFileSync(path.join(root, 'store.config.json'), `${JSON.stringify(config, null, 2)}\n`);
console.log(`store.config.json: ${Object.keys(info).length} languages`);
