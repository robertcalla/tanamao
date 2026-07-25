import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';

type ScreenProps = {
  children: ReactNode;
  /** Quando true, envolve o conteúdo num ScrollView. */
  scroll?: boolean;
  /** Padding horizontal padrão nas laterais. */
  padded?: boolean;
  contentStyle?: object;
};

/**
 * Container base de tela: aplica background do tema, safe area e centraliza o
 * conteúdo num bloco de largura máxima (essencial para a versão web não esticar
 * em telas grandes).
 */
export function Screen({ children, scroll = false, padded = true, contentStyle }: ScreenProps) {
  const inner = (
    <View style={[styles.centered, padded && styles.padded, contentStyle]}>
      <View style={styles.constrained}>{children}</View>
    </View>
  );

  return (
    <ThemedView style={styles.flex}>
      <SafeAreaView style={styles.flex} edges={['top']}>
        {scroll ? (
          <ScrollView
            style={styles.flex}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={Platform.OS === 'web'}>
            {inner}
          </ScrollView>
        ) : (
          inner
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  centered: { flex: 1, alignItems: 'center', width: '100%' },
  padded: { paddingHorizontal: Spacing.three },
  constrained: { width: '100%', maxWidth: MaxContentWidth, flex: 1 },
});
