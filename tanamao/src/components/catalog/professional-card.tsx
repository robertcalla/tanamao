import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Rating } from '@/components/ui/rating';
import { Radius, Spacing } from '@/constants/theme';
import type { Professional } from '@/features/catalog/types';
import { formatCurrency, formatDistance, formatEta } from '@/lib/format';

type ProfessionalCardProps = {
  professional: Professional;
  onPress: () => void;
};

export function ProfessionalCard({ professional, onPress }: ProfessionalCardProps) {
  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.avatar}>
        <ThemedText style={styles.avatarEmoji}>{professional.avatar}</ThemedText>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <ThemedText type="smallBold" numberOfLines={1} style={styles.name}>
            {professional.name}
          </ThemedText>
          {professional.verified && <Badge label="✓ Verificado" tone="primaryMuted" />}
        </View>

        <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
          {professional.headline}
        </ThemedText>

        <View style={styles.metaRow}>
          <Rating value={professional.rating} reviewsCount={professional.reviewsCount} />
          <ThemedText type="small" themeColor="textSecondary">
            {formatDistance(professional.distanceKm)} • {formatEta(professional.etaMinutes)}
          </ThemedText>
        </View>

        <View style={styles.footerRow}>
          <ThemedText type="smallBold" themeColor="primary">
            A partir de {formatCurrency(professional.priceFrom)}
          </ThemedText>
          <Badge
            label={professional.available ? 'Disponível' : 'Ocupado'}
            tone={professional.available ? 'primaryMuted' : 'backgroundSelected'}
            textColor={professional.available ? 'success' : 'textSecondary'}
          />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: Spacing.three },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 36 },
  body: { flex: 1, gap: Spacing.half },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  name: { flexShrink: 1 },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
    marginTop: Spacing.half,
    flexWrap: 'wrap',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
  },
});
