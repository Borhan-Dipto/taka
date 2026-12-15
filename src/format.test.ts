import { describe, expect, it } from "vitest";
import { formatTaka } from "./format";

describe("formatTaka", () => {
  it("formats a plain amount with symbol and 2 decimals by default", () => {
    expect(formatTaka(500)).toBe("৳500.00");
  });

  it("groups a multi-lakh amount with decimals", () => {
    expect(formatTaka(1234567.5)).toBe("৳12,34,567.50");
  });

  it("formats exactly 1 lakh", () => {
    expect(formatTaka(100000)).toBe("৳1,00,000.00");
  });

  it("formats exactly 1 crore", () => {
    expect(formatTaka(10000000)).toBe("৳1,00,00,000.00");
  });

  it("formats zero", () => {
    expect(formatTaka(0)).toBe("৳0.00");
  });

  it("formats a negative amount with the sign before the symbol", () => {
    expect(formatTaka(-250.5)).toBe("-৳250.50");
  });

  it("formats a negative amount under 1000 with no grouping needed", () => {
    expect(formatTaka(-42)).toBe("-৳42.00");
  });

  it("omits decimals when decimals: 0", () => {
    expect(formatTaka(1500, { decimals: 0 })).toBe("৳1,500");
  });

  it("rounds to the requested decimals", () => {
    expect(formatTaka(99.995, { decimals: 2 })).toBe("৳100.00");
    expect(formatTaka(10.004, { decimals: 2 })).toBe("৳10.00");
  });

  it("omits the symbol when symbol: false", () => {
    expect(formatTaka(1500, { symbol: false })).toBe("1,500.00");
  });

  it("renders Bangla digits when banglaDigits: true", () => {
    expect(formatTaka(1500, { banglaDigits: true })).toBe("৳১,৫০০.০০");
  });

  it("combines banglaDigits with a negative, symbol-less amount", () => {
    expect(formatTaka(-1234.5, { symbol: false, banglaDigits: true })).toBe("-১,২৩৪.৫০");
  });

  it("throws for NaN", () => {
    expect(() => formatTaka(NaN)).toThrow(RangeError);
  });

  it("throws for Infinity", () => {
    expect(() => formatTaka(Infinity)).toThrow(RangeError);
    expect(() => formatTaka(-Infinity)).toThrow(RangeError);
  });
});
