/** Ethiopian Birr: amounts are stored in minor units (1 ETB = 100). */
export function formatEtbFromMinor(minor: number): string {
  const birr = minor / 100;
  return new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    minimumFractionDigits: 0,
    maximumFractionDigits: minor % 100 === 0 ? 0 : 2,
  }).format(birr);
}
