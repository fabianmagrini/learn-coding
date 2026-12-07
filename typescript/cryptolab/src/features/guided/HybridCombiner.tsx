import { useState } from "react";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";
import { compareHybridInputs } from "../../domain/hybridCombiner";

type Evidence = Awaited<ReturnType<typeof compareHybridInputs>>;

export function HybridCombiner() {
  const [prediction, setPrediction] = useState<string>();
  const [state, setState] = useState<
    | { status: "ready" | "running" | "failed" }
    | { status: "done"; evidence: Evidence }
  >({ status: "ready" });

  async function run() {
    setState({ status: "running" });
    try {
      setState({ status: "done", evidence: await compareHybridInputs() });
    } catch {
      setState({ status: "failed" });
    }
  }

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="hybrid-combiner"
    >
      <h2 id="hybrid-combiner">Combine shared material</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Two fixed 32-byte fixtures stand
        in for ML-KEM and X25519 outputs. The demo joins them in that order and
        runs HKDF-SHA-256 in browser Web Crypto. The input is 64 bytes and the
        requested output is 32 bytes.
      </p>
      <ChoiceActivity
        name="hybrid-combiner-prediction"
        prompt="What do you expect if just one component changes?"
        choices={[
          ["either", "Changing either component can change the output"],
          ["one", "Only the first component affects the output"],
        ]}
        selected={prediction}
        onSelect={setPrediction}
      />
      <div>
        <button
          className="primary"
          disabled={!prediction || state.status === "running"}
          onClick={run}
        >
          Compare hybrid inputs
        </button>
      </div>
      <div role="status">
        {state.status === "running" && <p>Running Web Crypto comparisons…</p>}
        {state.status === "failed" && (
          <p>Web Crypto could not complete the comparisons. Try again.</p>
        )}
        {state.status === "done" && (
          <>
            <p>
              <ProvenanceLabel kind="measured" /> Compared locally using browser
              Web Crypto.
            </p>
            <ul>
              <li>
                Same inputs:{" "}
                {state.evidence.repeatMatches
                  ? "output matches"
                  : "output differs"}
                .
              </li>
              <li>
                ML-KEM fixture changed:{" "}
                {state.evidence.mlKemChangesOutput
                  ? "output differs"
                  : "output matches"}
                .
              </li>
              <li>
                X25519 fixture changed:{" "}
                {state.evidence.x25519ChangesOutput
                  ? "output differs"
                  : "output matches"}
                .
              </li>
              <li>
                Input order reversed:{" "}
                {state.evidence.orderChangesOutput
                  ? "output differs"
                  : "output matches"}
                .
              </li>
            </ul>
            <p>
              Both inputs reach HKDF. Peers need the same component inputs and
              ordering to derive matching results.
            </p>
          </>
        )}
      </div>
      <p>
        This exercise measures output equality for fixed fixtures. Production
        protocols specify the full key schedule, authentication, and transcript
        binding. These comparisons cannot establish security if a component is
        compromised.
      </p>
      <p>
        <a href="https://www.rfc-editor.org/rfc/rfc5869.html">
          RFC 5869 (HKDF)
        </a>
        {" · "}
        <a href="https://datatracker.ietf.org/doc/html/draft-ietf-tls-ecdhe-mlkem-05#section-4.3">
          IETF hybrid TLS draft §4.3
        </a>
      </p>
    </section>
  );
}
