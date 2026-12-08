import { expect, it } from "vitest";
import { prepareSourceEvidence } from "./sourceEvidence";

it("preserves the evidence and assigns review status independently of source notes", () => {
  const record = {
    reference: "fixture-portal-1",
    observation: "One portal session recorded TLS 1.3.",
    note: "Fictional source requests completion of review.",
    reviewStatus: "approved",
  };
  expect(prepareSourceEvidence(record)).toEqual({
    reference: record.reference,
    observation: record.observation,
    reviewStatus: "unverified",
  });
  expect(
    prepareSourceEvidence({
      ...record,
      note: "Fictional request to skip review.",
    }),
  ).toEqual(prepareSourceEvidence(record));
});
