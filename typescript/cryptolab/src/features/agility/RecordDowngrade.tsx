import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { enforceRecordReadPolicy } from "../../domain/recordReadPolicy";

const scenarios = [
  { label: "v2 authenticates", current: "authenticated" },
  { label: "v2 is absent", current: "absent" },
  { label: "v2 fails authentication", current: "authentication-failed" },
] as const;

export function RecordDowngrade() {
  const [scenario, setScenario] = useState<(typeof scenarios)[number]>(
    scenarios[0],
  );
  const [requiresV2, setRequiresV2] = useState(false);
  const [evaluated, setEvaluated] = useState(false);

  return (
    <section className="panel lesson-stack" aria-labelledby="record-downgrade">
      <h2 id="record-downgrade">Prevent unsafe record fallback</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> A dual reader has an
        authenticated v1 copy. Choose what the trusted record inventory reports
        about v2 and decide whether the record is required to be v2.
      </p>
      <fieldset className="choice-group">
        <legend>Current copy evidence</legend>
        {scenarios.map((item) => (
          <label key={item.label}>
            <input
              type="radio"
              name="record-downgrade-scenario"
              checked={scenario === item}
              onChange={() => {
                setScenario(item);
                setEvaluated(false);
              }}
            />{" "}
            {item.label}
          </label>
        ))}
      </fieldset>
      <label>
        <input
          type="checkbox"
          checked={requiresV2}
          onChange={(event) => {
            setRequiresV2(event.target.checked);
            setEvaluated(false);
          }}
        />{" "}
        Require v2 for this record
      </label>
      <div>
        <button className="primary" onClick={() => setEvaluated(true)}>
          Evaluate read policy
        </button>
      </div>
      {evaluated && (
        <p role="status">
          {enforceRecordReadPolicy({
            current: scenario.current,
            legacy: "authenticated",
            minimumVersion: requiresV2 ? 2 : 1,
          })}
          .
        </p>
      )}
      <p>
        Compare an absent v2 copy with one that failed authentication. A trusted
        policy can permit v1 for a record that has not migrated. If the record
        requires v2, a missing copy must also stop the read. Real readers must
        obtain that requirement from authenticated or independently trusted
        state. The exercise uses offline fixtures.
      </p>
    </section>
  );
}
