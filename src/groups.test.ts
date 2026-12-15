import { describe, expect, it } from "vitest";
import { groupsLowToHigh } from "./groups";

describe("groupsLowToHigh", () => {
  it("treats a plain 0 as a single units group", () => {
    expect(groupsLowToHigh("0")).toEqual([0]);
  });

  it("groups digits under 1000 as a single units group", () => {
    expect(groupsLowToHigh("567")).toEqual([567]);
  });

  it("splits a multi-lakh number into units, thousand and lakh groups", () => {
    expect(groupsLowToHigh("1234567")).toEqual([567, 34, 12]);
  });

  it("splits exactly 1 lakh correctly", () => {
    expect(groupsLowToHigh("100000")).toEqual([0, 0, 1]);
  });

  it("splits exactly 1 crore into a 4th group", () => {
    expect(groupsLowToHigh("10000000")).toEqual([0, 0, 0, 1]);
  });

  it("splits a multi-crore number correctly", () => {
    expect(groupsLowToHigh("123456789")).toEqual([789, 56, 34, 12]);
  });
});
