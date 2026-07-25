/** Formatadores puros e independentes de plataforma. */

/** Formata um valor em reais como "R$ 80,00". */
export function formatCurrency(value: number): string {
  return `R$ ${value.toFixed(2).replace('.', ',')}`;
}

/** Formata distância em km como "1,2 km" ou "800 m". */
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1).replace('.', ',')} km`;
}

/** Formata tempo estimado de chegada como "~20 min". */
export function formatEta(minutes: number): string {
  return `~${minutes} min`;
}

/** Formata um ISO date como "16/06/2026 às 14:30". */
export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${day}/${month}/${year} às ${hours}:${minutes}`;
}
