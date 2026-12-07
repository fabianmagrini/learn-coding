import { expect, it } from "vitest";
import { compareToyRoot } from "./hashTreeIntuition";

it.each([
  ["original", true],
  ["changed-leaf", false],
  ["changed-sibling", false],
] as const)("compares the trusted root for %s", async (scenario, matches) => {
  expect(await compareToyRoot(scenario)).toBe(matches);
});
