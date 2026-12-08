import { expect, it } from "vitest";
import { searchGlossary } from "./glossary";

it("finds terms by acronym, expansion, and definition", () => {
  expect(
    searchGlossary("  key encapsulation mechanism ").map(({ term }) => term),
  ).toEqual(["KEM"]);
  expect(searchGlossary("HKDF").map(({ term }) => term)).toEqual(["HKDF"]);
  expect(
    searchGlossary("shareable asymmetric").map(({ term }) => term),
  ).toEqual(["Public key"]);
});

it("lists all terms for an empty search and reports no unrelated results", () => {
  expect(searchGlossary(" ")).toHaveLength(10);
  expect(searchGlossary("unrelated")).toEqual([]);
});
