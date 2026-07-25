import { categories, professionals } from './data';
import type { Category, Professional } from './types';

/**
 * Camada de acesso a dados do catálogo.
 *
 * Hoje resolve a partir de dados mockados, simulando latência de rede.
 * Quando o back-end existir, basta substituir o corpo destas funções por
 * chamadas HTTP (ex.: `httpClient.get('/categories')`) — a assinatura
 * pública e os hooks que as consomem permanecem idênticos.
 */

const NETWORK_DELAY_MS = 350;

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), NETWORK_DELAY_MS));
}

export function getCategories(): Promise<Category[]> {
  return delay(categories);
}

export function getCategory(slug: string): Promise<Category | undefined> {
  return delay(categories.find((category) => category.slug === slug));
}

export function getProfessionals(categorySlug?: string): Promise<Professional[]> {
  const list = categorySlug
    ? professionals.filter((pro) => pro.categorySlug === categorySlug)
    : professionals;
  return delay(list);
}

export function getProfessional(id: string): Promise<Professional | undefined> {
  return delay(professionals.find((pro) => pro.id === id));
}

export function getFeaturedProfessionals(): Promise<Professional[]> {
  const featured = [...professionals]
    .filter((pro) => pro.available)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);
  return delay(featured);
}

export function searchProfessionals(query: string): Promise<Professional[]> {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return delay([]);

  const matchedCategorySlugs = categories
    .filter((category) => category.name.toLowerCase().includes(normalized))
    .map((category) => category.slug);

  const results = professionals.filter(
    (pro) =>
      pro.name.toLowerCase().includes(normalized) ||
      pro.headline.toLowerCase().includes(normalized) ||
      matchedCategorySlugs.includes(pro.categorySlug),
  );
  return delay(results);
}
