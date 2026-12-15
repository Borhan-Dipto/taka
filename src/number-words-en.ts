const ONES = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
  "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
  "Seventeen", "Eighteen", "Nineteen",
];

const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

/** Spells out an integer from 0 to 99. */
function underHundred(n: number): string {
  if (n < 20) return ONES[n] ?? "";
  const tens = TENS[Math.floor(n / 10)] ?? "";
  const ones = n % 10;
  return ones === 0 ? tens : `${tens} ${ONES[ones]}`;
}

/** Spells out an integer from 0 to 999 — the shape of the "units" (last 3 digits) group. */
export function underThousand(n: number): string {
  const hundreds = Math.floor(n / 100);
  const remainder = n % 100;
  const parts: string[] = [];
  if (hundreds > 0) parts.push(`${ONES[hundreds]} Hundred`);
  if (remainder > 0) parts.push(underHundred(remainder));
  return parts.length > 0 ? parts.join(" ") : "Zero";
}

/**
 * Spells out a 2-digit South Asian place-value group (0-99) — used for every group above the
 * units group (thousand count, lakh count, crore count, ...), each of which is at most 99 by
 * construction (see `groupsLowToHigh`).
 */
export function underHundredGroup(n: number): string {
  return underHundred(n);
}
