import { useState } from "react";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";
import { compareMoscaTiming } from "../../domain/moscaTiming";

const originalHorizon = 18;
const earlierHorizon = 11;
const confidentiality = 10;
const migration = 4;
// Both horizons and durations are fixed, valid exercise inputs.
const original = compareMoscaTiming(
  confidentiality,
  migration,
  originalHorizon,
)!;
const earlier = compareMoscaTiming(confidentiality, migration, earlierHorizon)!;

export function AlgorithmAdvisory() {
  const [evidence, setEvidence] = useState<string>();
  const [response, setResponse] = useState<string>();

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="algorithm-advisory"
    >
      <h2 id="algorithm-advisory">Unexpected algorithm advisory</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> A fictional advisory reports a
        lower modeled resource estimate for attacking RSA key transport. A
        forwarded message claims the estimate establishes that production
        traffic has already been decrypted. The advisory describes only a
        resource model.
      </p>
      <p>
        The exercise inventory lists a legacy document gateway using RSA key
        transport and an internal service using only pre-shared symmetric keys.
        Both entries are synthetic.
      </p>
      <ChoiceActivity
        name="advisory-evidence"
        prompt="What should you record after reviewing the advisory and inventory?"
        choices={[
          ["confirmed", "Record a confirmed breach of both services."],
          [
            "scoped",
            "Record a change in resource estimates and scope review to the legacy gateway.",
          ],
        ]}
        selected={evidence}
        onSelect={(selection) => {
          setEvidence(selection);
          setResponse(undefined);
        }}
      />
      <div role="status" aria-label="Advisory evidence feedback">
        {evidence === "confirmed" && (
          <p>
            A resource estimate supplies no breach evidence. Confirm the
            advisory’s assumptions and match the affected mechanism to the
            inventory.
          </p>
        )}
        {evidence === "scoped" && (
          <p>
            Correct. The gateway matches the advisory’s mechanism. The
            symmetric-only service falls outside this advisory’s scope.
          </p>
        )}
      </div>
      {evidence === "scoped" && (
        <>
          <h3>Reassess the gateway’s plan</h3>
          <p>
            The gateway’s documents need {confidentiality} years of
            confidentiality and its migration takes an estimated {migration}{" "}
            years. The planning team tests an earlier horizon as a separate
            assumption.
          </p>
          <p>
            <ProvenanceLabel kind="derived" /> Original horizon of{" "}
            {originalHorizon} years: {original.marginYears} years of margin.
            Earlier horizon of {earlierHorizon} years:{" "}
            {Math.abs(earlier.marginYears)} years of shortfall.
          </p>
          <ChoiceActivity
            name="advisory-response"
            prompt="What should the migration owner do next?"
            choices={[
              [
                "reassess",
                "Reassess the gateway’s schedule and validate an approved migration path.",
              ],
              [
                "bypass",
                "Disable gateway encryption to meet the revised schedule.",
              ],
            ]}
            selected={response}
            onSelect={setResponse}
          />
          <div role="status" aria-label="Migration response feedback">
            {response === "reassess" && (
              <p>
                Correct. Document the earlier scenario, confirm the rollout
                dependencies, and test the approved change before deployment.
              </p>
            )}
            {response === "bypass" && (
              <p>
                Keep confidentiality controls in place while testing a
                replacement. The scenario calls for reassessment of the
                gateway’s migration plan.
              </p>
            )}
          </div>
        </>
      )}
      <p>
        <a href="https://www.cisa.gov/sites/default/files/2023-08/Quantum-Readiness%20-%20Migration%20to%20Post-Quantum%20Cryptography_508c.pdf">
          CISA, NSA, and NIST · Quantum readiness and cryptographic inventory
        </a>
      </p>
    </section>
  );
}
