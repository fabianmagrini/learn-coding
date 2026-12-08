import { useState } from "react";
import { cbomInventory } from "../../../fixtures/learning/cbom-inventory";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";
import { generateSyntheticCbom } from "../../domain/cbom";
import { inspectCbomComponent } from "../../domain/cbomLookup";

const { components } = generateSyntheticCbom(cbomInventory);
const cases = [
  {
    title: "Certificate renewal",
    reference: "certificate-portal-leaf",
    context: "The fictional portal rollout is scheduled for June 1, 2027.",
    draft:
      "Replace the endpoint’s cryptography because the certificate has a limited lifetime.",
    explanation:
      "The recorded certificate expires before the planned rollout. If the endpoint still presents it then, clients that check validity can reject it.",
    action:
      "Check the current certificate and schedule renewal if the reported leaf is still deployed.",
    verification:
      "Observe a fresh handshake after renewal and verify the expected leaf, hostname, and trust chain.",
  },
  {
    title: "Encryption configuration",
    reference: "algorithm-record-aead",
    context: "The service owner is preparing a record-format migration.",
    draft: "Approve the rollout based on the AES-256-GCM name alone.",
    explanation:
      "The source evidence identifies a literal algorithm argument. Deployment, nonce handling, and the ability to read supported historical records need separate evidence.",
    action:
      "Verify deployed encryption settings and review nonce handling before scheduling the migration.",
    verification:
      "Check nonce allocation, rejection of modified records, and authorized reads of supported historical formats.",
  },
] as const;

export function CbomRiskReview() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<string>();
  const scenario = cases[index];
  const evidence = inspectCbomComponent(components, {
    reference: scenario.reference,
  });

  return (
    <section className="panel lesson-stack" aria-labelledby="cbom-risk-review">
      <h2 id="cbom-risk-review">Review CBOM migration recommendations</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Review a scripted recommendation
        against one generated CBOM record and a fictional migration context.
      </p>
      <label>
        Recommendation example{" "}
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
      <p>{scenario.context}</p>
      <pre
        aria-label="Referenced CBOM evidence"
        style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
      >
        {JSON.stringify(evidence, null, 2)}
      </pre>
      <ChoiceActivity
        name="cbom-risk-recommendation"
        prompt="Which recommendation does the evidence support?"
        choices={[
          ["draft", scenario.draft],
          ["scoped", scenario.action],
        ]}
        selected={choice}
        onSelect={setChoice}
      />
      <div role="status">
        {choice && (
          <>
            <p>
              <strong>
                {choice === "scoped" ? "Correct." : "Recheck the evidence."}
              </strong>{" "}
              {scenario.explanation}
            </p>
            <p>
              <strong>Verify before rollout.</strong> {scenario.verification}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
