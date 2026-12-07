import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  chooseReadableFormat,
  migrationPhases,
  type Reader,
} from "../../domain/formatMigration";

const readers = [
  ["legacy", "Legacy reader"],
  ["dual", "Dual reader"],
  ["current", "v2-only reader"],
] as const satisfies readonly (readonly [Reader, string])[];

export function FormatMigration() {
  const [phase, setPhase] = useState<(typeof migrationPhases)[number]>(
    migrationPhases[0],
  );
  return (
    <section className="panel lesson-stack" aria-labelledby="format-migration">
      <h2 id="format-migration">Migrate without breaking readers</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> Compare snapshots of a format
        migration. Each row shows which copy a reader can use for a historical
        record or a new write at the selected phase.
      </p>
      <fieldset className="choice-group">
        <legend>Migration phase</legend>
        {migrationPhases.map((item) => (
          <label key={item.id}>
            <input
              type="radio"
              name="format-migration-phase"
              checked={phase.id === item.id}
              onChange={() => setPhase(item)}
            />{" "}
            {item.label}
          </label>
        ))}
      </fieldset>
      <p role="status">
        New writes: {phase.writes.join(" and ")}. {phase.guidance}
      </p>
      <table className="hybrid-compatibility-table">
        <caption>Readable formats by record and reader</caption>
        <thead>
          <tr>
            <th scope="col">Reader</th>
            <th scope="col">Historical record</th>
            <th scope="col">New write</th>
          </tr>
        </thead>
        <tbody>
          {readers.map(([reader, label]) => (
            <tr key={reader}>
              <th scope="row">{label}</th>
              <td>
                {chooseReadableFormat(reader, phase.historical) ?? "Unreadable"}
              </td>
              <td>
                {chooseReadableFormat(reader, phase.writes) ?? "Unreadable"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        In the bridge, dual readers prefer the v2 copy when present and use v1
        when v2 is absent. The snapshots assume all listed copies are intact and
        approved by policy. Real readers must reject failed authentication and
        follow the rollout’s fallback policy.
      </p>
    </section>
  );
}
