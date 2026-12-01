import { formatAmount, formatDuration } from '@/idle';

import { t } from './i18n';
import { getCurrentLocale, localeInfo } from './locale/current';
import type { NumberFormat } from './locale/registry';

/**
 * Number text for the UI, by hand: no Intl, no toLocaleString (slow, and engine-dependent).
 * Each locale's rules are its registry `number` entry (src/ui/locale/registry.ts; the table
 * is in docs/LOCALES.md). English output is fixed by tests. Turkish (docs/GLOSSARY.tr.md,
 * "Numbers"): decimal comma ("0,5"), dot for thousands ("2.526"), percent sign first ("%43"),
 * short units B / Mn / Mr / Tn after a no-break space ("2,5 Mn"), dollar sign after the
 * amount ("1,2 Mr $"). The locale is a plain module read, so every call stays cheap.
 */

/** No-break space between a number and its unit, so they never wrap apart. */
const NBSP = '\u00a0';

/** The active locale's number rules. */
const nf = (): NumberFormat => localeInfo(getCurrentLocale()).number;

function trim(n: number, digits: number): string {
  return n.toFixed(digits).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1');
}

/** Decimal point -> the locale's decimal mark (a plain "1.5" string from toFixed or String). */
function dec(s: string, f: NumberFormat): string {
  return f.decimal === '.' ? s : s.replace('.', f.decimal);
}

/** A number (already with its decimal mark) and a K / M / B / T unit, as the locale writes it. */
function withUnit(value: string, unit: string, f: NumberFormat): string {
  const u = (f.units as Record<string, string>)[unit] ?? unit;
  return f.unitSpace ? `${value}${NBSP}${u}` : `${value}${u}`;
}

/** Cash is in millions: 850 -> "$850M", 1200 -> "$1.2B", 2.5e6 -> "$2.5T" (Turkish "850 Mn $", "1,2 Mr $"). */
export function fmtCash(millions: number): string {
  const sign = millions < 0 ? '-' : '';
  const m = Math.abs(millions);
  let value: string;
  let unit: string;
  if (m >= 1e6) [value, unit] = [trim(m / 1e6, m >= 1e7 ? 0 : 1), 'T'];
  else if (m >= 1000) [value, unit] = [trim(m / 1000, m >= 1e4 ? 0 : 1), 'B'];
  else if (m >= 10) [value, unit] = [String(Math.round(m)), 'M'];
  else if (m >= 1) [value, unit] = [trim(m, 1), 'M'];
  else [value, unit] = [trim(m, 2), 'M'];
  const f = nf();
  const amount = withUnit(dec(value, f), unit, f);
  return f.currency === 'after' ? `${sign}${amount}${NBSP}$` : `${sign}$${amount}`;
}

/** 950 -> "950", 1234 -> "1.2K", 3.4e6 -> "3.4M", 12.34 -> "12", 3.45 -> "3.5" (Turkish "1,2 B", "3,4 Mn"). */
export function fmtCompact(n: number): string {
  const f = nf();
  const sign = n < 0 ? '-' : '';
  const a = Math.abs(n);
  const units: [number, string][] = [
    [1e12, 'T'],
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K'],
  ];
  for (const [size, suffix] of units) {
    if (a >= size) {
      const v = a / size;
      const s = trim(v, v >= 100 ? 0 : 1);
      return sign + withUnit(dec(s, f), suffix, f);
    }
  }
  if (a >= 10) return `${sign}${Math.round(a)}`;
  return `${sign}${dec(trim(a, 1), f)}`;
}

/**
 * Whole number with thousands separators: 1234567 -> "1,234,567" (Turkish "1.234.567").
 * Plain string work instead of toLocaleString/Intl, whose support differs between JS engines.
 */
export function fmtInt(n: number): string {
  if (!Number.isFinite(n)) return '0';
  const sep = nf().group;
  const sign = n < 0 ? '-' : '';
  const digits = String(Math.round(Math.abs(n)));
  let out = '';
  for (let i = 0; i < digits.length; i++) {
    if (i > 0 && (digits.length - i) % 3 === 0) out += sep;
    out += digits[i];
  }
  return sign + out;
}

/** Users are in millions: 0.5 -> "500K", 12 -> "12M", 1400 -> "1.4B". */
export function fmtUsers(millions: number): string {
  return fmtCompact(millions * 1e6);
}

/**
 * A number that is already a percentage, with the sign where the locale puts it:
 * 43 -> "43%" (Turkish "%43"), -5 -> "-5%" ("-%5"), 0.4 -> "0.4%" ("%0,4").
 * Round before calling (a string is taken as English digits, e.g. from toFixed); this only
 * places the sign and the decimal mark.
 */
export function pctText(percent: number | string): string {
  return pctStr(String(percent));
}

/** pctText for a number already written in English digits ("0.4", "-5"). */
function pctStr(s: string): string {
  const f = nf();
  const sign = s.charAt(0) === '-' ? '-' : '';
  const digits = dec(sign ? s.slice(1) : s, f);
  const space = f.percentSpace ? NBSP : '';
  return f.percent === 'before' ? `${sign}%${space}${digits}` : `${sign}${digits}${space}%`;
}

/** Fraction 0..1 -> "12%"; small values keep a decimal ("0.4%"); zero is "0%". */
export function fmtPct(fraction: number): string {
  const p = fraction * 100;
  if (p === 0) return pctStr('0');
  if (Math.abs(p) < 10) return pctStr(trim(p, 1));
  return pctStr(String(Math.round(p)));
}

/** A plain number with at most `digits` decimals, trailing zeros dropped: 1.50 -> "1.5" (Turkish "1,5"). */
export function fmtNum(n: number, digits = 1): string {
  return dec(trim(n, digits), nf());
}

/** A number with exactly `digits` decimals: 82 -> "82.0" (Turkish "82,0"). */
export function fmtFixed(n: number, digits = 1): string {
  return dec(n.toFixed(digits), nf());
}

/**
 * Idle-mode big amounts (src/idle formatAmount: "12.3K", "4.2B", "1.5Qa", "1.23e72"), with
 * the Turkish decimal comma and units ("12,3 B", "4,2 Mr", "1,5 Qa"). Turkish has no short
 * forms past trilyon, so the idle letters from Qa up stay.
 */
export function fmtAmount(n: number, decimals = 1): string {
  const s = formatAmount(n, decimals);
  const f = nf();
  if (f.decimal === '.' && !f.unitSpace && f.units.K === 'K') return s;
  let i = s.length;
  while (i > 0) {
    const c = s.charCodeAt(i - 1);
    if (c < 65 || c > 122 || (c > 90 && c < 97)) break; // stop at the first non-letter from the end
    i--;
  }
  if (i === s.length || s.indexOf('e') > 0) return dec(s, f);
  return withUnit(dec(s.slice(0, i), f), s.slice(i), f);
}

/** A duration as "3h 12m", "4m 05s", "12s" (the locale's duration units if it has any; Turkish "3 sa 12 dk", "4 dk 05 sn", "12 sn", "2 gün 4 sa"). */
export function fmtDuration(ms: number): string {
  const u = nf().duration;
  if (!u) return formatDuration(ms);
  const s = Math.max(0, Math.floor(Number.isFinite(ms) ? ms / 1000 : 0));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (d > 0) return h > 0 ? `${d}${NBSP}${u.d} ${h}${NBSP}${u.h}` : `${d}${NBSP}${u.d}`;
  if (h > 0) return m > 0 ? `${h}${NBSP}${u.h} ${m}${NBSP}${u.m}` : `${h}${NBSP}${u.h}`;
  if (m > 0) return `${m}${NBSP}${u.m} ${String(sec).padStart(2, '0')}${NBSP}${u.s}`;
  return `${sec}${NBSP}${u.s}`;
}

/** Hours with one decimal: 0.5 -> "0.5 h" (Turkish "0,5 sa"; a comma locale without duration units "0,5 h"). */
export function fmtHours(hours: number): string {
  const u = nf().duration;
  return u ? `${fmtNum(hours)}${NBSP}${u.h}` : `${fmtNum(hours)} h`;
}

/** Tick 0 is day 1. */
export function fmtDay(tick: number): string {
  return t('ui.top.day', { day: tick + 1 });
}

/** Signed per-day amount, e.g. "+$2.4M/day". */
export function fmtPerDay(value: string): string {
  return t('ui.resource.perDay', { amount: value });
}

/** Region attribute 0..1 shown as 1..5 pips. */
export function toPips(value: number, max = 5): number {
  return Math.max(1, Math.min(max, Math.round(value * max)));
}
