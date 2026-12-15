# Roadmap

taka is built in small, shippable steps — one item per working day. Each item must leave the
library building, linted and fully tested. Tick an item (`- [x]`) in the same commit that
completes it, and add a line to `CHANGELOG.md`.

Rules for every step:
- Real behaviour only: no filler commits, no placeholder features.
- Every function comes with tests.
- Nothing is marked "verified" without a real-world check where one applies (e.g. a native
  Bangla speaker confirming the word-form output reads naturally).
- "Done" for a shared library (see the owner's `portfolio-strategy.md`) means published to npm
  with a real README and tests, and genuinely imported by one of the SaaS apps in this portfolio
  (chalan, for amounts in words on invoices; possibly hisab too) — not just feature-complete.

## Phase 1 — Formatting
- [x] Core types and options (`FormatTakaOptions`: symbol, decimals, Bangla digits)
- [x] South Asian (lakh/crore) digit grouping (`groupSouthAsian`)
- [x] Bangla-digit conversion helper (`toBanglaDigits`), reusable across the library
- [x] `formatTaka()` — ৳ symbol, South Asian grouping, fixed decimal places, negative amounts,
      Bangla-digit rendering

## Phase 2 — Number to words
- [x] `amountInWordsEnglish()` — e.g. "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven
      Taka and Eighty Nine Poisha", using lakh/crore naming (not million/billion)
- [ ] `amountInWordsBangla()` — the same amount spelled out in Bangla words ("টাকা" / "পয়সা")
- [ ] Edge cases for Bangla words: zero, exactly one taka, no poisha, negative amounts,
      crore-plus amounts (English already covers all of these — see `words-en.test.ts`)

## Phase 3 — Launch
- [ ] Full README with every function's real usage examples (formatting is done; update again
      once number-to-words lands)
- [ ] CI green on a clean `npm ci` (already wired up; keep it passing as code is added)
- [ ] Publish to npm — **blocked: needs the owner's npm account/publish token**, not something
      this automation can do on its own
- [ ] Genuinely imported by chalan (invoice amounts in words) and/or hisab (amount formatting) —
      tracked and ticked from that consuming app's side once it happens, not here
