import { describe, expect, it } from "vitest";
import { amountInWordsEnglish, MAX_SPELLABLE_AMOUNT } from "./words-en";

describe("amountInWordsEnglish", () => {
  it("spells out zero", () => {
    expect(amountInWordsEnglish(0)).toBe("Zero Taka");
  });

  it("spells out a plain small amount", () => {
    expect(amountInWordsEnglish(500)).toBe("Five Hundred Taka");
  });

  it("spells out a number under 20 without a tens word", () => {
    expect(amountInWordsEnglish(7)).toBe("Seven Taka");
    expect(amountInWordsEnglish(17)).toBe("Seventeen Taka");
  });

  it("spells out a two-digit number with a tens word", () => {
    expect(amountInWordsEnglish(42)).toBe("Forty Two Taka");
    expect(amountInWordsEnglish(90)).toBe("Ninety Taka");
  });

  it("spells out a hundreds amount with no remainder", () => {
    expect(amountInWordsEnglish(300)).toBe("Three Hundred Taka");
  });

  it("spells out the full worked example from the README", () => {
    expect(amountInWordsEnglish(1234567.89)).toBe(
      "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven Taka and Eighty Nine Poisha",
    );
  });

  it("spells out exactly 1 thousand", () => {
    expect(amountInWordsEnglish(1000)).toBe("One Thousand Taka");
  });

  it("spells out exactly 1 lakh", () => {
    expect(amountInWordsEnglish(100000)).toBe("One Lakh Taka");
  });

  it("spells out exactly 1 crore", () => {
    expect(amountInWordsEnglish(10000000)).toBe("One Crore Taka");
  });

  it("skips a zero group in the middle (lakh present, thousand absent)", () => {
    expect(amountInWordsEnglish(100100)).toBe("One Lakh One Hundred Taka");
  });

  it("adds the poisha phrase only when poisha is non-zero", () => {
    expect(amountInWordsEnglish(100.5)).toBe("One Hundred Taka and Fifty Poisha");
    expect(amountInWordsEnglish(100.0)).toBe("One Hundred Taka");
  });

  it("rounds poisha to 2 decimal places", () => {
    expect(amountInWordsEnglish(10.005)).toBe("Ten Taka and One Poisha");
  });

  it("handles a poisha-only amount with a zero integer part", () => {
    expect(amountInWordsEnglish(0.25)).toBe("Zero Taka and Twenty Five Poisha");
  });

  it("prefixes negative amounts with Minus", () => {
    expect(amountInWordsEnglish(-42.5)).toBe("Minus Forty Two Taka and Fifty Poisha");
    expect(amountInWordsEnglish(-100)).toBe("Minus One Hundred Taka");
  });

  it("spells out a large multi-crore amount", () => {
    expect(amountInWordsEnglish(123456789)).toBe(
      "Twelve Crore Thirty Four Lakh Fifty Six Thousand Seven Hundred Eighty Nine Taka",
    );
  });

  it("throws for a non-finite amount", () => {
    expect(() => amountInWordsEnglish(NaN)).toThrow(RangeError);
    expect(() => amountInWordsEnglish(Infinity)).toThrow(RangeError);
  });

  it("throws for an amount beyond MAX_SPELLABLE_AMOUNT", () => {
    expect(() => amountInWordsEnglish(MAX_SPELLABLE_AMOUNT + 1)).toThrow(RangeError);
  });

  it("does not throw for exactly MAX_SPELLABLE_AMOUNT", () => {
    expect(() => amountInWordsEnglish(MAX_SPELLABLE_AMOUNT)).not.toThrow();
  });
});
