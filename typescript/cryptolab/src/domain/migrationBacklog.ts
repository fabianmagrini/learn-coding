import { compareMoscaTiming } from "./moscaTiming";

type WorkEvidence = {
  service: string;
  owner: string;
  evidence: string;
  action: string;
  exitCheck: string;
};

export type MigrationFinding = WorkEvidence &
  (
    | { confidence: "candidate" }
    | {
        confidence: "confirmed";
        confidentialityYears: number;
        migrationYears: number;
      }
  );

export function planMigrationBacklog(
  findings: readonly MigrationFinding[],
  horizonYears: number,
) {
  const verification: WorkEvidence[] = [];
  const migration: (WorkEvidence & {
    confidentialityYears: number;
    migrationYears: number;
    requiredYears: number;
    marginYears: number;
  })[] = [];

  for (const finding of findings) {
    const { service, owner, evidence, action, exitCheck } = finding;
    const work = { service, owner, evidence, action, exitCheck };
    if (finding.confidence === "candidate") {
      verification.push(work);
      continue;
    }

    const { confidentialityYears, migrationYears } = finding;
    const timing = compareMoscaTiming(
      confidentialityYears,
      migrationYears,
      horizonYears,
    );
    if (!timing)
      throw new RangeError(
        "A migration finding requires valid whole-year assumptions.",
      );
    migration.push({
      ...work,
      confidentialityYears,
      migrationYears,
      ...timing,
    });
  }

  migration.sort((left, right) => left.marginYears - right.marginYears);
  return {
    provenance: "illustrative",
    horizonYears,
    migration,
    verification,
  } as const;
}
