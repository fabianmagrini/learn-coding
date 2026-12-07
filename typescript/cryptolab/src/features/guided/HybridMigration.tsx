import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  advanceHybridRollout,
  rolloutActions,
} from "../../domain/hybridRollout";

const evidence = [
  "You manage a service with hybrid-capable and classical-only clients. The initial compatibility and failure baselines are unknown.",
  "Compatibility checks identified a cohort that can safely negotiate either group under its existing policy. Start there.",
  "The pilot exceeded its pre-agreed handshake failure limit. The last approved configuration still meets policy for every pilot peer.",
  "The pilot cohort is back on the approved configuration. A compatibility issue has been identified and needs a fix and retest.",
  "The retest met the pilot gates and rollback remains available. Decide how to expand rollout.",
  "Migration plan complete. Each rollout stage used evidence from the one before it.",
] as const;

const choices = ["pilot", "expand", "inventory", "retest", "rollback"] as const;

export function HybridMigration() {
  const [state, setState] = useState({ step: 0, feedback: "" });
  const complete = state.step === rolloutActions.length;
  return (
    <section className="panel lesson-stack" aria-labelledby="hybrid-migration">
      <h2 id="hybrid-migration">Plan a staged hybrid rollout</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> Choose the next action for a
        synthetic service migration. An out-of-order choice explains which gate
        must be met before you proceed.
      </p>
      <p role="status">
        {evidence[state.step]} {state.feedback}
      </p>
      <fieldset className="choice-group" disabled={complete}>
        <legend>Next rollout action</legend>
        {choices.map((id) => (
          <button
            className="ghost"
            key={id}
            onClick={() =>
              setState((current) => advanceHybridRollout(current.step, id))
            }
          >
            {rolloutActions.find((action) => action.id === id)?.label}
          </button>
        ))}
      </fieldset>
      <ol aria-label="Completed rollout actions">
        {rolloutActions.slice(0, state.step).map(({ id, label }) => (
          <li key={id}>{label}</li>
        ))}
      </ol>
      <div>
        <button
          className="ghost"
          onClick={() => setState({ step: 0, feedback: "" })}
        >
          Reset rollout
        </button>
      </div>
    </section>
  );
}
