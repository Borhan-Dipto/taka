import { groupSouthAsian } from "./grouping";
import { toBanglaDigits } from "./digits";
import type { FormatTakaOptions } from "./types";

/**
 * Formats a taka amount the way a Bangladeshi invoice or receipt would show it: the ৳ symbol,
 * South Asian (lakh/crore) digit grouping rather than thousands grouping, and a fixed number of
 * decimal (poisha) places.
 *
 *   formatTaka(1234567.5)                       -> "৳12,34,567.50"
 *   formatTaka(500)                              -> "৳500.00"
 *   formatTaka(-250.5)                           -> "-৳250.50"
 *   formatTaka(1500, { decimals: 0 })            -> "৳1,500"
 *   formatTaka(1500, { symbol: false })          -> "1,500.00"
 *   formatTaka(1500, { banglaDigits: true })     -> "৳১,৫০০.০০"
 *
 * `amount` must be a finite number — `NaN` and `Infinity` throw, since there is no sensible taka
 * amount to show for either. Rounding to `decimals` places uses `Number.prototype.toFixed`, which
 * is exact for the amounts an invoice actually deals with (at most a few crore, at most 2 decimal
 * places); it is not appropriate for arbitrary-precision bookkeeping.
 */
export function formatTaka(amount: number, options: FormatTakaOptions = {}): string {
  if (!Number.isFinite(amount)) {
    throw new RangeError(`formatTaka: amount must be a finite number, got ${amount}`);
  }

  const { symbol = true, decimals = 2, banglaDigits = false } = options;

  const isNegative = amount < 0;
  const fixed = Math.abs(amount).toFixed(decimals);
  const [integerPart, decimalPart] = fixed.split(".");
  const grouped = groupSouthAsian(integerPart ?? "0");
  const numberPart = decimalPart ? `${grouped}.${decimalPart}` : grouped;

  let result = numberPart;
  if (symbol) result = `৳${result}`;
  if (isNegative) result = `-${result}`;
  if (banglaDigits) result = toBanglaDigits(result);

  return result;
}
