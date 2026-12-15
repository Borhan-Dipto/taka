# taka

Format Bangladeshi taka (৳) amounts, and (soon) write them out in words — in Bangla and English —
the way a Bangladeshi invoice or receipt actually does it.

## The problem

Generic number-formatting libraries group digits in thousands (1,234,567) and spell numbers out
using million/billion. Bangladesh — like the rest of South Asia — groups and names numbers
differently: **hazar** (thousand), **lakh** (100,000), **crore** (10,000,000), written as
`12,34,567` not `1,234,567`. An invoice generator for a Bangladeshi shop needs that grouping, the
৳ symbol, Bangla digits and Bangla number words — and existing `Intl.NumberFormat` locales don't
cover it correctly for `bn-BD`. `taka` is a small, dependency-free library that does.

## What it does

- `formatTaka(amount, options?)` — formats a number as a taka string with correct South Asian
  (lakh/crore) digit grouping, the ৳ symbol, and a fixed number of decimal (poisha) places.
- `toBanglaDigits(text)` — converts the Western digits (0-9) in a string to Bangla numerals
  (০-৯), leaving everything else untouched.
- `groupSouthAsian(digits)` — the low-level digit-grouping function `formatTaka` is built on, for
  anyone who needs the grouping without the rest of the formatting.
- `amountInWordsEnglish(amount)` — spells out a taka amount in English words, lakh/crore-style
  (not million/billion), the way a Bangladeshi invoice or cheque would write it.
- `amountInWordsBangla()` — the same amount spelled out in Bangla words — planned, see
  [ROADMAP.md](./ROADMAP.md); not implemented yet.

## Install

```sh
npm install taka
```

*(Not published to npm yet — see the roadmap. Until then, install directly from GitHub:
`npm install Borhan-Dipto/taka`.)*

## Usage

```ts
import { formatTaka, toBanglaDigits, amountInWordsEnglish } from "taka";

formatTaka(1234567.5);                       // "৳12,34,567.50"
formatTaka(500);                             // "৳500.00"
formatTaka(100000);                          // "৳1,00,000.00"  (1 lakh)
formatTaka(10000000);                        // "৳1,00,00,000.00"  (1 crore)
formatTaka(-250.5);                          // "-৳250.50"
formatTaka(1500, { decimals: 0 });           // "৳1,500"
formatTaka(1500, { symbol: false });         // "1,500.00"
formatTaka(1500, { banglaDigits: true });    // "৳১,৫০০.০০"

toBanglaDigits("৳1,23,456.78");              // "৳১,২৩,৪৫৬.৭৮"

amountInWordsEnglish(1234567.89);
// "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven Taka and Eighty Nine Poisha"
amountInWordsEnglish(100000);                // "One Lakh Taka"
amountInWordsEnglish(-42.5);                 // "Minus Forty Two Taka and Fifty Poisha"
```

## Stack

Framework-free TypeScript, built with [tsup](https://tsup.egoist.dev/) to dual ESM/CJS output,
tested with [Vitest](https://vitest.dev/). No runtime dependencies.

## Privacy

`taka` is pure functions — numbers and strings in, strings out. It makes no network calls, reads
no files, and has no dependency that could. Nothing you pass to it ever leaves the process it
runs in.

## Status

Early — see [ROADMAP.md](./ROADMAP.md) for what's built and what's next, and
[CHANGELOG.md](./CHANGELOG.md) for a day-by-day history.
