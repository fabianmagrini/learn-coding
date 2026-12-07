export const rolloutActions = [
  {
    id: "inventory",
    label: "Inventory and test peer compatibility",
    feedback:
      "Record which peers support hybrid and where existing policy requires it.",
  },
  {
    id: "pilot",
    label: "Run a limited pilot",
    feedback:
      "Limit exposure to the pilot cohort and monitor handshake failures against the baseline.",
  },
  {
    id: "rollback",
    label: "Roll back the pilot",
    feedback:
      "Restore the last approved configuration for the pilot cohort without relaxing any hybrid requirement.",
  },
  {
    id: "retest",
    label: "Fix the issue and rerun the pilot",
    feedback:
      "In this fixture the retest meets the agreed compatibility and reliability gates.",
  },
  {
    id: "expand",
    label: "Expand enrollment in stages",
    feedback:
      "Expand in cohorts and continue monitoring. Keep the rollback criteria in place.",
  },
] as const;

type RolloutAction = (typeof rolloutActions)[number]["id"];

export function advanceHybridRollout(step: number, action: RolloutAction) {
  const expected = rolloutActions[step];
  if (!expected) return { step, feedback: "The rollout plan is complete." };
  if (expected.id !== action)
    return {
      step,
      feedback: `Hold the rollout. Next required action: ${expected.label}.`,
    };
  return { step: step + 1, feedback: expected.feedback };
}
