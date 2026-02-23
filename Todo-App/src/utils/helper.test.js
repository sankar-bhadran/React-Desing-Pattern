import { describe, it, expect } from "vitest";
import { add } from "./helper";
import { reverseString } from "./helper";
import { languages } from "./helper";
describe("add function", () => {
  it("returns 1+1=2", () => {
    expect(add(1, 2)).toBe(3);
  });
  it("Check for strings", () => {
    expect(add("1", "2")).toBe(0);
  });
});

describe("reverseString()", () => {
  it("check if string reverse properly", () => {
    expect(reverseString("debug")).toBe("gubed");
  });
});

describe("languages", () => {
  it("check if the languages has 2 items", () => {
    expect(languages).toEqual(["js", "react"]);
  });
});
