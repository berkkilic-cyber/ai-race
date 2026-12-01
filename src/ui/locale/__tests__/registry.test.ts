import uiEn from '../../strings/index.en';
import { setI18nContext, t, uiStringsFor } from '../../i18n';
import { getPackEntry } from '../../packs';
import { garageContent } from '../../garage/content';
import { lower, upper } from '../casing';
import { BASE_LOCALE, isLocale, isReadyLocale, localeInfo, LOCALES, readyLocales, setCurrentLocale, type Locale } from '../current';
import { detectDeviceLocale, localeFromTag } from '../detect';
import { pickerLocales } from '../LanguageRow';
import { LOCALE_TABLE } from '../registry';

jest.mock('react-native-safe-area-context', () => {
  const insets = { top: 0, right: 0, bottom: 0, left: 0 };
  return { useSafeAreaInsets: () => insets, SafeAreaProvider: ({ children }: { children: unknown }) => children };
});

afterEach(() => {
  setCurrentLocale('en');
  setI18nContext(getPackEntry().pack, null);
  jest.restoreAllMocks();
});

describe('locale registry', () => {
  it('registers en, tr, es, pt, de and fr, English first', () => {
    expect(LOCALES).toEqual(['en', 'tr', 'es', 'pt', 'de', 'fr']);
    expect(BASE_LOCALE).toBe('en');
    expect(LOCALE_TABLE.map((l) => l.nativeName)).toEqual(['English', 'Türkçe', 'Español', 'Português (Brasil)', 'Deutsch', 'Français']);
  });

  it('codes are unique, and every locale has its tags, short code and number units', () => {
    expect(new Set(LOCALES).size).toBe(LOCALES.length);
    const tags = LOCALE_TABLE.flatMap((l) => l.tags);
    expect(new Set(tags).size).toBe(tags.length);
    for (const l of LOCALE_TABLE) {
      expect(l.tags.length).toBeGreaterThan(0);
      for (const tag of l.tags) expect(tag).toBe(tag.toLowerCase());
      expect(l.short.length).toBeGreaterThan(0);
      expect(Object.values(l.number.units).every((u) => u.length > 0 && u.length <= 3)).toBe(true);
    }
  });

  it('only English and Turkish are ready (the others have no translation yet)', () => {
    expect(readyLocales()).toEqual(['en', 'tr']);
    expect(isReadyLocale('tr')).toBe(true);
    expect(isReadyLocale('es')).toBe(false);
    expect(isLocale('es')).toBe(true);
    expect(isLocale('xx')).toBe(false);
  });

  it('the language names in the strings match the registry', () => {
    for (const l of LOCALE_TABLE) {
      expect(uiEn[`ui.locale.${l.code}`]).toBe(l.nativeName);
      expect(uiEn[`ui.locale.short.${l.code}`]).toBe(l.short);
    }
  });

  it('casing: only Turkish is special; German and the rest use the default mapping', () => {
    expect(localeInfo('tr').casing).toBe('tr');
    expect(LOCALE_TABLE.filter((l) => l.casing !== 'default').map((l) => l.code)).toEqual(['tr']);
    expect(upper('straße', 'de')).toBe('STRASSE');
    expect(upper('élan', 'fr')).toBe('ÉLAN');
    expect(upper('istanbul', 'es')).toBe('ISTANBUL');
    expect(lower('ÇA', 'fr')).toBe('ça');
    expect(upper('istanbul', 'tr')).toBe('İSTANBUL');
  });
});

describe('device language detection', () => {
  it('maps tags by the registry, ready locales only', () => {
    expect(localeFromTag('tr-TR')).toBe('tr');
    expect(localeFromTag('en_GB')).toBe('en');
    expect(localeFromTag('pt-BR')).toBeNull();
    expect(localeFromTag('es-MX')).toBeNull();
    expect(localeFromTag('ja-JP')).toBeNull();
  });

  it('maps every region of a registered language when unready ones are allowed (?lang=)', () => {
    expect(localeFromTag('pt', true)).toBe('pt');
    expect(localeFromTag('pt-BR', true)).toBe('pt');
    expect(localeFromTag('pt_PT', true)).toBe('pt');
    expect(localeFromTag('es-419', true)).toBe('es');
    expect(localeFromTag('es-ES', true)).toBe('es');
    expect(localeFromTag('de-AT', true)).toBe('de');
    expect(localeFromTag('fr-CA', true)).toBe('fr');
    expect(localeFromTag('FR_fr.UTF-8', true)).toBe('fr');
    expect(localeFromTag('ja-JP', true)).toBeNull();
  });

  it('a device in a language that is not ready, or unknown, gets English', () => {
    expect(detectDeviceLocale(['de-DE', 'tr-TR'])).toBe('en');
    expect(detectDeviceLocale(['pt-BR'])).toBe('en');
    expect(detectDeviceLocale(['es-ES'])).toBe('en');
    expect(detectDeviceLocale(['ja-JP'])).toBe('en');
    expect(detectDeviceLocale(['tr'])).toBe('tr');
  });
});

describe('language picker list', () => {
  it('offers ready languages only, in registry order', () => {
    expect(pickerLocales('en')).toEqual(['en', 'tr']);
    expect(pickerLocales('tr')).toEqual(['en', 'tr']);
  });

  it('keeps an active locale that is not ready (a ?lang= preview) so the selection shows', () => {
    expect(pickerLocales('fr')).toEqual(['en', 'tr', 'fr']);
  });
});

describe('fallback to English per key', () => {
  it.each(LOCALES.filter((l) => l !== 'en' && l !== 'tr' && l !== 'es'))('%s: an empty translation shows English everywhere', (locale) => {
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    expect(Object.keys(uiStringsFor(locale))).toEqual([]);
    setCurrentLocale(locale);
    expect(t('ui.locale.label')).toBe('Language');
    const pack = getPackEntry().pack;
    const packKey = Object.keys(pack.strings.en)[0];
    expect(t(packKey)).toBe(pack.strings.en[packKey]);
    const garage = garageContent();
    const garageKey = Object.keys(garage.strings)[0];
    setCurrentLocale('en');
    expect(garage.strings[garageKey]).toBe(garageContent().strings[garageKey]);
  });

  it('a key a locale has wins; a key it lacks falls back to English', () => {
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const base = getPackEntry().pack;
    const pack = { ...base, strings: { ...base.strings, de: { 'x.both': 'Beide' }, en: { ...base.strings.en, 'x.both': 'Both', 'x.only.en': 'Only {lab}' } } };
    setI18nContext(pack, null);
    setCurrentLocale('de' as Locale);
    expect(t('x.both')).toBe('Beide');
    expect(t('x.only.en', { lab: 'Ay' })).toBe('Only Ay');
    setCurrentLocale('en');
    expect(t('x.both')).toBe('Both');
  });
});
