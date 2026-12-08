import { expect, it } from "vitest";
import { advanceTlsReview, initialTlsReview } from "./tlsProposalWorkflow";

it("blocks approval and application when verification is missing or fails", () => {
  expect(advanceTlsReview(initialTlsReview, { type: "select", draft: 0 })).toBe(
    initialTlsReview,
  );
  expect(advanceTlsReview(initialTlsReview, { type: "approve" })).toBe(
    initialTlsReview,
  );
  const failed = advanceTlsReview(initialTlsReview, { type: "verify" });
  expect(failed.stage).toBe("failed");
  expect(advanceTlsReview(failed, { type: "approve" })).toBe(failed);
  expect(advanceTlsReview(failed, { type: "apply" })).toBe(failed);
});

it("requires separate approval and keeps an ordered trail of completed actions", () => {
  const selected = advanceTlsReview(initialTlsReview, {
    type: "select",
    draft: 1,
  });
  const verified = advanceTlsReview(selected, { type: "verify" });
  expect(verified.stage).toBe("reviewable");
  expect(advanceTlsReview(verified, { type: "apply" })).toBe(verified);
  const approved = advanceTlsReview(verified, { type: "approve" });
  const applied = advanceTlsReview(approved, { type: "apply" });
  expect(applied.stage).toBe("applied");
  expect(applied.trail).toEqual([
    "Draft A selected.",
    "Draft B selected. Verification and approval reset.",
    "Draft B verified: 3 of 3 checks passed.",
    "Draft B approved by the learner.",
    "Draft B applied in the simulation.",
  ]);
  expect(advanceTlsReview(applied, { type: "apply" })).toBe(applied);
  const next = advanceTlsReview(approved, { type: "select", draft: 0 });
  expect(next.results).toBeUndefined();
  expect(advanceTlsReview(next, { type: "apply" })).toBe(next);
  const rerun = advanceTlsReview(approved, { type: "verify" });
  expect(rerun.stage).toBe("reviewable");
  expect(advanceTlsReview(rerun, { type: "apply" })).toBe(rerun);
});
