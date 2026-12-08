import { expect, it } from "vitest";
import {
  type MigrationFinding,
  planMigrationBacklog,
} from "./migrationBacklog";

const details = {
  owner: "Example team",
  evidence: "Synthetic observation",
  action: "Test the replacement",
  exitCheck: "Compatibility check passes",
};

it("ranks confirmed work by smallest margin and tracks uncertain findings as verification work", () => {
  const candidate = {
    ...details,
    service: "Candidate",
    confidence: "candidate",
  } as const;
  const findings: readonly MigrationFinding[] = [
    {
      ...details,
      service: "Later",
      confidence: "confirmed",
      confidentialityYears: 4,
      migrationYears: 3,
    },
    candidate,
    {
      ...details,
      service: "First",
      confidence: "confirmed",
      confidentialityYears: 8,
      migrationYears: 4,
    },
  ];
  const plan = planMigrationBacklog(findings, 10);
  expect(
    plan.migration.map(({ service, marginYears }) => [service, marginYears]),
  ).toEqual([
    ["First", -2],
    ["Later", 3],
  ]);
  expect(plan.verification).toEqual([{ ...details, service: "Candidate" }]);
  expect(plan.migration[0].exitCheck).toBe(details.exitCheck);
  expect(findings[0].service).toBe("Later");
});

it("rejects a confirmed work item whose timing cannot be calculated", () => {
  expect(() =>
    planMigrationBacklog(
      [
        {
          ...details,
          service: "Invalid example",
          confidence: "confirmed",
          confidentialityYears: -1,
          migrationYears: 4,
        },
      ],
      10,
    ),
  ).toThrow(RangeError);
});
