/**
 * Converts the Western (ASCII) digits 0-9 found anywhere in `input` to their Bangla numeral
 * equivalents (০-৯), leaving every other character — commas, a decimal point, a minus sign, the
 * ৳ symbol, spaces, words — untouched. Used by `formatTaka` (banglaDigits option) and by the
 * Bangla number-to-words function for any digit that slips through unconverted (there normally
 * shouldn't be any, since word output has no digits, but this keeps the two consistent).
 */
const WESTERN_TO_BANGLA_DIGITS: Record<string, string> = {
  "0": "০",
  "1": "১",
  "2": "২",
  "3": "৩",
  "4": "৪",
  "5": "৫",
  "6": "৬",
  "7": "৭",
  "8": "৮",
  "9": "৯",
};

export function toBanglaDigits(input: string): string {
  return input.replace(/[0-9]/g, (digit) => WESTERN_TO_BANGLA_DIGITS[digit] ?? digit);
}
