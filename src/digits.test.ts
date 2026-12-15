import { describe, expect, it } from "vitest";
import { toBanglaDigits } from "./digits";

describe("toBanglaDigits", () => {
  it("converts every Western digit 0-9", () => {
    expect(toBanglaDigits("0123456789")).toBe("০১২৩৪৫৬৭৮৯");
  });

  it("leaves non-digit characters untouched", () => {
    expect(toBanglaDigits("৳1,23,456.78")).toBe("৳১,২৩,৪৫৬.৭৮");
  });

  it("leaves a minus sign untouched", () => {
    expect(toBanglaDigits("-42")).toBe("-৪২");
  });

  it("leaves Bangla text untouched", () => {
    expect(toBanglaDigits("১২৩ টাকা")).toBe("১২৩ টাকা");
  });

  it("returns an empty string unchanged", () => {
    expect(toBanglaDigits("")).toBe("");
  });

  it("leaves a string with no digits unchanged", () => {
    expect(toBanglaDigits("টাকা এবং পয়সা")).toBe("টাকা এবং পয়সা");
  });
});
