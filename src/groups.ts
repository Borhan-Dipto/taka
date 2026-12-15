/**
 * Splits a plain non-negative integer digit string into South Asian place-value groups, from
 * least to most significant: index 0 is the "units" group (0-999, the last 3 digits), index 1 is
 * the thousands count (0-99, the next 2 digits), index 2 is the lakhs count (0-99), index 3 the
 * crores count, and so on — each later index another factor of 100 up, matching how
 * `groupSouthAsian` punctuates the same digits with commas (e.g. "12,34,567" groups into
 * [567, 34, 12]: 567 units, 34 thousand, 12 lakh).
 *
 * Used by the number-to-words functions, which need the numeric value of each group (to spell
 * out "Twelve" for the lakh group), not just where the commas go.
 */
export function groupsLowToHigh(digits: string): number[] {
  if (digits.length === 0) return [0];

  const groups: number[] = [];
  const unitsStr = digits.length > 3 ? digits.slice(-3) : digits;
  groups.push(Number.parseInt(unitsStr, 10));

  let rest = digits.length > 3 ? digits.slice(0, -3) : "";
  while (rest.length > 0) {
    const chunkStr = rest.length > 2 ? rest.slice(-2) : rest;
    groups.push(Number.parseInt(chunkStr, 10));
    rest = rest.length > 2 ? rest.slice(0, -2) : "";
  }

  return groups;
}
