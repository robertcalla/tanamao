import type { Professional, ServiceItem } from '@/features/catalog/types';

export type OrderStatus = 'pending' | 'accepted' | 'on_the_way' | 'completed' | 'cancelled';

export type Order = {
  id: string;
  professional: Professional;
  service: ServiceItem;
  address: string;
  notes?: string;
  status: OrderStatus;
  /** ISO string do momento da solicitação. */
  createdAt: string;
};

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pending: 'Aguardando confirmação',
  accepted: 'Aceito',
  on_the_way: 'A caminho',
  completed: 'Concluído',
  cancelled: 'Cancelado',
};
