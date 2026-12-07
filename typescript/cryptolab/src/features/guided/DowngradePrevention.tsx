import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  assessNegotiation,
  type NegotiationPolicy,
  type NegotiationRecord,
} from "../../domain/hybridNegotiation";

const scenarios = [
  {
    label: "Verified hybrid selection",
    selected: "hybrid",
    transcriptVerified: true,
  },
  {
    label: "Classical selection with transcript mismatch",
    selected: "classical",
    transcriptVerified: false,
  },
  {
    label: "Verified classical selection",
    selected: "classical",
    transcriptVerified: true,
  },
] as const satisfies readonly (NegotiationRecord & { label: string })[];

export function DowngradePrevention() {
  const [record, setRecord] = useState<(typeof scenarios)[number]>(
    scenarios[0],
  );
  const [policy, setPolicy] = useState<NegotiationPolicy>("hybrid-required");
  const [evaluated, setEvaluated] = useState(false);
  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="downgrade-prevention"
    >
      <h2 id="downgrade-prevention">Decide whether to allow fallback</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> A downgrade can leave peers
        using weaker parameters than they would otherwise negotiate. Compare
        prerecorded outcomes to see when authenticated negotiation and local
        policy block fallback.
      </p>
      <fieldset className="choice-group">
        <legend>Negotiation outcome</legend>
        {scenarios.map((item) => (
          <label key={item.label}>
            <input
              type="radio"
              name="downgrade-outcome"
              checked={record === item}
              onChange={() => {
                setRecord(item);
                setEvaluated(false);
              }}
            />{" "}
            {item.label}
          </label>
        ))}
      </fieldset>
      <fieldset className="choice-group">
        <legend>Client policy</legend>
        <label>
          <input
            type="radio"
            name="downgrade-policy"
            checked={policy === "hybrid-required"}
            onChange={() => {
              setPolicy("hybrid-required");
              setEvaluated(false);
            }}
          />{" "}
          Require hybrid
        </label>
        <label>
          <input
            type="radio"
            name="downgrade-policy"
            checked={policy === "classical-permitted"}
            onChange={() => {
              setPolicy("classical-permitted");
              setEvaluated(false);
            }}
          />{" "}
          Permit authenticated classical fallback
        </label>
      </fieldset>
      <div>
        <button className="primary" onClick={() => setEvaluated(true)}>
          Evaluate negotiation
        </button>
      </div>
      {evaluated && <p role="status">{assessNegotiation(record, policy)}.</p>}
      <p>
        A verified transcript and an allowed selection are separate
        requirements. A compatibility exception can allow classical negotiation
        with an older peer, but it cannot override failed transcript
        verification. Each outcome here is an offline fixture.{" "}
        <a href="https://www.rfc-editor.org/rfc/rfc8446.html#section-9.3">
          RFC 8446 §9.3
        </a>
      </p>
    </section>
  );
}
