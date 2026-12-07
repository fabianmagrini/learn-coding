import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { assessRecovery, verifyRecovery } from "../../domain/migrationRecovery";

const plans = [
  {
    id: "rollback",
    label: "Reinstall the v1-only reader",
    meetsPolicy: true,
    readsV2: false,
  },
  {
    id: "bypass",
    label: "Use a configuration that bypasses verification",
    meetsPolicy: false,
    readsV2: true,
  },
  {
    id: "restore",
    label: "Restore the last approved dual reader",
    meetsPolicy: true,
    readsV2: true,
  },
] as const;

export function MigrationRecovery() {
  const [paused, setPaused] = useState(false);
  const [plan, setPlan] = useState<(typeof plans)[number]>(plans[0]);
  const [evaluated, setEvaluated] = useState(false);
  const [checked, setChecked] = useState(false);
  const [repair, setRepair] = useState(false);
  const verdict = assessRecovery({ ...plan, writesPaused: paused });

  function clearEvidence() {
    setEvaluated(false);
    setChecked(false);
    setRepair(false);
  }

  return (
    <section
      className="panel lesson-stack"
      aria-labelledby="migration-recovery"
    >
      <h2 id="migration-recovery">Recover from a failed format migration</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> After switching to v2-only
        writes, the new reader starts failing on recent records. Some records
        have no v1 copy. The last approved dual reader supports both formats,
        but its v2 key mapping must be restored separately.
      </p>
      <label>
        <input
          type="checkbox"
          checked={paused}
          onChange={(event) => {
            setPaused(event.target.checked);
            clearEvidence();
          }}
        />{" "}
        Pause new writes
      </label>
      <fieldset className="choice-group">
        <legend>Recovery plan</legend>
        {plans.map((item) => (
          <label key={item.id}>
            <input
              type="radio"
              name="migration-recovery-plan"
              checked={plan === item}
              onChange={() => {
                setPlan(item);
                clearEvidence();
              }}
            />{" "}
            {item.label}
          </label>
        ))}
      </fieldset>
      <div>
        <button
          className="primary"
          onClick={() => {
            setEvaluated(true);
            setChecked(false);
          }}
        >
          Evaluate recovery plan
        </button>
      </div>
      {evaluated && <p role="status">{verdict}</p>}
      {evaluated && paused && plan.meetsPolicy && plan.readsV2 && (
        <div className="lesson-stack">
          <label>
            <input
              type="checkbox"
              checked={repair}
              onChange={(event) => {
                setRepair(event.target.checked);
                setChecked(false);
              }}
            />{" "}
            Restore the approved v2 key mapping
          </label>
          <div>
            <button className="ghost" onClick={() => setChecked(true)}>
              Run recovery checks
            </button>
          </div>
          {checked && (
            <p role="status">
              Historical v1 read: pass. Recent v2 read:{" "}
              {repair ? "pass" : "fail"}.{" "}
              {verifyRecovery({ historical: true, recent: repair })}
            </p>
          )}
        </div>
      )}
      <p>
        The simulation evaluates an operator’s recovery decisions. It performs
        no writes, key changes, configuration changes, or live verification.
      </p>
    </section>
  );
}
