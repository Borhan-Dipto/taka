/**
 * Groups a string of digits (no sign, no decimal point — just the integer part) the way amounts
 * are written in Bangladesh (and across South Asia): the last 3 digits form one group, then every
 * 2 digits moving left form a group, separated by commas. This is "lakh/crore" grouping, not the
 * thousands-grouping (groups of 3) used for USD/EUR-style amounts:
 *
 *   groupSouthAsian("567")      -> "567"          (hundreds — too small to need a separator)
 *   groupSouthAsian("1234567")  -> "12,34,567"     (12 lakh 34 thousand 567)
 *   groupSouthAsian("100000")   -> "1,00,000"      (1 lakh)
 *   groupSouthAsian("10000000") -> "1,00,00,000"   (1 crore)
 *
 * `digits` must already be a plain non-negative integer string (e.g. the output of
 * `Math.trunc(x).toString()` with any leading "-" stripped by the caller) — this function does
 * not validate or parse, it only re-punctuates.
 */
export function groupSouthAsian(digits: string): string {
  if (digits.length <= 3) return digits;

  const lastThree = digits.slice(-3);
  let rest = digits.slice(0, -3);
  const groups: string[] = [];

  while (rest.length > 2) {
    groups.unshift(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  if (rest.length > 0) {
    groups.unshift(rest);
  }

  return [...groups, lastThree].join(",");
}
