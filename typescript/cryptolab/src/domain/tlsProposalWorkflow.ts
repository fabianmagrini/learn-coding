import {
  generateTlsAcceptanceTests,
  verifyTlsProposal,
} from "./tlsProposalVerification";

export const proposalTests = generateTlsAcceptanceTests("TLS 1.3", "TLS 1.2");
export const tlsDrafts = [
  {
    id: "Draft A",
    label: "Keep TLS 1.2 for compatibility",
    allowed: ["TLS 1.2", "TLS 1.3"],
  },
  { id: "Draft B", label: "Allow only TLS 1.3", allowed: ["TLS 1.3"] },
] as const;

type DraftIndex = 0 | 1;
type ReviewState = {
  draft: DraftIndex;
  results?: ReturnType<typeof verifyTlsProposal>;
  stage: "untested" | "failed" | "reviewable" | "approved" | "applied";
  trail: readonly string[];
};

type ReviewAction =
  | { type: "select"; draft: DraftIndex }
  | { type: "verify" }
  | { type: "approve" }
  | { type: "apply" };

export const initialTlsReview: ReviewState = {
  draft: 0,
  stage: "untested",
  trail: ["Draft A selected."],
};

export function advanceTlsReview(
  state: ReviewState,
  action: ReviewAction,
): ReviewState {
  const { id, allowed } = tlsDrafts[state.draft];
  switch (action.type) {
    case "select":
      if (action.draft === state.draft) return state;
      return {
        draft: action.draft,
        stage: "untested",
        trail: [
          ...state.trail,
          `${tlsDrafts[action.draft].id} selected. Verification and approval reset.`,
        ],
      };
    case "verify": {
      const results = verifyTlsProposal(proposalTests, allowed);
      const passed = results.filter((result) => result.passed).length;
      return {
        ...state,
        results,
        stage: passed === results.length ? "reviewable" : "failed",
        trail: [
          ...state.trail,
          `${id} verified: ${passed} of ${results.length} checks passed.`,
        ],
      };
    }
    case "approve":
      if (state.stage !== "reviewable") return state;
      return {
        ...state,
        stage: "approved",
        trail: [...state.trail, `${id} approved by the learner.`],
      };
    case "apply":
      if (state.stage !== "approved") return state;
      return {
        ...state,
        stage: "applied",
        trail: [...state.trail, `${id} applied in the simulation.`],
      };
  }
}
