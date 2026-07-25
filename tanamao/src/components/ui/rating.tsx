import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

type RatingProps = {
  value: number;
  reviewsCount?: number;
};

export function Rating({ value, reviewsCount }: RatingProps) {
  return (
    <View style={styles.row}>
      <ThemedText type="smallBold" style={styles.star}>
        ⭐ {value.toFixed(1)}
      </ThemedText>
      {reviewsCount != null && (
        <ThemedText type="small" themeColor="textSecondary">
          ({reviewsCount})
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  star: { fontSize: 14 },
});
