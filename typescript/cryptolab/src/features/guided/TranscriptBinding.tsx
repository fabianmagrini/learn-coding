import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  compareTranscriptKeys,
  transcriptPair,
  type TranscriptScenario,
} from "../../domain/transcriptBinding";

const scenarios = {
  identical: "Same messages and order",
  edited: "One message differs",
  reordered: "Messages in reverse order",
} satisfies Record<TranscriptScenario, string>;

export function TranscriptBinding() {
  const [scenario, setScenario] = useState<TranscriptScenario>("identical");
  const [status, setStatus] = useState<
    "ready" | "running" | "match" | "mismatch" | "failed"
  >("ready");
  const pair = transcriptPair(scenario);

  async function compare() {
    setStatus("running");
    try {
      setStatus((await compareTranscriptKeys(scenario)) ? "match" : "mismatch");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="transcript-binding"
    >
      <h2 id="transcript-binding">Bind keys to the transcript</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Alice and Bob start with the
        same fixed fixture for combined shared material. Each hashes their
        ordered message list with SHA-256 and includes that hash in the HKDF
        context. Predict the result before changing Bob’s transcript.
      </p>
      <fieldset className="choice-group" disabled={status === "running"}>
        <legend>Bob’s transcript</legend>
        {Object.entries(scenarios).map(([value, label]) => (
          <label key={value}>
            <input
              type="radio"
              name="binding-scenario"
              checked={scenario === value}
              onChange={() => {
                setScenario(value as TranscriptScenario);
                setStatus("ready");
              }}
            />{" "}
            {label}
          </label>
        ))}
      </fieldset>
      <div className="lesson-grid">
        {Object.entries(pair).map(([peer, messages]) => (
          <section key={peer}>
            <h3>{peer === "alice" ? "Alice’s messages" : "Bob’s messages"}</h3>
            <ol>
              {messages.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <div>
        <button
          className="primary"
          onClick={compare}
          disabled={status === "running"}
        >
          Compare transcript-bound outputs
        </button>
      </div>
      <div role="status">
        {status === "running" && <p>Deriving in browser Web Crypto…</p>}
        {status === "failed" && (
          <p>Web Crypto could not complete the comparison. Try again.</p>
        )}
        {(status === "match" || status === "mismatch") && (
          <p>
            <ProvenanceLabel kind="measured" /> Browser Web Crypto:{" "}
            {status === "match"
              ? "derived outputs match."
              : "derived outputs differ."}
          </p>
        )}
      </div>
      <p>
        The exercise hashes a UTF-8 JSON message list. TLS 1.3 defines its own
        handshake encoding and key schedule. Matching outputs alone cannot
        identify the peers.{" "}
        <a href="https://www.rfc-editor.org/rfc/rfc8446.html#section-7.1">
          RFC 8446 §7.1
        </a>
      </p>
    </section>
  );
}
