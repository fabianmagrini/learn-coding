import { useState } from "react";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";
import { TeamChallenge } from "./TeamChallenge";
import { MigrationRetrospective } from "./MigrationRetrospective";

const stages = [
  {
    id: "scope",
    title: "Confirm exposure",
    evidence:
      "A simulated advisory affects the replacement agreement algorithm adopted during the previous migration. Inventory evidence lists two services using it and one unrelated service.",
    correct: "affected",
    choices: [
      ["affected", "Scope and contain the two affected services"],
      ["all", "Change every service immediately"],
    ],
    success:
      "Containment is scoped to services with matching inventory evidence.",
    retry:
      "Use the recorded inventory to target the two services that depend on the affected algorithm.",
  },
  {
    id: "select",
    title: "Choose a replacement",
    evidence:
      "One fixture adapter meets the revised policy. An older adapter is available, but its agreement algorithm is prohibited for new sessions.",
    correct: "approved",
    choices: [
      ["old", "Fall back to the prohibited adapter"],
      ["approved", "Choose the policy-compliant replacement"],
    ],
    success:
      "The candidate satisfies the revised agreement and signature requirements.",
    retry: "Availability does not override the revised cryptographic policy.",
  },
  {
    id: "verify",
    title: "Verify compatibility",
    evidence:
      "New connection tests pass. Historical record reads fail until the approved dual reader is restored.",
    correct: "restore",
    choices: [
      ["restore", "Restore the dual reader and rerun both checks"],
      ["ignore", "Proceed because new connection tests pass"],
    ],
    success:
      "The fixture confirms both new connections and historical reads after retesting.",
    retry:
      "Historical access is a rollout gate. Keep expansion paused while the check fails.",
  },
  {
    id: "rollout",
    title: "Limit rollout exposure",
    evidence:
      "Both checks now pass. A recovery configuration is available that keeps historical reads and obeys revised policy.",
    correct: "pilot",
    choices: [
      ["expand", "Switch both services at once"],
      ["pilot", "Pilot the replacement with the approved recovery option"],
    ],
    success:
      "Only the pilot cohort receives the change. Keep monitoring before expansion.",
    retry: "The scenario requires a monitored pilot before expanding rollout.",
  },
] as const;

export function CryptoStorm() {
  const [responses, setResponses] = useState<readonly string[]>([]);
  const [selected, setSelected] = useState<string>();
  const stage = stages[responses.length];

  return (
    <section className="panel lesson-stack" aria-labelledby="crypto-storm">
      <h2 id="crypto-storm">Second Crypto Storm</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> A second simulated disruption
        tests whether your service can adapt again after its first migration.
        The advisory, adapters, and results are synthetic.
      </p>
      {stage ? (
        <>
          <h3>{stage.title}</h3>
          <p>{stage.evidence}</p>
          <ChoiceActivity
            name={stage.id}
            prompt="What should the incident team do?"
            choices={stage.choices}
            selected={selected}
            onSelect={setSelected}
            feedback={
              <p role="status">
                {selected === stage.correct ? stage.success : stage.retry}
              </p>
            }
          />
          <div>
            <button
              className="primary"
              disabled={selected !== stage.correct}
              onClick={() => {
                setResponses([...responses, stage.success]);
                setSelected(undefined);
              }}
            >
              Record decision and continue
            </button>
          </div>
        </>
      ) : (
        <p role="status">
          Exercise complete. Both affected services were scoped. The replacement
          met policy, both compatibility checks passed, and expansion stayed
          gated on pilot monitoring.
        </p>
      )}
      {responses.length > 0 && (
        <ol aria-label="Recorded decisions">
          {responses.map((response) => (
            <li key={response}>{response}</li>
          ))}
        </ol>
      )}
      {!stage && (
        <>
          <TeamChallenge />
          <MigrationRetrospective evidence={responses} />
        </>
      )}
      <div>
        <button
          className="ghost"
          onClick={() => {
            setResponses([]);
            setSelected(undefined);
          }}
        >
          Reset Crypto Storm
        </button>
      </div>
    </section>
  );
}
