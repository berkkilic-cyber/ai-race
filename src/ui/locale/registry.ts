/**
 * Every UI language the game knows, in one table: the one place to register a language.
 * No imports, so i18n, format, casing, detection and the locale store can all read it
 * without import cycles. How to add a language: docs/LOCALES.md.
 *
 * `ready: false` keeps a language out of the picker and out of device detection (its
 * translation is not written yet); `?lang=<code>` on web still shows it, for translators.
 */

/** How a locale writes numbers. Read by src/ui/format.ts (no Intl, no toLocaleString). */
export interface NumberFormat {
  /** Decimal mark: "." (0.5) or "," (0,5). */
  decimal: '.' | ',';
  /** Thousands separator in whole numbers: "," (2,526), "." (2.526) or a no-break space. */
  group: string;
  /** Where the percent sign goes: after (43%) or before (%43). */
  percent: 'after' | 'before';
  /** A no-break space between the number and the percent sign (43 %). */
  percentSpace: boolean;
  /** Short units for thousand / million / billion / trillion. */
  units: { K: string; M: string; B: string; T: string };
  /** A no-break space between a number and its unit (2,5 Mn) instead of none (2.5M). */
  unitSpace: boolean;
  /** Dollar sign before the amount ($850M) or after it (850 M $, with no-break spaces). */
  currency: 'before' | 'after';
  /**
   * Duration units (days, hours, minutes, seconds), written after a no-break space
   * ("3 sa 12 dk"). Absent: the idle formatter's English letters with no space ("3h 12m").
   */
  duration?: { d: string; h: string; m: string; s: string };
}

/** Case mapping: 'tr' maps i <-> İ and ı <-> I by hand; 'default' is JS toUpperCase/toLowerCase. */
/**
 * 'tr': Turkish dotted and dotless i. 'nouns': the language capitalises nouns (German), so a
 * term dropped into the middle of a sentence keeps its capital. 'default': plain JS casing.
 */
export type CasingRule = 'default' | 'tr' | 'nouns';

export interface LocaleInfo {
  /** Language code, used for file names (`<feature>.<code>.json`) and `?lang=<code>`. */
  code: string;
  /** The language's name in itself, as the picker shows it (also `ui.locale.<code>` in the strings). */
  nativeName: string;
  /** Short code for tight spots (start screen corner), also `ui.locale.short.<code>`. */
  short: string;
  /**
   * Device language tags that mean this locale, lower case. A bare language ("pt") matches
   * every region of it (pt, pt-BR, pt-PT); a full tag ("pt-br") matches only that region
   * and wins over a bare language of another locale.
   */
  tags: readonly string[];
  number: NumberFormat;
  casing: CasingRule;
  /** Offered to players (picker, device detection). False until its translation is written. */
  ready: boolean;
}

/** No-break space (U+00A0). */
const NBSP = ' ';

const EN_UNITS = { K: 'K', M: 'M', B: 'B', T: 'T' } as const;

/**
 * Decimal comma, dot for thousands, K / M / B / T after a no-break space, percent sign after
 * the number with no space, dollar sign after the amount (docs/LOCALES.md explains why).
 */
const COMMA_LATIN: NumberFormat = { decimal: ',', group: '.', percent: 'after', percentSpace: false, units: EN_UNITS, unitSpace: true, currency: 'after' };

/** Registered locales, the base (fallback, complete) locale first. */
export const LOCALE_TABLE = [
  {
    code: 'en',
    nativeName: 'English',
    short: 'EN',
    tags: ['en'],
    number: { decimal: '.', group: ',', percent: 'after', percentSpace: false, units: EN_UNITS, unitSpace: false, currency: 'before' },
    casing: 'default',
    ready: true,
  },
  {
    code: 'tr',
    nativeName: 'Türkçe',
    short: 'TR',
    tags: ['tr'],
    number: {
      decimal: ',',
      group: '.',
      percent: 'before',
      percentSpace: false,
      units: { K: 'B', M: 'Mn', B: 'Mr', T: 'Tn' },
      unitSpace: true,
      currency: 'after',
      duration: { d: 'gün', h: 'sa', m: 'dk', s: 'sn' },
    },
    casing: 'tr',
    ready: true,
  },
  // Spanish: 10^9 is "mil millones" (mM) and "billón" (B) is 10^12; see docs/GLOSSARY.es.md.
  { code: 'es', nativeName: 'Español', short: 'ES', tags: ['es'], number: { ...COMMA_LATIN, units: { K: 'K', M: 'M', B: 'mM', T: 'B' } }, casing: 'default', ready: true },
  // Portuguese (Brazil): mil / mi / bi / tri and the dollar sign first ("$1,2 bi"), as the Brazilian press writes; see docs/GLOSSARY.pt.md.
  { code: 'pt', nativeName: 'Português (Brasil)', short: 'PT', tags: ['pt'], number: { ...COMMA_LATIN, units: { K: 'mil', M: 'mi', B: 'bi', T: 'tri' }, currency: 'before' }, casing: 'default', ready: false },
  {
    code: 'de',
    nativeName: 'Deutsch',
    short: 'DE',
    tags: ['de'],
    // Tsd / Mio / Mrd / Bio: German has no "B" (Billion = 10^12); dots dropped to stay at three letters (docs/GLOSSARY.de.md).
    number: { ...COMMA_LATIN, units: { K: 'Tsd', M: 'Mio', B: 'Mrd', T: 'Bio' }, duration: { d: 'Tg', h: 'h', m: 'min', s: 's' } },
    casing: 'nouns',
    ready: true,
  },
  {
    code: 'fr',
    nativeName: 'Français',
    short: 'FR',
    tags: ['fr'],
    // k / M / Md / Bn: in French "billion" is 10^12 and 10^9 is "milliard" (Md); "43 %" with a
    // no-break space as French writes it; SI duration symbols with "j" for jour (docs/GLOSSARY.fr.md).
    number: { ...COMMA_LATIN, group: NBSP, percentSpace: true, units: { K: 'k', M: 'M', B: 'Md', T: 'Bn' }, duration: { d: 'j', h: 'h', m: 'min', s: 's' } },
    casing: 'default',
    ready: true,
  },
] as const satisfies readonly LocaleInfo[];

export type Locale = (typeof LOCALE_TABLE)[number]['code'];

/** Every registered locale code, the base first (ready or not). */
export const LOCALES: readonly Locale[] = LOCALE_TABLE.map((l) => l.code);

export const BASE_LOCALE: Locale = 'en';

const BY_CODE = new Map<string, LocaleInfo>(LOCALE_TABLE.map((l) => [l.code, l]));

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && BY_CODE.has(value);
}

/** The registry entry of a locale (the base locale's for an unknown code). */
export function localeInfo(locale: Locale): LocaleInfo {
  return BY_CODE.get(locale) ?? (BY_CODE.get(BASE_LOCALE) as LocaleInfo);
}

/** True when the locale is offered to players. */
export function isReadyLocale(value: unknown): value is Locale {
  return isLocale(value) && localeInfo(value).ready;
}

/** Locales offered to players, in registry order (the language picker's list). */
export function readyLocales(): Locale[] {
  return LOCALE_TABLE.filter((l) => l.ready).map((l) => l.code);
}
