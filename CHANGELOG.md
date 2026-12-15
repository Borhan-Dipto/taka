# Changelog

## 2026-12-15
- Project scaffolded: TypeScript library tooling (tsup dual ESM/CJS build, ESLint flat config,
  Vitest, `tsc --noEmit`), CI workflow, MIT license, README and a phased ROADMAP.
- Core taka formatting (`formatTaka`): correct South Asian (lakh/crore) digit grouping — e.g.
  `৳12,34,567.50`, `৳1,00,000.00` for exactly 1 lakh, `৳1,00,00,000.00` for exactly 1 crore — the
  ৳ symbol, a fixed number of decimal (poisha) places, negative amounts, and optional Bangla-digit
  rendering (০-৯) via a reusable `toBanglaDigits` helper. Tests across the grouping helper, the
  digit-conversion helper and `formatTaka` itself cover amounts under 1000, exact lakh/crore
  boundaries, negative amounts, decimal rounding edge cases (`99.995` → `100.00`),
  zero, and combinations of all the format options. 28 unit tests in total. Lint, typecheck, test
  and build all pass.
- Number-to-words (`amountInWordsEnglish`): spells out a taka amount in English using South Asian
  (lakh/crore) naming rather than million/billion, e.g. `amountInWordsEnglish(1234567.89)` →
  "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven Taka and Eighty Nine Poisha". Handles
  zero, negative amounts ("Minus ..."), a poisha phrase only when poisha is actually non-zero
  after rounding to 2 decimals, and amounts up to just under 100 Kharab (`MAX_SPELLABLE_AMOUNT`,
  throws a clear error beyond that). 18 new unit tests, including the worked README example,
  every lakh/crore/thousand boundary, a middle group of zero ("One Lakh One Hundred Taka"), and
  poisha rounding. Lint, typecheck, test (52/52) and build all pass. Bangla word output
  (`amountInWordsBangla`) is next.
