import { expect, it } from "vitest";
import { shortlistPqc } from "./pqcShortlist";

it("applies purpose, category, and the inclusive public-artifact budget", () => {
  expect(shortlistPqc("key establishment", 3, 2271)).toEqual([]);
  expect(shortlistPqc("key establishment", 3, 2272)).toEqual([
    { name: "ML-KEM-768", bytes: 2272 },
  ]);
  expect(shortlistPqc("signatures", 3, 5261)).toEqual([
    { name: "ML-DSA-65", bytes: 5261 },
  ]);
  expect(shortlistPqc("signatures", 1, 17120)).toContainEqual({
    name: "SLH-DSA-SHA2-128f",
    bytes: 17120,
  });
});
