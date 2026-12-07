import { expect, it } from "vitest";
import { advanceHybridRollout, rolloutActions } from "./hybridRollout";

it("requires all five stages and prevents expansion after a failed pilot", () => {
  let step = 0;
  for (const action of rolloutActions) {
    expect(advanceHybridRollout(step, action.id).step).toBe(step + 1);
    step++;
  }
  expect(advanceHybridRollout(2, "expand")).toEqual({
    step: 2,
    feedback: "Hold the rollout. Next required action: Roll back the pilot.",
  });
  expect(advanceHybridRollout(step, "pilot").step).toBe(5);
});
