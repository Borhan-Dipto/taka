export interface FormatTakaOptions {
  /** Show the ৳ currency symbol in front of the number. Default: true. */
  symbol?: boolean;
  /** How many decimal (poisha) digits to show. Default: 2. */
  decimals?: 0 | 2;
  /** Render every digit as a Bangla numeral (০-৯) instead of Western (0-9). Default: false. */
  banglaDigits?: boolean;
}
