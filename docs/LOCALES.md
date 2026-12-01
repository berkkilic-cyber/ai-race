# Languages (locales)

English (`en`) is the base language: complete, and the fallback for every key. Every other
language is optional per key: a key it lacks shows in English. All languages are listed in
one table, `src/ui/locale/registry.ts` (`LOCALE_TABLE`).

| Code | Name (in itself) | Ready | Glossary |
| --- | --- | --- | --- |
| `en` | English | yes | (base) |
| `tr` | Türkçe | yes | `docs/GLOSSARY.tr.md` |
| `es` | Español | no | to write from `docs/GLOSSARY.template.md` |
| `pt` | Português (Brasil) | no | to write from `docs/GLOSSARY.template.md` |
| `de` | Deutsch | no | to write from `docs/GLOSSARY.template.md` |
| `fr` | Français | no | to write from `docs/GLOSSARY.template.md` |

A language that is not ready is not shown in the language picker and is never picked from the
device language. On web, `?lang=<code>` shows any registered language, ready or not, so a
translator can look at their work (`npx expo export --platform web`, then open
`dist/index.html?lang=es` through a local server, or `npm run web` and add `?lang=es`).

## Adding a language

Example: Italian, `it`.

1. **Register it** in `src/ui/locale/registry.ts`: add an entry to `LOCALE_TABLE` with
   `ready: false` (fields below). The `Locale` type now includes `it`, and the compiler points at
   every table that needs an entry (next steps).
2. **Create its strings files as empty objects**, one beside every English file:
   ```
   for f in src/ui/strings/*.en.json; do echo '{}' > "${f%.en.json}.it.json"; done
   echo '{}' > src/ui/strings/it.json
   echo '{}' > src/content/packs/ai-lab/strings/it.json
   echo '{}' > src/content/packs/ai-lab/garage/strings.it.json
   ```
3. **Create `src/ui/strings/index.it.ts`**: copy `index.es.ts` and replace `.es.json` / `es.json`
   with `.it.json` / `it.json`.
4. **Register the files** (one line each):
   - `src/ui/i18n.ts`: `import uiIt from './strings/index.it';` and `it: uiIt` in `UI_BY_LOCALE`.
   - `src/content/packs/ai-lab/strings/index.ts`: `import it from './it.json';` and `it` in `aiLabStrings`.
   - `src/content/packs/ai-lab/garage/index.ts`: `import stringsIt from './strings.it.json';` and `it: stringsIt` in `aiLabGarageStrings`.
   - `src/content/__tests__/aiLabPack.test.ts`: add `'it'` to the expected pack locales.
5. **Add its name** to `src/ui/strings/locale.en.json` (and the same two lines, unchanged, to
   `locale.tr.json`): `"ui.locale.it": "Italiano"` and `"ui.locale.short.it": "IT"`. These must
   equal the registry's `nativeName` and `short` (a test checks).
6. **Run the checks** (below). An all-empty language passes them.
7. **Translate** (a separate task): write `docs/GLOSSARY.it.md` from
   `docs/GLOSSARY.template.md`, then fill the values in the `it` files. Keys only ever come
   from English: never add a key that English does not have.
8. **Release it**: when the translation is complete (`npm run i18n:check -- --locale it` shows no
   missing keys) and the screens have been looked at in the language, set `ready: true`. Add the
   language to `scripts/screens/turkish.js`-style checks if it gets its own screen pass.

A new **feature** strings file (`<feature>.en.json`) is one import and one spread in every
`src/ui/strings/index.<locale>.ts` plus an empty `{}` file per locale; the Jest guard fails
until each locale has both.

## Registry fields

| Field | Meaning |
| --- | --- |
| `code` | Language code, used in file names (`<feature>.<code>.json`) and `?lang=<code>`. |
| `nativeName` | The language's name in itself, as the picker shows it. Also `ui.locale.<code>` in `locale.en.json`. |
| `short` | Two or three capitals for the start screen's corner button. Also `ui.locale.short.<code>`. |
| `tags` | Device language tags (lower case) that mean this language. A bare language (`pt`) matches every region (`pt-BR`, `pt-PT`, `pt_PT`); a full tag (`pt-br`) matches only that region and wins over a bare language of another locale (for a future split such as `pt-pt` vs `pt-br`). Only the device's first language counts. |
| `number` | How numbers are written; see the table below. Read by `src/ui/format.ts`. |
| `casing` | `'tr'` for the Turkish i/İ and ı/I mapping, done by hand in JS. `'default'` (everyone else, German ß included) uses JS `toUpperCase`/`toLowerCase`. All casing still goes through `src/ui/locale/casing.ts`, and text under a case-changing style through `src/ui/locale/Text.tsx`. |
| `ready` | Shown in the picker and picked from the device language. `false` until the translation is complete. |

`number` fields: `decimal` (`.` or `,`), `group` (thousands separator), `percent` (`after` or
`before` the number), `percentSpace` (a no-break space between number and `%`), `units` (short
forms for thousand / million / billion / trillion), `unitSpace` (a no-break space before the
unit), `currency` (`$` `before` or `after` the amount; after is always with no-break spaces),
and `duration` (units for days / hours / minutes / seconds; absent = the English letters `d h m s`).
No `Intl` and no `toLocaleString`: they are slow on the hot paths and differ between JS engines.

## Number formats

| Locale | 0.5 | 2,526 | 43 % | 1,234 / 3.4 M | $850M / $1.2B | 4m 05s | 0.5 h |
| --- | --- | --- | --- | --- | --- | --- | --- |
| en | 0.5 | 2,526 | 43% | 1.2K / 3.4M | $850M / $1.2B | 4m 05s | 0.5 h |
| tr | 0,5 | 2.526 | %43 | 1,2 B / 3,4 Mn | 850 Mn $ / 1,2 Mr $ | 4 dk 05 sn | 0,5 sa |
| es | 0,5 | 2.526 | 43% | 1,2 K / 3,4 M | 850 M $ / 1,2 B $ | 4m 05s | 0,5 h |
| pt | 0,5 | 2.526 | 43% | 1,2 K / 3,4 M | 850 M $ / 1,2 B $ | 4m 05s | 0,5 h |
| de | 0,5 | 2.526 | 43% | 1,2 K / 3,4 M | 850 M $ / 1,2 B $ | 4m 05s | 0,5 h |
| fr | 0,5 | 2 526 | 43% | 1,2 K / 3,4 M | 850 M $ / 1,2 B $ | 4m 05s | 0,5 h |

The spaces before units and `$` are no-break spaces (U+00A0), so a number never wraps away from
its unit. Bigger idle amounts keep the idle letters (Qa, Qi, Sx ...) in every language.

Why, and what a translator may question:

- **es, pt, de, fr use the decimal comma** (their normal rule). Thousands: a dot in es, pt and de;
  a no-break space in fr (French typography uses a narrow no-break space U+202F; we use U+00A0
  because every bundled font has it). Spanish style guides leave four-digit numbers ungrouped
  ("2526"); we group them always, for one simple rule.
- **Percent with no space** ("43%"). The formal rule in es, fr and de is "43 %"; the UI is tight,
  and "43%" is common in apps and news. Set `percentSpace: true` to change it.
- **Units K / M / B / T, as in English**, so labels stay short and one table fits all four.
  This is the choice most open to question: in es, pt, fr and de "billón / bilhão (pt-PT) /
  billion (fr) / Billion" mean 10^12, so "B" can read as a trillion. Local short forms would be
  es "mil / M / mil M / B", pt "mil / mi / bi / tri", de "Tsd. / Mio. / Mrd. / Bio.", fr
  "k / M / Md / Bn". If a translator prefers them, change `units` for that locale (keep them at
  most three letters: a test checks) and record it in the language's glossary.
- **Dollar sign after the amount, with spaces** ("850 M $"), as Turkish does and as these
  languages write currency amounts ("1,2 mil millones $" / "850 M$" in news).
- **Durations keep the English letters** ("4m 05s", "0,5 h"). They are understood in all four,
  and short. A language can set `duration` (e.g. de `{ d: 'T', h: 'Std.', m: 'Min.', s: 'Sek.' }`)
  for local units, written after a no-break space as Turkish does.

## Checks

```
npm run typecheck
npm run lint
npm test                          # guards below
npm run i18n:check                # coverage of every locale (always exits 0)
npm run i18n:check -- --locale es # one locale: per-file counts and every missing key
```

The Jest guards (`src/ui/locale/__tests__/locale.test.ts`) run for every registered locale and
fail on: a missing strings file, a key English does not have, an empty value (leave the key out
instead), `{placeholders}` that differ from English, an index file that skips a feature file,
and real company or product names (the parody list; note it is case-sensitive and includes
"Meta", "Apple", "Excel" and similar: write around them, e.g. Spanish/Portuguese "objetivo"
rather than a capitalised "Meta" as a sentence start). The pack validation test also checks pack
strings per locale (unknown keys, placeholders, lengths).

Never translate the base English, never add keys in a translation, and never write capitals
into a string to get capitals on screen (the style does it, through the casing helper).
