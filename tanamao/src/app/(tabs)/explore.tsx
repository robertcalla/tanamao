import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { CategoryCard } from '@/components/catalog/category-card';
import { ProfessionalCard } from '@/components/catalog/professional-card';
import { ThemedText } from '@/components/themed-text';
import { Screen } from '@/components/ui/screen';
import { SearchBar } from '@/components/ui/search-bar';
import { SectionHeader } from '@/components/ui/section-header';
import { Spacing } from '@/constants/theme';
import { searchProfessionals } from '@/features/catalog/api';
import { useCategories } from '@/features/catalog/hooks';
import type { Professional } from '@/features/catalog/types';

export default function ExploreScreen() {
  const router = useRouter();
  const { q } = useLocalSearchParams<{ q?: string }>();
  const [query, setQuery] = useState(q ?? '');
  const [results, setResults] = useState<Professional[]>([]);
  const [searching, setSearching] = useState(false);
  const categories = useCategories();

  const trimmed = query.trim();

  useEffect(() => {
    if (!trimmed) {
      setResults([]);
      return;
    }
    let active = true;
    setSearching(true);
    searchProfessionals(trimmed).then((data) => {
      if (active) {
        setResults(data);
        setSearching(false);
      }
    });
    return () => {
      active = false;
    };
  }, [trimmed]);

  return (
    <Screen scroll>
      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.title}>
          Explorar
        </ThemedText>
      </View>

      <SearchBar value={query} onChangeText={setQuery} />

      {trimmed ? (
        <View style={styles.section}>
          <SectionHeader title={`Resultados para “${trimmed}”`} />
          {searching ? (
            <ActivityIndicator />
          ) : results.length === 0 ? (
            <ThemedText type="small" themeColor="textSecondary">
              Nenhum profissional encontrado. Tente outro termo.
            </ThemedText>
          ) : (
            <View style={styles.list}>
              {results.map((pro) => (
                <ProfessionalCard
                  key={pro.id}
                  professional={pro}
                  onPress={() => router.push(`/professional/${pro.id}`)}
                />
              ))}
            </View>
          )}
        </View>
      ) : (
        <View style={styles.section}>
          <SectionHeader title="Todas as categorias" />
          {categories.loading ? (
            <ActivityIndicator />
          ) : (
            <View style={styles.grid}>
              {categories.data.map((category) => (
                <View key={category.slug} style={styles.gridItem}>
                  <CategoryCard
                    category={category}
                    onPress={() => router.push(`/category/${category.slug}`)}
                  />
                </View>
              ))}
            </View>
          )}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: Spacing.three, marginBottom: Spacing.three },
  title: { fontSize: 28, lineHeight: 34 },
  section: { marginTop: Spacing.four },
  list: { gap: Spacing.three },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -Spacing.one },
  gridItem: { width: '33.3333%', padding: Spacing.one },
});
