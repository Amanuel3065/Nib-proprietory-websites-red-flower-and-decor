export const PACKAGING_KINDS = ["standard", "nova"] as const;
export type PackagingKind = (typeof PACKAGING_KINDS)[number];

export function cartLineId(productId: string, packaging: PackagingKind): string {
  return `${productId}::${packaging}`;
}

/** `priceCents` on Product = one Petite arrangement. Grand = 2× (larger statement piece). */
export function unitPriceForPackaging(basePetiteMinor: number, packaging: PackagingKind): number {
  return packaging === "nova" ? basePetiteMinor * 2 : basePetiteMinor;
}

/** @deprecated Prefer `arrangementLineSummary` for display — kept for any numeric logic. */
export function kgForOrderLine(unitPriceCents: number, baseHalfKgMinor: number, quantity: number): number {
  const isGrand = unitPriceCents === baseHalfKgMinor * 2;
  return quantity * (isGrand ? 1 : 0.5);
}

/** Admin + notifications: human tier label per line. */
export function arrangementLineSummary(
  unitPriceCents: number,
  basePetiteMinor: number,
  quantity: number,
): string {
  const isGrand = unitPriceCents === basePetiteMinor * 2;
  const tier = isGrand ? "Grand arrangement" : "Petite arrangement";
  return `×${quantity} · ${tier}`;
}
