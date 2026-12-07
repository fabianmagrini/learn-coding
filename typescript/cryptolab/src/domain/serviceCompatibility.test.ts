import { expect, it } from "vitest";
import { testServiceCompatibility } from "./serviceCompatibility";

const policy = { keyEstablishment: "ML-KEM-768", signature: "ML-DSA-65" };
const compatible = {
  name: "Fixture",
  agreements: ["ML-KEM-768"],
  signatures: ["ML-DSA-65"],
  canReadHistorical: true,
};

it("requires evidence for a non-empty service set", () => {
  expect(testServiceCompatibility(policy, []).ready).toBe(false);
  expect(testServiceCompatibility(policy, [compatible]).ready).toBe(true);
});

it("keeps each failure visible and blocks the rollout when one service fails", () => {
  const report = testServiceCompatibility(policy, [
    compatible,
    {
      ...compatible,
      name: "Legacy fixture",
      agreements: [],
      signatures: [],
      canReadHistorical: false,
    },
  ]);
  expect(report.ready).toBe(false);
  expect(report.results[1].checks).toEqual([
    { name: "Key establishment", passed: false },
    { name: "Signature verification", passed: false },
    { name: "Historical record read", passed: false },
  ]);
});
