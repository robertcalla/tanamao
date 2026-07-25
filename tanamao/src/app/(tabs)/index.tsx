import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { CategoryCard } from '@/components/catalog/category-card';
import { ProfessionalCard } from '@/components/catalog/professional-card';
import { ThemedText } from '@/components/themed-text';
import { Screen } from '@/components/ui/screen';
import { SearchBar } from '@/components/ui/search-bar';
import { SectionHeader } from '@/components/ui/section-header';
import { Brand, Spacing } from '@/constants/theme';
import { useCategories, useFeaturedProfessionals } from '@/features/catalog/hooks';

export default function HomeScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const categories = useCategories();
  const featured = useFeaturedProfessionals();

  function submitSearch() {
    if (query.trim()) {
      router.push({ pathname: '/explore', params: { q: query.trim() } });
    }
  }

  return (
    <Screen scroll>
      <View style={styles.header}>
        <ThemedText type="small" themeColor="textSecondary">
          Olá! O que você precisa hoje?
        </ThemedText>
        <ThemedText type="subtitle" style={styles.brand}>
          {Brand.name}
        </ThemedText>
      </View>

      <SearchBar value={query} onChangeText={setQuery} onSubmit={submitSearch} />

      <View style={styles.section}>
        <SectionHeader title="Categorias" subtitle="Escolha o tipo de profissional" />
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

      <View style={styles.section}>
        <SectionHeader title="Mais bem avaliados" subtitle="Profissionais disponíveis agora" />
        {featured.loading ? (
          <ActivityIndicator />
        ) : (
          <View style={styles.list}>
            {featured.data.map((pro) => (
              <ProfessionalCard
                key={pro.id}
                professional={pro}
                onPress={() => router.push(`/professional/${pro.id}`)}
              />
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: Spacing.half, paddingTop: Spacing.three, marginBottom: Spacing.three },
  brand: { fontSize: 28, lineHeight: 34 },
  section: { marginTop: Spacing.four },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -Spacing.one },
  gridItem: { width: '25%', padding: Spacing.one },
  list: { gap: Spacing.three },
});
