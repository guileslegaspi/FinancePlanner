
export function toCentavos(pesos: number): number {
  return Math.round(pesos * 100);
}

export function toPesos(centavos: number): number {
  return centavos / 100;
}

export function formatCurrency(centavos: number): string {
  const pesos = toPesos(centavos);

  const formatted = new Intl.NumberFormat('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(pesos);

  return `₱ ${formatted}`;
}
