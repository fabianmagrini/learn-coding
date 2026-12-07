import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  compareToyRoot,
  type PathScenario,
} from "../../domain/hashTreeIntuition";

const cases = [
  ["original", "Original leaf and path"],
  ["changed-leaf", "Changed leaf"],
  ["changed-sibling", "Changed sibling"],
] as const;

export function HashTreeIntuition() {
  const [scenario, setScenario] = useState<PathScenario>("original");
  const [status, setStatus] = useState<
    "ready" | "running" | "match" | "mismatch" | "failed"
  >("ready");

  async function compare() {
    setStatus("running");
    try {
      setStatus((await compareToyRoot(scenario)) ? "match" : "mismatch");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section
      className="depth-panel lesson-stack hybrid-refresher-links"
      aria-labelledby="hash-tree-intuition"
    >
      <h3 id="hash-tree-intuition">Trace a hash-tree authentication path</h3>
      <p>
        <ProvenanceLabel kind="illustrative" /> A one-time signing key is
        designed for a single use. A hash tree lets one trusted root commit to
        many one-time verification keys. Here public labels A, B, C, and D stand
        in for leaf inputs.
      </p>
      <ol>
        <li>Start from leaf A, the stand-in for the verification key.</li>
        <li>Combine it with sibling B to calculate the left parent.</li>
        <li>
          Combine the left parent with the sibling subtree from C and D. Check
          the result against the trusted root.
        </li>
      </ol>
      <fieldset className="choice-group" disabled={status === "running"}>
        <legend>Choose what to check</legend>
        {cases.map(([id, label]) => (
          <label key={id}>
            <input
              type="radio"
              name="hash-tree-scenario"
              checked={scenario === id}
              onChange={() => {
                setScenario(id);
                setStatus("ready");
              }}
            />{" "}
            {label}
          </label>
        ))}
      </fieldset>
      <div>
        <button
          className="primary"
          disabled={status === "running"}
          onClick={compare}
        >
          Reconstruct the root
        </button>
      </div>
      <p role="status">
        {
          {
            ready: "",
            running: "Comparing roots…",
            match: "The reconstructed root matches the trusted root.",
            mismatch: "The reconstructed root differs. Reject this path.",
            failed:
              "Browser Web Crypto could not compare the roots. Try again.",
          }[status]
        }
      </p>
      <p>
        The browser hashes synthetic labels with SHA-256. Matching the root
        shows consistency with that root. Real SLH-DSA also verifies signing
        evidence and uses address-aware hashing and multiple tree layers.{" "}
        <a href="https://doi.org/10.6028/NIST.FIPS.205">NIST FIPS 205 §6</a>
      </p>
    </section>
  );
}
