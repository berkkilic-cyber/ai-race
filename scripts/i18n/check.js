#!/usr/bin/env node
/**
 * Translation coverage for every registered locale (src/ui/locale/registry.ts): a summary
 * table, then per locale the English keys with no value yet and the values whose
 * {placeholders} no longer match English. Always exits 0: other tasks add English keys in
 * parallel and a follow-up pass translates them (the UI falls back to English meanwhile).
 * Problems that must not ship (extra keys, changed placeholders, missing files) fail the Jest
 * guards instead (src/ui/locale/__tests__/locale.test.ts).
 *
 *   npm run i18n:check                  # summary of every locale, Turkish and ready locales in detail
 *   npm run i18n:check -- --brief       # summary only
 *   npm run i18n:check -- --locale es   # one locale: per-file counts and every missing key
 */
const fs = require('node:fs');
const path = require('node:path');
const { registeredLocales, localePairs, readJson, placeholders, BASE_LOCALE } = require('./pairs');

const args = process.argv.slice(2);
const brief = args.includes('--brief');
const at = args.indexOf('--locale');
const only = at >= 0 ? args[at + 1] : null;

const all = registeredLocales().filter((l) => l.code !== BASE_LOCALE);
if (only && !all.some((l) => l.code === only)) {
  console.log(`Unknown locale "${only}". Registered: ${all.map((l) => l.code).join(', ')} (base: ${BASE_LOCALE}).`);
  process.exitCode = 0;
  return;
}

function coverage(locale) {
  let total = 0;
  let done = 0;
  const rows = [];
  const missing = [];
  const stale = [];
  const absentFiles = [];
  for (const pair of localePairs(locale)) {
    const en = readJson(pair.en);
    if (!fs.existsSync(pair.file)) absentFiles.push(path.relative(process.cwd(), pair.file));
    const own = readJson(pair.file);
    const keys = Object.keys(en);
    const absent = keys.filter((k) => typeof own[k] !== 'string' || !own[k].trim());
    total += keys.length;
    done += keys.length - absent.length;
    rows.push(`${String(keys.length - absent.length).padStart(5)} / ${String(keys.length).padEnd(5)} ${pair.name}`);
    for (const k of absent) missing.push(`  ${path.basename(pair.file)}  ${k}`);
    for (const k of keys) {
      if (!absent.includes(k) && placeholders(own[k]) !== placeholders(en[k])) stale.push(`  ${path.basename(pair.file)}  ${k}  {${placeholders(own[k])}} vs English {${placeholders(en[k])}}`);
    }
  }
  return { total, done, rows, missing, stale, absentFiles };
}

const pct = (done, total) => (total ? Math.floor((done / total) * 1000) / 10 : 100);
const results = new Map(all.map((l) => [l.code, coverage(l.code)]));

if (!only) {
  console.log('Coverage per locale (translated / English keys):');
  for (const l of all) {
    const r = results.get(l.code);
    const flags = [l.ready ? 'ready' : 'not ready', r.stale.length ? `${r.stale.length} stale` : '', r.absentFiles.length ? `${r.absentFiles.length} file(s) missing` : ''].filter(Boolean).join(', ');
    console.log(`  ${l.code.padEnd(4)} ${String(r.done).padStart(5)} / ${String(r.total).padEnd(5)} ${String(pct(r.done, r.total)).padStart(5)}%  ${l.nativeName} (${flags})`);
  }
}

function detail(l, full) {
  const r = results.get(l.code);
  console.log(`\n${l.nativeName} (${l.code}${l.ready ? '' : ', not ready'}) per file:`);
  for (const row of r.rows) console.log(row);
  console.log(`${String(r.done).padStart(5)} / ${String(r.total).padEnd(5)} total`);
  if (r.absentFiles.length) {
    console.log(`\n${r.absentFiles.length} file(s) missing (create them as {}):`);
    for (const f of r.absentFiles) console.log(`  ${f}`);
  }
  if (r.missing.length === 0) console.log(`\nNo English keys without a ${l.code} value.`);
  else {
    console.log(`\n${r.missing.length} English key(s) without a ${l.code} value (shown in English until translated)${full ? ':' : ' (list: npm run i18n:check -- --locale ' + l.code + ')'}`);
    if (full) for (const m of r.missing) console.log(m);
  }
  if (r.stale.length) {
    console.log(`\n${r.stale.length} ${l.code} value(s) whose {placeholders} no longer match English (retranslate):`);
    for (const m of r.stale) console.log(m);
  }
}

if (only) detail(all.find((l) => l.code === only), true);
else if (!brief) {
  // Ready locales in detail (their missing keys show in English to players); the others only
  // when something is wrong.
  for (const l of all) {
    const r = results.get(l.code);
    if (l.ready || r.stale.length || r.absentFiles.length) detail(l, l.ready);
  }
}
process.exitCode = 0;
