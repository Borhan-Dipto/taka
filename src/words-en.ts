import { groupsLowToHigh } from "./groups";
import { SOUTH_ASIAN_SCALE_NAMES } from "./scale-names";
import { underHundredGroup, underThousand } from "./number-words-en";

/** The largest whole-taka amount `amountInWordsEnglish` can spell out (just under 100 Kharab). */
export const MAX_SPELLABLE_AMOUNT = 10 ** (3 + 2 * (SOUTH_ASIAN_SCALE_NAMES.length - 1)) - 1;

function integerWords(digits: string): string {
  const groups = groupsLowToHigh(digits);
  if (groups.length > SOUTH_ASIAN_SCALE_NAMES.length) {
    throw new RangeError(
      `amountInWordsEnglish: amount is too large to spell out (supports up to ${MAX_SPELLABLE_AMOUNT.toLocaleString("en-US")})`,
    );
  }

  const parts: string[] = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const value = groups[i] ?? 0;
    if (value === 0) continue;
    const scale = SOUTH_ASIAN_SCALE_NAMES[i];
    const words = i === 0 ? underThousand(value) : underHundredGroup(value);
    parts.push(scale ? `${words} ${scale}` : words);
  }

  return parts.length > 0 ? parts.join(" ") : "Zero";
}

/**
 * Spells out a taka amount in English words, using South Asian (lakh/crore) naming rather than
 * thousand/million/billion — the way a Bangladeshi invoice or cheque would write it:
 *
 *   amountInWordsEnglish(1234567.89) -> "Twelve Lakh Thirty Four Thousand Five Hundred Sixty
 *                                        Seven Taka and Eighty Nine Poisha"
 *   amountInWordsEnglish(500)        -> "Five Hundred Taka"
 *   amountInWordsEnglish(0)          -> "Zero Taka"
 *   amountInWordsEnglish(-42.5)      -> "Minus Forty Two Taka and Fifty Poisha"
 *
 * The poisha phrase ("and ... Poisha") is only added when the amount has a non-zero poisha part
 * once rounded to 2 decimal places. Throws a `RangeError` for a non-finite amount, or one beyond
 * `MAX_SPELLABLE_AMOUNT` (just under 100 Kharab — far beyond any real invoice or payout amount).
 */
export function amountInWordsEnglish(amount: number): string {
  if (!Number.isFinite(amount)) {
    throw new RangeError(`amountInWordsEnglish: amount must be a finite number, got ${amount}`);
  }

  const isNegative = amount < 0;
  const fixed = Math.abs(amount).toFixed(2);
  const [integerPart = "0", decimalPart = "00"] = fixed.split(".");
  const poisha = Number.parseInt(decimalPart, 10);

  let result = `${integerWords(integerPart)} Taka`;
  if (poisha > 0) {
    result += ` and ${underHundredGroup(poisha)} Poisha`;
  }
  if (isNegative) {
    result = `Minus ${result}`;
  }

  return result;
}
