type CopyStatus = "absent" | "authenticated" | "authentication-failed";
type ReadEvidence = Readonly<{
  current: CopyStatus;
  legacy: CopyStatus;
  minimumVersion: 1 | 2;
}>;

/** Evaluate trusted inventory and pre-evaluated authentication evidence. */
export function enforceRecordReadPolicy(evidence: ReadEvidence) {
  if (evidence.current === "authentication-failed")
    return "Reject: v2 authentication failed";
  if (evidence.current === "authenticated") return "Read authenticated v2";
  if (evidence.minimumVersion === 2) return "Reject: record requires v2";
  if (evidence.legacy === "authentication-failed")
    return "Reject: v1 authentication failed";
  if (evidence.legacy === "authenticated")
    return "Read permitted authenticated v1";
  return "Reject: no readable copy";
}
