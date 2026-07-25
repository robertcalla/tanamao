import { Platform, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Brand, Spacing } from '@/constants/theme';
import { useBooking } from '@/features/booking/store';

const MENU_ITEMS = [
  { emoji: '📍', label: 'Endereços salvos' },
  { emoji: '💳', label: 'Formas de pagamento' },
  { emoji: '⭐', label: 'Minhas avaliações' },
  { emoji: '🔔', label: 'Notificações' },
  { emoji: '❓', label: 'Ajuda e suporte' },
];

export default function ProfileScreen() {
  const { orders } = useBooking();

  return (
    <Screen scroll>
      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.title}>
          Perfil
        </ThemedText>
      </View>

      <Card style={styles.userCard}>
        <View style={styles.avatar}>
          <ThemedText style={styles.avatarEmoji}>🙂</ThemedText>
        </View>
        <View style={styles.userInfo}>
          <ThemedText type="smallBold" style={styles.userName}>
            Visitante
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {orders.length} pedido(s) realizados
          </ThemedText>
        </View>
      </Card>

      <View style={styles.menu}>
        {MENU_ITEMS.map((item) => (
          <Card key={item.label} style={styles.menuItem}>
            <ThemedText style={styles.menuEmoji}>{item.emoji}</ThemedText>
            <ThemedText type="small" style={styles.menuLabel}>
              {item.label}
            </ThemedText>
            <ThemedText themeColor="textSecondary">›</ThemedText>
          </Card>
        ))}
      </View>

      <ThemedText type="small" themeColor="textSecondary" style={styles.footer}>
        {Brand.name} • {Platform.OS} • v1.0.0
      </ThemedText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: Spacing.three, marginBottom: Spacing.three },
  title: { fontSize: 28, lineHeight: 34 },
  userCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 36 },
  userInfo: { flex: 1, gap: Spacing.half },
  userName: { fontSize: 18 },
  menu: { gap: Spacing.two, marginTop: Spacing.four },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  menuEmoji: { fontSize: 20 },
  menuLabel: { flex: 1 },
  footer: { textAlign: 'center', marginTop: Spacing.five },
});
