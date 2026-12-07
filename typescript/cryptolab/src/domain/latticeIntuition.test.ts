import { expect, it } from "vitest";
import { latticePoint, noisyModularRows } from "./latticeIntuition";

it("forms points from signed integer basis weights", () => {
  expect(latticePoint(-1, 2)).toEqual([0, 4]);
  expect(latticePoint(1, 1)).toEqual([3, 2]);
});

it("adds error before wrapping the observations modulo 17", () => {
  expect(noisyModularRows(0).map(({ observed }) => observed)).toEqual([1, 7]);
  expect(noisyModularRows(2).map(({ observed }) => observed)).toEqual([3, 5]);
  expect(noisyModularRows(8).map(({ observed }) => observed)).toEqual([9, 16]);
});
