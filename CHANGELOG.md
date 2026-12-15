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
