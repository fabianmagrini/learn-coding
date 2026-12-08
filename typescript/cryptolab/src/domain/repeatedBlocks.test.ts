import { expect, it } from "vitest";
import { findRepeatedBlocks } from "./repeatedBlocks";

it("identifies repeated labels and preserves their one-based positions", () => {
  expect(findRepeatedBlocks(["X7", "Q2", "X7", "M4", "Q2", "X7"])).toEqual([
    { block: "X7", positions: [1, 3, 6] },
    { block: "Q2", positions: [2, 5] },
  ]);
});

it.each([{ blocks: [] }, { blocks: ["X7"] }, { blocks: ["X7", "Q2", "M4"] }])(
  "finds no repeat groups for $blocks",
  ({ blocks }) => {
    expect(findRepeatedBlocks(blocks)).toEqual([]);
  },
);
