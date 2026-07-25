import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Rating } from '@/components/ui/rating';
import { Screen } from '@/components/ui/screen';
import { Radius, Spacing } from '@/constants/theme';
import { useProfessional } from '@/features/catalog/hooks';
import { formatCurrency, formatDistance, formatEta } from '@/lib/format';

export default function ProfessionalScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: pro, loading } = useProfessional(id);

  if (loading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator />
        </View>
      </Screen>
    );
  }

  if (!pro) {
    return (
      <Screen>
        <View style={styles.center}>
          <ThemedText type="smallBold">Profissional não encontrado.</ThemedText>
        </View>
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <Stack.Screen options={{ title: pro.name }} />

      <View style={styles.heroRow}>
        <View style={styles.avatar}>
          <ThemedText style={styles.avatarEmoji}>{pro.avatar}</ThemedText>
        </View>
        <View style={styles.heroInfo}>
          <View style={styles.nameRow}>
            <ThemedText type="subtitle" style={styles.name}>
              {pro.name}
            </ThemedText>
            {pro.verified && <Badge label="✓ Verificado" />}
          </View>
          <ThemedText type="small" themeColor="textSecondary">
            {pro.headline}
          </ThemedText>
          <Rating value={pro.rating} reviewsCount={pro.reviewsCount} />
        </View>
      </View>

      <View style={styles.statsRow}>
        <Stat label="Distância" value={formatDistance(pro.distanceKm)} />
        <Stat label="Chegada" value={formatEta(pro.etaMinutes)} />
        <Stat label="A partir de" value={formatCurrency(pro.priceFrom)} />
      </View>

      <Card style={styles.section}>
        <ThemedText type="smallBold">Sobre</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {pro.bio}
        </ThemedText>
      </Card>

      <View style={styles.section}>
        <ThemedText type="smallBold" style={styles.servicesTitle}>
          Serviços oferecidos
        </ThemedText>
        <View style={styles.servicesList}>
          {pro.services.map((service) => (
            <Card key={service.id} style={styles.serviceItem}>
              <ThemedText type="small" style={styles.serviceName}>
                {service.name}
              </ThemedText>
              <ThemedText type="smallBold" themeColor="primary">
                {formatCurrency(service.price)}
              </ThemedText>
            </Card>
          ))}
        </View>
      </View>

      <Button
        title={pro.available ? 'Solicitar serviço' : 'Profissional indisponível'}
        disabled={!pro.available}
        onPress={() => router.push(`/request/${pro.id}`)}
        style={styles.cta}
      />
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <ThemedText type="smallBold">{value}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  heroRow: { flexDirection: 'row', gap: Spacing.three, paddingVertical: Spacing.four },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 48 },
  heroInfo: { flex: 1, gap: Spacing.half, justifyContent: 'center' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, flexWrap: 'wrap' },
  name: { fontSize: 24, lineHeight: 30 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.two },
  stat: { flex: 1, alignItems: 'center', gap: Spacing.half },
  section: { marginTop: Spacing.four, gap: Spacing.two },
  servicesTitle: { fontSize: 16 },
  servicesList: { gap: Spacing.two },
  serviceItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  serviceName: { flex: 1 },
  cta: { marginTop: Spacing.five, marginBottom: Spacing.four },
});
