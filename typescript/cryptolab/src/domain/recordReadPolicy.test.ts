import { expect, it } from "vitest";
import { enforceRecordReadPolicy } from "./recordReadPolicy";

it.each([
  ["authenticated", "authenticated", 1, "Read authenticated v2"],
  [
    "authentication-failed",
    "authenticated",
    1,
    "Reject: v2 authentication failed",
  ],
  ["absent", "authenticated", 2, "Reject: record requires v2"],
  ["absent", "authenticated", 1, "Read permitted authenticated v1"],
  ["absent", "authentication-failed", 1, "Reject: v1 authentication failed"],
  ["absent", "absent", 1, "Reject: no readable copy"],
] as const)(
  "evaluates v2 %s, v1 %s, and minimum %s",
  (current, legacy, minimumVersion, expected) => {
    expect(enforceRecordReadPolicy({ current, legacy, minimumVersion })).toBe(
      expected,
    );
  },
);
