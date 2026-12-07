import { expect, it } from "vitest";
import { eligiblePqcSets } from "./pqcCategories";

it("separates purpose even when category claims match", () => {
  expect(
    eligiblePqcSets("key establishment", 3).map(({ name }) => name),
  ).toEqual(["ML-KEM-768", "ML-KEM-1024"]);
  expect(eligiblePqcSets("signatures", 3).map(({ name }) => name)).toEqual([
    "ML-DSA-65",
    "ML-DSA-87",
    "SLH-DSA 192 variants",
    "SLH-DSA 256 variants",
  ]);
});

it("applies category 4 as a minimum without inventing category 4 sets", () => {
  expect(
    eligiblePqcSets("signatures", 4).map(({ category }) => category),
  ).toEqual([5, 5]);
});
