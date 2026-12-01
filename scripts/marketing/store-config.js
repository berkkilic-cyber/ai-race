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
const SITE = 'https://berkkilic-cyber.github.io/ai-race';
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

const info = {};
for (const l of locales) {
  for (const code of l.locale.split(',').map((c) => c.trim())) {
    const t = code === 'tr' ? text.tr : text.en;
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
  }
}

const config = {
  configVersion: 0,
  apple: {
    copyright: `${new Date().getFullYear()} Benchmaxxing`,
    categories: [['GAMES', 'GAMES_STRATEGY', 'GAMES_SIMULATION']],
    info,
  },
};
fs.writeFileSync(path.join(root, 'store.config.json'), `${JSON.stringify(config, null, 2)}\n`);
console.log(`store.config.json: ${Object.keys(info).length} languages`);
