import { expect, it } from "vitest";
import { searchAlgorithms } from "./algorithmCatalogue";

it("matches normalized names, families, and purpose words together", () => {
  expect(searchAlgorithms("  AES gcm ").map(({ name }) => name)).toEqual([
    "AES-256-GCM",
  ]);
  expect(
    searchAlgorithms("POST QUANTUM signatures").map(({ name }) => name),
  ).toEqual(["ML-DSA-44", "ML-DSA-65", "ML-DSA-87", "SLH-DSA-SHA2-128f"]);
  expect(searchAlgorithms("key encapsulation").map(({ name }) => name)).toEqual(
    ["ML-KEM-768"],
  );
});

it("lists the catalogue for an empty query and no rows for an unknown term", () => {
  expect(searchAlgorithms(" ")).toHaveLength(12);
  expect(searchAlgorithms("nonexistent")).toEqual([]);
});
