import { useState } from "react";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";
import { compareMoscaTiming } from "../../domain/moscaTiming";

const records = [
  { id: "research", label: "Research records", lifetime: 10, migration: 2 },
  { id: "partners", label: "Partner records", lifetime: 5, migration: 9 },
  { id: "support", label: "Support transcripts", lifetime: 1, migration: 1 },
] as const;

export function DataLifetimeRisk() {
  const [horizon, setHorizon] = useState(12);
  const [expedited, setExpedited] = useState(false);
  const [choice, setChoice] = useState<string>();
  const rows = records.map((record) => {
    const migration =
      record.id === "partners" && expedited ? 4 : record.migration;
    // The controls and fixtures supply only small, non-negative integers.
    const { marginYears } = compareMoscaTiming(
      record.lifetime,
      migration,
      horizon,
    )!;
    return { ...record, migration, marginYears };
  });
  const tightest = Math.min(...rows.map(({ marginYears }) => marginYears));

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="data-lifetime-risk"
    >
      <h2 id="data-lifetime-risk">Prioritize by data lifetime</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Three services protect different
        records with the same vulnerable key establishment. Assume their
        exposure is comparable and use the smallest Mosca planning margin as
        your triage rule. The lifetimes and lead times are scenario inputs.
      </p>
      <label>
        Shared hypothetical threat horizon{" "}
        <select
          value={horizon}
          onChange={(event) => {
            setHorizon(Number(event.target.value));
            setChoice(undefined);
          }}
        >
          <option value={10}>10 years</option>
          <option value={12}>12 years</option>
          <option value={16}>16 years</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={expedited}
          onChange={(event) => {
            setExpedited(event.target.checked);
            setChoice(undefined);
          }}
        />{" "}
        Expedite partner-record migration to 4 years
      </label>
      <table className="hybrid-compatibility-table">
        <caption>Synthetic records and migration assumptions</caption>
        <thead>
          <tr>
            <th scope="col">Record type</th>
            <th scope="col">Lifetime (years)</th>
            <th scope="col">Migration (years)</th>
            {choice && <th scope="col">Margin (years)</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ id, label, lifetime, migration, marginYears }) => (
            <tr key={id}>
              <th scope="row">{label}</th>
              <td>{lifetime}</td>
              <td>{migration}</td>
              {choice && <td>{marginYears}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      <ChoiceActivity
        name="data-lifetime-priority"
        prompt="Which record type has the smallest planning margin?"
        choices={records.map(({ id, label }) => [id, label])}
        selected={choice}
        onSelect={setChoice}
      />
      <div role="status">
        {choice && (
          <>
            <p>
              <ProvenanceLabel kind="derived" />{" "}
              {rows.some(
                (row) => row.id === choice && row.marginYears === tightest,
              )
                ? "Correct."
                : "Try again."}{" "}
              Smallest margin: {tightest} years. Each margin subtracts the
              combined lifetime and migration time from the shared horizon.
            </p>
            <p>
              {expedited
                ? "Expediting the partner-record migration leaves research records with the smallest margin."
                : "Partner records have a shorter confidentiality lifetime than research records, but their longer migration leaves them with less time."}
            </p>
          </>
        )}
      </div>
      <p>
        Try a different horizon or expedite the upgrade and answer again. In a
        real prioritization, also review exposure, business impact, and
        migration dependencies.
      </p>
      <p>
        <a href="https://eprint.iacr.org/2015/1075">
          Michele Mosca · Security shelf life and migration lead time
        </a>
      </p>
    </section>
  );
}
