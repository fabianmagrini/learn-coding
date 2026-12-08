import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  generateTlsAcceptanceTests,
  verifyTlsProposal,
} from "../../domain/tlsProposalVerification";

const tests = generateTlsAcceptanceTests("TLS 1.3", "TLS 1.2");
const proposals = [
  {
    label: "Draft A · Keep TLS 1.2 for compatibility",
    allowed: ["TLS 1.2", "TLS 1.3"],
  },
  { label: "Draft B · Allow only TLS 1.3", allowed: ["TLS 1.3"] },
] as const;

export function VerifyTlsProposal() {
  const [index, setIndex] = useState(0);
  const [results, setResults] =
    useState<ReturnType<typeof verifyTlsProposal>>();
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
          onChange={(event) => {
            setIndex(Number(event.target.value));
            setResults(undefined);
          }}
        >
          {proposals.map(({ label }, option) => (
            <option key={label} value={option}>
              {label}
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
          onClick={() => setResults(verifyTlsProposal(tests, proposal.allowed))}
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
      <p>
        The tests call the local policy function with fixture observations. A
        reviewer still needs deployment and compatibility evidence before
        approving a real change.
      </p>
    </section>
  );
}
