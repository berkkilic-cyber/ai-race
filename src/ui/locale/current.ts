/**
 * The active UI locale, as plain module state that imports only the registry (which imports
 * nothing), so i18n, the casing helper and the locale store can all read it without import
 * cycles. The locale store (./store.ts) is the only writer in the app; tests may call
 * setCurrentLocale directly.
 */
import { BASE_LOCALE, type Locale } from './registry';

export { BASE_LOCALE, isLocale, isReadyLocale, localeInfo, LOCALES, readyLocales, type Locale } from './registry';

let current: Locale = BASE_LOCALE;

export function getCurrentLocale(): Locale {
  return current;
}

export function setCurrentLocale(locale: Locale): void {
  current = locale;
}
