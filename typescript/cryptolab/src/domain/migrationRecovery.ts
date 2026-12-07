export type RecoveryCandidate = Readonly<{
  writesPaused: boolean;
  meetsPolicy: boolean;
  readsV2: boolean;
}>;

/** Illustrative incident gates for a service with v2-only records. */
export function assessRecovery(candidate: RecoveryCandidate) {
  if (!candidate.writesPaused)
    return "Hold: pause writes to limit the incident.";
  if (!candidate.meetsPolicy) return "Hold: the configuration violates policy.";
  if (!candidate.readsV2) return "Hold: v2-only records would be stranded.";
  return "Ready for recovery checks.";
}

export function verifyRecovery(
  checks: Readonly<{ historical: boolean; recent: boolean }>,
) {
  if (!checks.historical) return "Keep writes paused: historical reads failed.";
  if (!checks.recent) return "Keep writes paused: recent v2 reads failed.";
  return "Recovery checks passed. Resume writes in a limited cohort.";
}
