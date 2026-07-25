import type { ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type CardProps = {
  children: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
};

/**
 * Card de superfície. Sombra cross-platform: `boxShadow` (web) e
 * `elevation` (Android) — evita o mismatch clássico de sombras do RN Web.
 */
export function Card({ children, onPress, style }: CardProps) {
  const theme = useTheme();
  const surface: ViewStyle = {
    backgroundColor: theme.backgroundElement,
    borderColor: theme.border,
  };

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.card,
          surface,
          shadow,
          pressed && styles.pressed,
          style,
        ]}>
        {children}
      </Pressable>
    );
  }

  return <View style={[styles.card, surface, shadow, style]}>{children}</View>;
}

const shadow = Platform.select<ViewStyle>({
  web: { boxShadow: '0 1px 3px rgba(0,0,0,0.08)' } as ViewStyle,
  android: { elevation: 2 },
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  default: {},
});

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
  },
  pressed: { opacity: 0.85 },
});
