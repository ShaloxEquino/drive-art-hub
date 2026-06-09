// All product base prices are stored in USD. The site displays BDT.
export const USD_TO_BDT = 110;

// Format a BDT amount with the "BDT" suffix (no taka symbol).
export function bdt(amountBdt: number): string {
  return `${Math.round(amountBdt).toLocaleString("en-IN")} BDT`;
}

export function bdtFromUsd(usd: number): string {
  return bdt(usd * USD_TO_BDT);
}

export type Orientation = "portrait" | "landscape";

// Absolute size pricing applies to every product (overrides base price).
export const SIZES = [
  { id: "small", label: 'Small · 12" × 18"', orientation: "portrait" as Orientation, framed: false, price: 499 },
  { id: "medium", label: 'Medium · 18" × 24"', orientation: "portrait" as Orientation, framed: true, price: 799 },
  { id: "large", label: 'Large · 24" × 36"', orientation: "landscape" as Orientation, framed: false, price: 1199 },
] as const;

export type SizeId = (typeof SIZES)[number]["id"];
