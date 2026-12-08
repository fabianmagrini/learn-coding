import { useState } from "react";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";

const dispositions = [
  ["supported", "Supported in the stated scope"],
  ["candidate", "Needs corroboration"],
  ["false-positive", "False positive for this claim"],
] as const;

const cases = [
  {
    title: "Comment-only source match",
    claim: "This source line calls SHA-1.",
    evidence:
      "The only match at that location is a line comment containing an old createHash example.",
    disposition: "false-positive",
    followUp:
      "Dismiss the reported call at this location and retain the reason. Review other locations separately.",
  },
  {
    title: "Provider in dependency snapshot",
    claim: "The service used the listed provider to encrypt customer records.",
    evidence:
      "The service’s dependency snapshot resolves the provider through a transitive package. There is no configuration or execution evidence in the record.",
    disposition: "candidate",
    followUp:
      "Record the dependency path. Check the deployed configuration or an authorized runtime observation before asserting use.",
  },
  {
    title: "Negotiated version in one capture",
    claim: "The sampled session negotiated TLS 1.2.",
    evidence:
      "The recorded handshake identifies TLS 1.2 for this endpoint and captures the client profile and time.",
    disposition: "supported",
    followUp:
      "Record the endpoint, client profile, and capture time. Keep the claim scoped to this session.",
  },
] as const satisfies ReadonlyArray<{
  title: string;
  claim: string;
  evidence: string;
  disposition: (typeof dispositions)[number][0];
  followUp: string;
}>;

export function EvidenceConfidence() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<string>();
  const example = cases[index];
  const disposition = dispositions.find(([id]) => id === example.disposition);

  return (
    <section
      className="panel lesson-stack"
      aria-labelledby="evidence-confidence"
    >
      <h2 id="evidence-confidence">Assess evidence confidence</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Compare each synthetic claim
        with its evidence. Decide how far the evidence supports the exact claim.
      </p>
      <label>
        Discovery example{" "}
        <select
          value={index}
          onChange={(event) => {
            setIndex(Number(event.target.value));
            setChoice(undefined);
          }}
        >
          {cases.map(({ title }, option) => (
            <option key={title} value={option}>
              {title}
            </option>
          ))}
        </select>
      </label>
      <dl>
        <dt>Reported claim</dt>
        <dd>{example.claim}</dd>
        <dt>Available evidence</dt>
        <dd>{example.evidence}</dd>
      </dl>
      <ChoiceActivity
        name="discovery-disposition"
        prompt="How should you record this finding?"
        choices={dispositions}
        selected={choice}
        onSelect={setChoice}
      />
      <div role="status">
        {choice && (
          <p>
            <strong>
              {choice === example.disposition
                ? "Correct."
                : "Recheck the scope."}
            </strong>{" "}
            {disposition?.[1]}. {example.followUp}
          </p>
        )}
      </div>
    </section>
  );
}
