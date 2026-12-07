import { expect, it } from "vitest";
import { assessNegotiation } from "./hybridNegotiation";

it.each([
  ["hybrid", true, "hybrid-required", "Accept: authenticated hybrid selection"],
  [
    "classical",
    false,
    "classical-permitted",
    "Reject: transcript verification failed",
  ],
  ["classical", true, "hybrid-required", "Reject: policy requires hybrid"],
  [
    "classical",
    true,
    "classical-permitted",
    "Accept: policy permits authenticated classical selection",
  ],
] as const)(
  "evaluates %s selection, transcript verified %s, policy %s",
  (selected, transcriptVerified, policy, decision) => {
    expect(assessNegotiation({ selected, transcriptVerified }, policy)).toBe(
      decision,
    );
  },
);
