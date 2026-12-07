import { expect, it } from "vitest";
import { chooseReadableFormat, migrationPhases } from "./formatMigration";

it("preserves legacy reads during the bridge while dual readers prefer the new copy", () => {
  const bridge = migrationPhases[2];
  expect(chooseReadableFormat("legacy", bridge.writes)).toBe("v1");
  expect(chooseReadableFormat("dual", bridge.writes)).toBe("v2");
  expect(chooseReadableFormat("dual", bridge.historical)).toBe("v1");
  expect(chooseReadableFormat("current", bridge.historical)).toBeUndefined();
});

it("requires historical backfill for v2-only readers and retirement of legacy readers at cutover", () => {
  const cutover = migrationPhases[3];
  expect(chooseReadableFormat("current", cutover.historical)).toBe("v2");
  expect(chooseReadableFormat("legacy", cutover.writes)).toBeUndefined();
});
