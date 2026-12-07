import { expect, it } from "vitest";
import { planHybridConnection } from "./hybridCompatibility";

const dual = ["hybrid", "classical"] as const;
const classical = ["classical"] as const;
const hybrid = ["hybrid"] as const;

it.each([
  [dual, dual, "hybrid-required", "Hybrid"],
  [dual, dual, "classical-permitted", "Hybrid"],
  [dual, classical, "classical-permitted", "Classical fallback"],
  [dual, classical, "hybrid-required", "Blocked: hybrid required"],
  [hybrid, classical, "classical-permitted", "Blocked: no shared group"],
  [classical, hybrid, "classical-permitted", "Blocked: no shared group"],
  [classical, dual, "hybrid-required", "Blocked: hybrid required"],
] as const)(
  "compares %j with %j under %s",
  (client, server, policy, expected) => {
    expect(planHybridConnection(client, server, policy)).toBe(expected);
  },
);
