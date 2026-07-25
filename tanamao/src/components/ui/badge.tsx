import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type BadgeProps = {
  label: string;
  /** Cor de fundo do tema (default: primaryMuted). */
  tone?: ThemeColor;
  /** Cor do texto do tema (default: primary). */
  textColor?: ThemeColor;
};

export function Badge({ label, tone = 'primaryMuted', textColor = 'primary' }: BadgeProps) {
  const theme = useTheme();
  return (
    <View style={[styles.badge, { backgroundColor: theme[tone] }]}>
      <ThemedText type="smallBold" themeColor={textColor} style={styles.text}>
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
  },
  text: { fontSize: 12, lineHeight: 16 },
});
