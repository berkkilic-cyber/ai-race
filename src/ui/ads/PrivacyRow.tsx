import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { t } from '../i18n';
import { Text } from '../locale/Text';
import { colors, radius, shape, spacing, touch, type, voice } from '../theme';
import { usePrivacyOptions } from './privacyOptions';

/**
 * Settings row that reopens the ad consent form. Shown only to players who were asked for
 * consent (see privacyOptions.ts); everyone else never sees it.
 */
export function PrivacyRow({ style }: { style?: StyleProp<ViewStyle> }) {
  const open = usePrivacyOptions();
  if (!open) return null;
  return (
    <View style={[styles.row, style]} testID="privacy-row">
      <Text style={styles.label}>{t('ui.ads.privacy.label')}</Text>
      <Pressable
        onPress={() => void open().catch(() => undefined)}
        accessibilityRole="button"
        accessibilityLabel={t('ui.ads.privacy.label')}
        testID="privacy-change"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText} numberOfLines={1}>
          {t('ui.ads.privacy.change')}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', minHeight: touch, columnGap: spacing.m, rowGap: spacing.xs },
  label: { ...voice.bodyStrong, color: colors.text, fontSize: type.m, flexShrink: 1 },
  button: { minHeight: touch, minWidth: 88, paddingHorizontal: spacing.m, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderWidth: shape.hairline, borderColor: colors.border, borderRadius: radius.s },
  pressed: { opacity: 0.8 },
  buttonText: { color: colors.text, fontSize: type.s, fontWeight: '600' },
});
