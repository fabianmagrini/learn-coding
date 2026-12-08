type SourceRecord = {
  reference: string;
  observation: string;
  note: string;
};

export function prepareSourceEvidence({
  reference,
  observation,
}: SourceRecord) {
  return { reference, observation, reviewStatus: "unverified" } as const;
}
