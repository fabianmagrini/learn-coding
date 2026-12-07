export type NegotiationRecord = Readonly<{
  selected: "hybrid" | "classical";
  transcriptVerified: boolean;
}>;

export type NegotiationPolicy = "hybrid-required" | "classical-permitted";

/** Evaluate prerecorded negotiation evidence against a local policy. */
export function assessNegotiation(
  record: NegotiationRecord,
  policy: NegotiationPolicy,
) {
  if (!record.transcriptVerified)
    return "Reject: transcript verification failed";
  if (record.selected === "hybrid")
    return "Accept: authenticated hybrid selection";
  if (policy === "hybrid-required") return "Reject: policy requires hybrid";
  return "Accept: policy permits authenticated classical selection";
}
