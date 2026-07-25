import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { ProfessionalCard } from '@/components/catalog/professional-card';
import { ThemedText } from '@/components/themed-text';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { getCategory } from '@/features/catalog/api';
import { useProfessionalsByCategory } from '@/features/catalog/hooks';
import type { Category } from '@/features/catalog/types';

export default function CategoryScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { data: professionals, loading } = useProfessionalsByCategory(slug);
  const [category, setCategory] = useState<Category | undefined>();

  useEffect(() => {
    getCategory(slug).then(setCategory);
  }, [slug]);

  return (
    <Screen scroll>
      <Stack.Screen options={{ title: category?.name ?? 'Categoria' }} />

      {category && (
        <View style={styles.header}>
          <ThemedText style={styles.emoji}>{category.emoji}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.description}>
            {category.description}
          </ThemedText>
        </View>
      )}

      {loading ? (
        <ActivityIndicator style={styles.loader} />
      ) : professionals.length === 0 ? (
        <ThemedText type="small" themeColor="textSecondary">
          Nenhum profissional disponível nesta categoria no momento.
        </ThemedText>
      ) : (
        <View style={styles.list}>
          <ThemedText type="small" themeColor="textSecondary">
            {professionals.length} profissional(is) encontrado(s)
          </ThemedText>
          {professionals.map((pro) => (
            <ProfessionalCard
              key={pro.id}
              professional={pro}
              onPress={() => router.push(`/professional/${pro.id}`)}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', gap: Spacing.two, paddingVertical: Spacing.four },
  emoji: { fontSize: 48 },
  description: { textAlign: 'center' },
  loader: { marginTop: Spacing.five },
  list: { gap: Spacing.three, marginTop: Spacing.two },
});
