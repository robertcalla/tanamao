import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import type { Professional, ServiceItem } from '@/features/catalog/types';
import type { Order } from './types';

/**
 * Store de pedidos baseado em Context. Mantém o histórico de solicitações em
 * memória (reseta ao recarregar). Para persistir, envolva `createOrder` com
 * expo-secure-store/AsyncStorage; para sincronizar com o back-end, troque por
 * uma mutation. A API pública (`useBooking`) não mudaria.
 */

type CreateOrderInput = {
  professional: Professional;
  service: ServiceItem;
  address: string;
  notes?: string;
};

type BookingContextValue = {
  orders: Order[];
  createOrder: (input: CreateOrderInput) => Order;
  cancelOrder: (id: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

let orderSeq = 0;
function nextOrderId() {
  orderSeq += 1;
  return `ord-${Date.now()}-${orderSeq}`;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  const createOrder = useCallback((input: CreateOrderInput): Order => {
    const order: Order = {
      id: nextOrderId(),
      professional: input.professional,
      service: input.service,
      address: input.address,
      notes: input.notes,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  }, []);

  const cancelOrder = useCallback((id: string) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status: 'cancelled' } : order)),
    );
  }, []);

  const value = useMemo(
    () => ({ orders, createOrder, cancelOrder }),
    [orders, createOrder, cancelOrder],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking deve ser usado dentro de <BookingProvider>.');
  }
  return context;
}
