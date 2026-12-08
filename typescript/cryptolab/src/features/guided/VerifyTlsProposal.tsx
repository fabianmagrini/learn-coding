import { useReducer } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  advanceTlsReview,
  initialTlsReview,
  proposalTests as tests,
  tlsDrafts as proposals,
} from "../../domain/tlsProposalWorkflow";

export function VerifyTlsProposal() {
  const [review, dispatch] = useReducer(advanceTlsReview, initialTlsReview);
  const { draft: index, results, stage, trail } = review;
  const proposal = proposals[index];
  const passed = results?.filter((result) => result.passed).length;

  return (
    <section
      className="panel lesson-stack"
      aria-labelledby="verify-tls-proposal"
    >
      <h2 id="verify-tls-proposal">Verify a proposed change</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> A fictional gateway must allow
        TLS 1.3, retire TLS 1.2, and report missing observations as unknown.
        Review two scripted drafts against tests generated from these
        requirements.
      </p>
      <label>
        Policy draft{" "}
        <select
          value={index}
          onChange={(event) =>
            dispatch({
              type: "select",
              draft: event.target.value === "0" ? 0 : 1,
            })
          }
        >
          {proposals.map(({ id, label }, option) => (
            <option key={id} value={option}>
              {id} · {label}
            </option>
          ))}
        </select>
      </label>
      <p>
        Proposed allowed versions: <code>{proposal.allowed.join(", ")}</code>.
      </p>
      <div>
        <button
          className="primary"
          onClick={() => dispatch({ type: "verify" })}
        >
          Run generated tests
        </button>
      </div>
      <p role="status">
        {results &&
          `${passed} of ${tests.length} tests passed. ${passed === tests.length ? "Ready for human review." : "Revise the proposal before review."}`}
      </p>
      <table className="hybrid-compatibility-table">
        <caption>Generated policy tests</caption>
        <thead>
          <tr>
            <th scope="col">Case</th>
            <th scope="col">Expected</th>
            {results && <th scope="col">Observed result</th>}
          </tr>
        </thead>
        <tbody>
          {tests.map(({ name, expected }, row) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{expected}</td>
              {results && (
                <td>
                  {results[row].actual} ·{" "}
                  {results[row].passed ? "Pass" : "Fail"}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <section aria-labelledby="tls-proposal-approval">
        <h3 id="tls-proposal-approval">Human approval and audit trail</h3>
        <p>
          A passing run makes the current draft eligible for approval. Switching
          drafts or rerunning verification clears approval. Applying here
          records a simulation event in this page session.
        </p>
        <div>
          <button
            className="ghost"
            disabled={stage !== "reviewable"}
            onClick={() => dispatch({ type: "approve" })}
          >
            Approve this draft
          </button>{" "}
          <button
            className="ghost"
            disabled={stage !== "approved"}
            onClick={() => dispatch({ type: "apply" })}
          >
            Apply in simulation
          </button>
        </div>
        <p aria-live="polite">{trail[trail.length - 1]}</p>
        <ol aria-label="Session audit trail">
          {trail.map((entry, sequence) => (
            <li key={sequence}>{entry}</li>
          ))}
        </ol>
      </section>
      <p>
        The tests call the local policy function with fixture observations. A
        reviewer still needs deployment and compatibility evidence before
        approving a real change.
      </p>
    </section>
  );
}
