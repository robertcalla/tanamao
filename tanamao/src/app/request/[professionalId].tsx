import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Radius, Spacing } from '@/constants/theme';
import { useBooking } from '@/features/booking/store';
import { useProfessional } from '@/features/catalog/hooks';
import type { ServiceItem } from '@/features/catalog/types';
import { formatCurrency } from '@/lib/format';
import { useTheme } from '@/hooks/use-theme';

export default function RequestScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { professionalId } = useLocalSearchParams<{ professionalId: string }>();
  const { data: pro, loading } = useProfessional(professionalId);
  const { createOrder } = useBooking();

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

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

  const canSubmit = selectedService !== null && address.trim().length > 0;

  function handleConfirm() {
    if (!pro || !selectedService || !canSubmit) return;
    createOrder({ professional: pro, service: selectedService, address: address.trim(), notes });
    router.replace('/orders');
  }

  return (
    <Screen scroll>
      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.title}>
          Solicitar serviço
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          com {pro.name}
        </ThemedText>
      </View>

      <ThemedText type="smallBold" style={styles.label}>
        1. Escolha o serviço
      </ThemedText>
      <View style={styles.servicesList}>
        {pro.services.map((service) => {
          const selected = selectedService?.id === service.id;
          return (
            <Card
              key={service.id}
              onPress={() => setSelectedService(service)}
              style={{
                ...styles.serviceItem,
                borderColor: selected ? theme.primary : theme.border,
                borderWidth: selected ? 2 : StyleSheet.hairlineWidth,
              }}>
              <ThemedText type="small" style={styles.serviceName}>
                {selected ? '◉' : '○'} {service.name}
              </ThemedText>
              <ThemedText type="smallBold" themeColor="primary">
                {formatCurrency(service.price)}
              </ThemedText>
            </Card>
          );
        })}
      </View>

      <ThemedText type="smallBold" style={styles.label}>
        2. Endereço de atendimento
      </ThemedText>
      <TextInput
        value={address}
        onChangeText={setAddress}
        placeholder="Rua, número, bairro"
        placeholderTextColor={theme.textSecondary}
        style={[
          styles.input,
          { color: theme.text, backgroundColor: theme.backgroundElement, borderColor: theme.border },
        ]}
      />

      <ThemedText type="smallBold" style={styles.label}>
        3. Observações (opcional)
      </ThemedText>
      <TextInput
        value={notes}
        onChangeText={setNotes}
        placeholder="Detalhes que ajudem o profissional"
        placeholderTextColor={theme.textSecondary}
        multiline
        style={[
          styles.input,
          styles.textArea,
          { color: theme.text, backgroundColor: theme.backgroundElement, borderColor: theme.border },
        ]}
      />

      <Card style={styles.summary}>
        <View style={styles.summaryRow}>
          <ThemedText type="small" themeColor="textSecondary">
            Total estimado
          </ThemedText>
          <ThemedText type="smallBold" themeColor="primary" style={styles.total}>
            {selectedService ? formatCurrency(selectedService.price) : '—'}
          </ThemedText>
        </View>
      </Card>

      <Button
        title="Confirmar solicitação"
        disabled={!canSubmit}
        onPress={handleConfirm}
        style={styles.cta}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { paddingTop: Spacing.three, marginBottom: Spacing.three, gap: Spacing.half },
  title: { fontSize: 24, lineHeight: 30 },
  label: { fontSize: 16, marginTop: Spacing.four, marginBottom: Spacing.two },
  servicesList: { gap: Spacing.two },
  serviceItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  serviceName: { flex: 1 },
  input: {
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    fontSize: 16,
    minHeight: 48,
  },
  textArea: { minHeight: 88, textAlignVertical: 'top', paddingTop: Spacing.two },
  summary: { marginTop: Spacing.four },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  total: { fontSize: 18 },
  cta: { marginTop: Spacing.four, marginBottom: Spacing.four },
});
