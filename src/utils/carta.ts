const ars = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
  useGrouping: "always",
});

export const formatCartaPrice = (price: number) => ars.format(price);

export function cartaOrder<T extends { order?: number }>(items: readonly T[]) {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function cartaAvailable<T extends { available?: boolean; order?: number }>(items: readonly T[]) {
  return cartaOrder(items.filter(({ available }) => available !== false));
}
