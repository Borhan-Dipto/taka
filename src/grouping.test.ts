import { describe, expect, it } from "vitest";
import { groupSouthAsian } from "./grouping";

describe("groupSouthAsian", () => {
  it("leaves 3 digits or fewer ungrouped", () => {
    expect(groupSouthAsian("0")).toBe("0");
    expect(groupSouthAsian("7")).toBe("7");
    expect(groupSouthAsian("99")).toBe("99");
    expect(groupSouthAsian("567")).toBe("567");
  });

  it("groups 4-6 digits as thousands", () => {
    expect(groupSouthAsian("1000")).toBe("1,000");
    expect(groupSouthAsian("12345")).toBe("12,345");
    expect(groupSouthAsian("99999")).toBe("99,999");
  });

  it("groups exactly 1 lakh correctly", () => {
    expect(groupSouthAsian("100000")).toBe("1,00,000");
  });

  it("groups a multi-lakh amount correctly", () => {
    expect(groupSouthAsian("1234567")).toBe("12,34,567");
  });

  it("groups exactly 1 crore correctly", () => {
    expect(groupSouthAsian("10000000")).toBe("1,00,00,000");
  });

  it("groups a multi-crore amount correctly", () => {
    expect(groupSouthAsian("123456789")).toBe("12,34,56,789");
  });

  it("groups a very large amount (10 crore+) correctly", () => {
    expect(groupSouthAsian("1000000000")).toBe("1,00,00,00,000");
  });

  it("handles an empty string as itself", () => {
    expect(groupSouthAsian("")).toBe("");
  });
});
