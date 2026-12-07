import { expect, it } from "vitest";
import { compareHybridInputs } from "./hybridCombiner";

it("returns only comparison results for both components, repeat, and order", async () => {
  expect(await compareHybridInputs()).toEqual({
    repeatMatches: true,
    mlKemChangesOutput: true,
    x25519ChangesOutput: true,
    orderChangesOutput: true,
  });
});
