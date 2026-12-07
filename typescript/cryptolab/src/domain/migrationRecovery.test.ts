import { expect, it } from "vitest";
import { assessRecovery, verifyRecovery } from "./migrationRecovery";

it.each([
  [false, true, true, "Hold: pause writes to limit the incident."],
  [true, false, true, "Hold: the configuration violates policy."],
  [true, true, false, "Hold: v2-only records would be stranded."],
  [true, true, true, "Ready for recovery checks."],
])(
  "requires containment %s, policy %s, and v2 reads %s",
  (writesPaused, meetsPolicy, readsV2, verdict) => {
    expect(assessRecovery({ writesPaused, meetsPolicy, readsV2 })).toBe(
      verdict,
    );
  },
);

it.each([
  [false, true, "Keep writes paused: historical reads failed."],
  [true, false, "Keep writes paused: recent v2 reads failed."],
  [true, true, "Recovery checks passed. Resume writes in a limited cohort."],
])(
  "requires historical reads %s and recent reads %s before resuming",
  (historical, recent, verdict) => {
    expect(verifyRecovery({ historical, recent })).toBe(verdict);
  },
);
