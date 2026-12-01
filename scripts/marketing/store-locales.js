#!/usr/bin/env node
/**
 * Checks docs/marketing/store-locales.json against the stores' limits and writes the
 * readable table docs/marketing/STORE_LOCALES.md. Run: node scripts/marketing/store-locales.js
 * Limits: name 30 characters, subtitle 30 characters, keywords 100 bytes with no spaces and
 * no word repeated from the same locale's name or subtitle, Google Play short description 80.
 */
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', '..', 'docs', 'marketing');
const data = JSON.parse(fs.readFileSync(path.join(dir, 'store-locales.json'), 'utf8'));
const chars = (s) => [...s].length;
const bytes = (s) => Buffer.byteLength(s, 'utf8');
const words = (s) => s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

const problems = [];
const rows = [];
for (const l of data.locales) {
  const at = (m) => problems.push(`${l.locale}: ${m}`);
  if (chars(l.name) > 30) at(`name is ${chars(l.name)} characters`);
  if (chars(l.subtitle) > 30) at(`subtitle is ${chars(l.subtitle)} characters`);
  if (bytes(l.keywords) > 100) at(`keywords are ${bytes(l.keywords)} bytes`);
  if (/\s/.test(l.keywords)) at('keywords contain a space');
  const seen = new Set([...words(l.name), ...words(l.subtitle)]);
  const list = l.keywords.split(',');
  for (const k of list) if (seen.has(k.toLowerCase())) at(`keyword "${k}" repeats a word from the name or subtitle`);
  if (new Set(list.map((k) => k.toLowerCase())).size !== list.length) at('a keyword is listed twice');
  if (l.play && chars(l.play) > 80) at(`Google Play short description is ${chars(l.play)} characters`);
  rows.push(l);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const out = [];
out.push('# Store listings by language', '');
out.push('Written by `node scripts/marketing/store-locales.js` from `store-locales.json`; edit the JSON, not this file. The script fails if any field is over its limit.', '');
out.push('The in-game name stays "Benchmaxxing" everywhere. Only the store name after the colon changes per language.', '');
for (const [kind, title, intro] of [
  ['translation', 'Translated listings', 'Paste each into the matching language in App Store Connect (App Information for name and subtitle, the version page for keywords). None of the non-English, non-Turkish text has been read by a native speaker.'],
  ['us-extra', 'Extra US keyword slots', 'The US App Store also indexes these four languages. People in those countries see English either way, so the slots carry more English search phrases for the US. Each slot targets its own phrases, because Apple only forms phrases inside one listing. Swap any of them for a real translation when that market matters.'],
]) {
  out.push(`## ${title}`, '', intro, '');
  out.push('| Language | Name | Subtitle | Keywords |', '| --- | --- | --- | --- |');
  for (const l of rows.filter((r) => r.kind === kind)) out.push(`| ${l.locale} | ${l.name} (${chars(l.name)}) | ${l.subtitle} (${chars(l.subtitle)}) | \`${l.keywords}\` (${bytes(l.keywords)} bytes) |`);
  out.push('');
}
out.push('## Google Play short descriptions (80 characters)', '', '| Language | Text |', '| --- | --- |');
for (const l of rows.filter((r) => r.play)) out.push(`| ${l.locale} | ${l.play} (${chars(l.play)}) |`);
out.push('');
fs.writeFileSync(path.join(dir, 'STORE_LOCALES.md'), out.join('\n'));
console.log(`${rows.length} listings OK`);
