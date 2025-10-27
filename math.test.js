import { describe, it, expect } from "vitest";
import { add } from "./math";

describe("add", () => {
  it("adds 1 + 2 to equal 3", () => {
    expect(add(1, 2)).toEqual(3);
  });
  it("adds 3 + 2 to equal 5", () => {
    expect(add(3, 2)).toEqual(5);
  });

  it("handle negative numbers: -1+ -1 = -2", () => {
    expect(add(-1, -1)).toEqual(-2);
  });
  it("handle decimals: 1+ .5 = 1.5", () => {
    expect(add(1, 0.5)).toEqual(1.5);
  });
});
describe("types in add", () => {
  it("add return NaN if num1 is not a number", () => {
    expect(add("1", 1)).toBeNaN();
  });
  it("add return NaN if num2 is not a number", () => {
    expect(add(1, "1")).toBeNaN();
  });
});
