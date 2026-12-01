import en from './en.json';
import tr from './tr.json';
import es from './es.json';
import pt from './pt.json';
import de from './de.json';
import fr from './fr.json';

/**
 * The pack's text per locale, English (complete, the base) first. Every other locale may lack
 * keys; the UI falls back to English per key. One line per registered UI locale
 * (src/ui/locale/registry.ts, docs/LOCALES.md).
 */
export const aiLabStrings: Record<string, Record<string, string>> = { en, tr, es, pt, de, fr };
