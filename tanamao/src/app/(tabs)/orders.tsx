import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { useBooking } from '@/features/booking/store';
import { ORDER_STATUS_LABEL, type OrderStatus } from '@/features/booking/types';
import { formatCurrency, formatDateTime } from '@/lib/format';

const STATUS_TONE: Record<OrderStatus, 'primaryMuted' | 'backgroundSelected'> = {
  pending: 'primaryMuted',
  accepted: 'primaryMuted',
  on_the_way: 'primaryMuted',
  completed: 'backgroundSelected',
  cancelled: 'backgroundSelected',
};

export default function OrdersScreen() {
  const router = useRouter();
  const { orders, cancelOrder } = useBooking();

  return (
    <Screen scroll>
      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.title}>
          Meus pedidos
        </ThemedText>
      </View>

      {orders.length === 0 ? (
        <View style={styles.empty}>
          <ThemedText style={styles.emptyEmoji}>🧾</ThemedText>
          <ThemedText type="smallBold">Você ainda não solicitou serviços</ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.emptyText}>
            Encontre um profissional e faça seu primeiro pedido.
          </ThemedText>
          <Button title="Explorar profissionais" onPress={() => router.push('/explore')} />
        </View>
      ) : (
        <View style={styles.list}>
          {orders.map((order) => (
            <Card key={order.id} style={styles.orderCard}>
              <View style={styles.orderTop}>
                <ThemedText style={styles.avatar}>{order.professional.avatar}</ThemedText>
                <View style={styles.orderInfo}>
                  <ThemedText type="smallBold">{order.professional.name}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {order.service.name}
                  </ThemedText>
                </View>
                <Badge label={ORDER_STATUS_LABEL[order.status]} tone={STATUS_TONE[order.status]} />
              </View>

              <View style={styles.orderMeta}>
                <ThemedText type="small" themeColor="textSecondary">
                  {formatDateTime(order.createdAt)}
                </ThemedText>
                <ThemedText type="smallBold" themeColor="primary">
                  {formatCurrency(order.service.price)}
                </ThemedText>
              </View>

              {(order.status === 'pending' || order.status === 'accepted') && (
                <Button
                  title="Cancelar pedido"
                  variant="ghost"
                  onPress={() => cancelOrder(order.id)}
                />
              )}
            </Card>
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: Spacing.three, marginBottom: Spacing.three },
  title: { fontSize: 28, lineHeight: 34 },
  empty: { alignItems: 'center', gap: Spacing.two, paddingTop: Spacing.six },
  emptyEmoji: { fontSize: 48 },
  emptyText: { textAlign: 'center', marginBottom: Spacing.three },
  list: { gap: Spacing.three },
  orderCard: { gap: Spacing.three },
  orderTop: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  avatar: { fontSize: 32 },
  orderInfo: { flex: 1, gap: Spacing.half },
  orderMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
