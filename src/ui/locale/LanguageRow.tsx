import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';

import { useInsets } from '../hooks/useInsets';
import { t } from '../i18n';
import { colors, layer, radius, shape, spacing, touch, type, voice } from '../theme';
import { Text } from './Text';
import { cased } from './casing';
import { isLocale, readyLocales, type Locale } from './current';
import { setLocale, useLocale } from './store';

/**
 * The languages the picker offers: the ready ones (src/ui/locale/registry.ts), in registry
 * order. The active locale is kept in the list even when it is not ready (a `?lang=` preview
 * on web), so the picker always shows what is selected.
 */
export function pickerLocales(current: Locale): Locale[] {
  const ready = readyLocales();
  if (ready.includes(current) || !isLocale(current)) return ready;
  return [...ready, current];
}

/** One language in the settings row: its own-language name, a radio. */
function Option({ locale, active }: { locale: Locale; active: boolean }) {
  const name = t(`ui.locale.${locale}`);
  return (
    <Pressable
      onPress={() => setLocale(locale)}
      accessibilityRole="radio"
      accessibilityState={{ selected: active }}
      accessibilityLabel={name}
      testID={`locale-${locale}`}
      style={({ pressed }) => [styles.option, active && styles.optionActive, pressed && !active && styles.optionPressed]}
    >
      <Text style={[styles.optionText, active && styles.optionTextActive]} numberOfLines={1}>
        {name}
      </Text>
    </Pressable>
  );
}

/**
 * Language setting: a label and one choice per offered language, written in that language
 * (English, Türkçe, ...). The choices wrap onto more lines when the row is narrow, and the
 * whole group moves under the label when it does not fit beside it, so six or more languages
 * stay tappable in a settings panel at 667×375. The choice is saved and the visible text
 * changes at once (see LocaleRemount). Hidden while only one language is offered.
 */
export function LanguageRow({ style }: { style?: StyleProp<ViewStyle> }) {
  const locale = useLocale();
  const options = pickerLocales(locale);
  if (options.length < 2) return null;
  return (
    <View style={[styles.row, style]} testID="language-row">
      <Text style={styles.label}>{t('ui.locale.label')}</Text>
      <View style={styles.options} accessibilityRole="radiogroup" accessibilityLabel={t('ui.locale.label')}>
        {options.map((l) => (
          <Option key={l} locale={l} active={l === locale} />
        ))}
      </View>
    </View>
  );
}

/** Height of one language in the corner list. */
const CORNER_ITEM = touch;

/**
 * The start screen's language picker, in its top-left corner, placed inside the safe area by
 * itself (one element to mount): a small button with the active language's short code (EN,
 * TR, ...) that opens a list of the offered languages under it, in their own names. A tap
 * outside the list closes it; the list scrolls when the screen is too short for all of it.
 * `visible={false}` hides it (the start screen shows it on the first step only, where the
 * corner is free).
 */
export function LanguageToggle({ visible = true }: { visible?: boolean }) {
  const locale = useLocale();
  const insets = useInsets();
  const { height } = useWindowDimensions();
  const [open, setOpen] = useState(false);
  const options = pickerLocales(locale);
  if (!visible || options.length < 2) return null;
  const top = insets.top + spacing.xs;
  const left = insets.left + spacing.s;
  // Room under the button for the list; never negative or NaN (a zero height before layout).
  const room = Number.isFinite(height) ? height - top - CORNER_ITEM - insets.bottom - spacing.s : 0;
  const listMax = Math.max(CORNER_ITEM * 2, room);
  const choose = (l: Locale) => {
    setOpen(false);
    setLocale(l);
  };
  return (
    <>
      {open ? <Pressable style={[StyleSheet.absoluteFill, styles.backdrop]} onPress={() => setOpen(false)} accessibilityLabel={t('ui.sheet.close')} testID="language-toggle-outside" {...NOT_FOCUSABLE} /> : null}
      <View style={[styles.corner, { top, left }]} testID="language-toggle">
        <Pressable
          onPress={() => setOpen((o) => !o)}
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          accessibilityLabel={t('ui.locale.switchTo', { language: t(`ui.locale.${locale}`) })}
          hitSlop={6}
          testID="language-toggle-button"
          style={({ pressed }) => [styles.cornerButton, (pressed || open) && styles.optionPressed]}
        >
          <Text style={styles.shortText} numberOfLines={1}>
            {cased(styles.shortText, t(`ui.locale.short.${locale}`))}
          </Text>
        </Pressable>
        {open ? (
          <ScrollView style={[styles.list, { maxHeight: listMax }]} accessibilityRole="radiogroup" accessibilityLabel={t('ui.locale.label')} testID="language-toggle-list">
            {options.map((l) => {
              const active = l === locale;
              const name = t(`ui.locale.${l}`);
              return (
                <Pressable
                  key={l}
                  onPress={() => choose(l)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={name}
                  testID={`locale-${l}`}
                  style={({ pressed }) => [styles.listItem, active && styles.optionActive, pressed && !active && styles.optionPressed]}
                >
                  <Text style={[styles.optionText, active && styles.optionTextActive]} numberOfLines={1}>
                    {name}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        ) : null}
      </View>
    </>
  );
}

const NOT_FOCUSABLE = { accessible: false, focusable: false, tabIndex: -1 } as const;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', minHeight: touch, columnGap: spacing.m, rowGap: spacing.xs },
  label: { ...voice.bodyStrong, color: colors.text, fontSize: type.m, flexShrink: 1 },
  options: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', flexShrink: 1, gap: spacing.xs, marginLeft: 'auto' },
  option: {
    minHeight: touch,
    minWidth: 88,
    paddingHorizontal: spacing.m,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: shape.hairline,
    borderColor: colors.border,
    borderRadius: radius.s,
  },
  optionActive: { backgroundColor: colors.player, borderColor: colors.player },
  optionPressed: { backgroundColor: colors.raised },
  optionText: { ...voice.bodyStrong, color: colors.text, fontSize: type.s },
  optionTextActive: { color: colors.onPlayer },
  shortText: { ...voice.calmLabel, color: colors.dim, fontSize: type.xs },
  backdrop: { zIndex: layer.sheet - 1 },
  corner: { position: 'absolute', zIndex: layer.sheet - 1, alignItems: 'flex-start' },
  cornerButton: {
    minHeight: 28,
    minWidth: 36,
    paddingHorizontal: spacing.s,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: shape.hairline,
    borderColor: colors.border,
    borderRadius: radius.s,
    backgroundColor: colors.chrome,
  },
  list: {
    marginTop: spacing.xs,
    minWidth: 160,
    borderWidth: shape.hairline,
    borderColor: colors.border,
    borderRadius: radius.s,
    backgroundColor: colors.surface,
    flexGrow: 0,
  },
  listItem: { minHeight: CORNER_ITEM, paddingHorizontal: spacing.m, justifyContent: 'center' },
});
