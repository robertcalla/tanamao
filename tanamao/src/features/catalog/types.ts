/** Modelos de domínio do catálogo de serviços. */

export type Category = {
  slug: string;
  name: string;
  emoji: string;
  /** Cor de destaque usada no card da categoria. */
  tint: string;
  description: string;
};

export type ServiceItem = {
  id: string;
  name: string;
  /** Preço base em reais (a partir de). */
  price: number;
};

export type Professional = {
  id: string;
  name: string;
  /** Emoji usado como avatar enquanto não há foto real. */
  avatar: string;
  categorySlug: string;
  /** Resumo da especialidade exibido nos cards. */
  headline: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  distanceKm: number;
  /** Tempo estimado de chegada, em minutos. */
  etaMinutes: number;
  /** Preço inicial em reais. */
  priceFrom: number;
  verified: boolean;
  available: boolean;
  services: ServiceItem[];
};
