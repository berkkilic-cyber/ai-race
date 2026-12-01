import { NativeModules, Platform } from 'react-native';

import { BASE_LOCALE, isLocale, isReadyLocale, LOCALE_TABLE, type Locale } from './registry';

/** Full tags ("pt-br") and bare languages ("pt") of the registry, each to its locale. */
const FULL_TAGS = new Map<string, Locale>();
const LANGUAGES = new Map<string, Locale>();
for (const entry of LOCALE_TABLE) {
  for (const tag of entry.tags) (tag.includes('-') ? FULL_TAGS : LANGUAGES).set(tag, entry.code);
}

/**
 * "tr-TR", "tr_TR", "tr" -> "tr"; "pt-BR", "pt-PT" -> "pt" (by the registry's `tags`).
 * Only ready locales unless `includeUnready`; anything else -> null.
 */
export function localeFromTag(tag: unknown, includeUnready = false): Locale | null {
  if (typeof tag !== 'string' || !tag) return null;
  const parts = tag.toLowerCase().split(/[@.]/)[0].split(/[-_]/);
  const lang = parts[0];
  const found = (parts.length > 1 ? FULL_TAGS.get(`${lang}-${parts[1]}`) : undefined) ?? LANGUAGES.get(lang) ?? (isLocale(lang) ? lang : undefined);
  if (!found) return null;
  return includeUnready || isReadyLocale(found) ? found : null;
}

/** Device language tags, best first, from what JS and React Native already expose. */
function deviceTags(): unknown[] {
  const tags: unknown[] = [];
  try {
    if (typeof navigator !== 'undefined' && navigator) {
      const nav = navigator as { languages?: readonly string[]; language?: string };
      if (Array.isArray(nav.languages)) tags.push(...nav.languages);
      tags.push(nav.language);
    }
  } catch {
    // ignore
  }
  try {
    const settings = NativeModules?.SettingsManager?.settings as { AppleLocale?: string; AppleLanguages?: string[] } | undefined;
    if (settings) tags.push(settings.AppleLanguages?.[0], settings.AppleLocale);
    tags.push(NativeModules?.I18nManager?.localeIdentifier);
  } catch {
    // ignore
  }
  try {
    tags.push(Intl.DateTimeFormat().resolvedOptions().locale);
  } catch {
    // ignore
  }
  return tags;
}

/**
 * First-launch locale: the ready locale of the device's first language tag, otherwise the
 * base locale. Never throws. Only the first tag counts, so a device set to English with a
 * Turkish region format stays English, and a language that is not ready gives English.
 */
export function detectDeviceLocale(tags: unknown[] = deviceTags()): Locale {
  try {
    for (const tag of tags) {
      if (typeof tag !== 'string' || !tag) continue;
      return localeFromTag(tag) ?? BASE_LOCALE;
    }
  } catch {
    // fall through
  }
  return BASE_LOCALE;
}

/**
 * Web only: `?lang=tr` / `?lang=en` overrides the saved choice (for tests and screenshots).
 * Any registered locale, ready or not, so translators can see their work before release.
 */
export function urlLocale(): Locale | null {
  if (Platform.OS !== 'web') return null;
  try {
    if (typeof window === 'undefined' || typeof window.location?.search !== 'string') return null;
    const m = /[?&]lang=([A-Za-z-]+)/.exec(window.location.search);
    return m ? localeFromTag(m[1], true) : null;
  } catch {
    return null;
  }
}
