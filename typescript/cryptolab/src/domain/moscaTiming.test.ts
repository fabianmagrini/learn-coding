import { expect, it } from "vitest";
import { compareMoscaTiming } from "./moscaTiming";

it.each([
  [10, 3, 8, 13, -5],
  [5, 3, 8, 8, 0],
  [3, 3, 8, 6, 2],
  [0, 0, 0, 0, 0],
])(
  "reports the signed margin for x=%i, y=%i, z=%i",
  (x, y, z, requiredYears, marginYears) => {
    expect(compareMoscaTiming(x, y, z)).toEqual({ requiredYears, marginYears });
  },
);

it.each([
  [NaN, 3, 8],
  [5, -1, 8],
  [5, 3, 8.5],
  [5, 3, Infinity],
  [Number.MAX_SAFE_INTEGER, 1, 8],
])("rejects an invalid or unrepresentable planning scenario", (x, y, z) => {
  expect(compareMoscaTiming(x, y, z)).toBeUndefined();
});
