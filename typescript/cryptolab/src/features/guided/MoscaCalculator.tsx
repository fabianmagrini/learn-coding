import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { compareMoscaTiming } from "../../domain/moscaTiming";

const inputs = [
  { id: "confidentiality", label: "Confidentiality lifetime (x)" },
  { id: "migration", label: "Migration lead time (y)" },
  { id: "horizon", label: "Hypothetical threat horizon (z)" },
] as const;

export function MoscaCalculator() {
  const [years, setYears] = useState({
    confidentiality: "10",
    migration: "3",
    horizon: "8",
  });
  const [x, y, z] = inputs.map(({ id }) =>
    years[id] === "" ? NaN : Number(years[id]),
  );
  const result = compareMoscaTiming(x, y, z);

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="mosca-calculator"
    >
      <h2 id="mosca-calculator">Mosca inequality calculator</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> Assume migration starts now.
        Data sent just before migration finishes may still need confidentiality
        for its full lifetime. Compare that combined time with a hypothetical
        date when the current protection could be broken.
      </p>
      <fieldset>
        <legend>Planning assumptions in whole years</legend>
        {inputs.map(({ id, label }) => (
          <div key={id}>
            <label>
              {label}{" "}
              <input
                type="number"
                min={0}
                step={1}
                value={years[id]}
                onChange={(event) =>
                  setYears({ ...years, [id]: event.target.value })
                }
              />
            </label>
          </div>
        ))}
      </fieldset>
      <div role="status">
        {result ? (
          <>
            <p>
              <ProvenanceLabel kind="derived" /> x + y = {result.requiredYears}{" "}
              years. Threat horizon z = {z} years. Planning margin z − (x + y) ={" "}
              {result.marginYears} years.
            </p>
            <p>
              {result.marginYears < 0
                ? "Shortfall. The combined time exceeds the modeled horizon."
                : result.marginYears === 0
                  ? "No margin. The combined time meets the modeled horizon exactly."
                  : "Time remaining under these assumptions."}
            </p>
          </>
        ) : (
          <p>
            Enter non-negative whole numbers of years within the calculator’s
            numeric range.
          </p>
        )}
      </div>
      <p>
        Try moving the threat horizon earlier without changing the other values.
        The margin describes the selected scenario. The threat date and
        migration duration are uncertain.
      </p>
      <p>
        <a href="https://eprint.iacr.org/2015/1075">
          Michele Mosca · Cybersecurity in an era with quantum computers
        </a>
      </p>
    </section>
  );
}
