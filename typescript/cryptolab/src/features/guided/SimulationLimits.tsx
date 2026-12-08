import { useState } from "react";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";

const cases = [
  {
    title: "Toy Shor trace",
    observation:
      "The order for base 2 in the trace gives factors 3 and 5 for the integer 15.",
    supported:
      "The trace demonstrates classical factor recovery from the supplied toy order.",
    overreach:
      "The trace demonstrates that available hardware can factor production RSA moduli.",
    evidence:
      "A hardware capability claim needs results or resource estimates for the actual modulus size, with circuit, error-correction, and hardware assumptions.",
  },
  {
    title: "Toy Grover search",
    observation:
      "The marked entry reaches 100% measurement probability after one iteration in the ideal four-entry example.",
    supported:
      "The result describes an ideal search with four entries and one marked item.",
    overreach:
      "One iteration establishes how long a search of a real AES key space takes.",
    evidence:
      "An attack-time estimate needs an implementation of the key-checking oracle, gate and depth estimates at the intended key size, and a hardware model.",
  },
  {
    title: "Mosca planning margin",
    observation:
      "With five years of confidentiality, three years to migrate, and a ten-year horizon, the calculator reports two years of margin.",
    supported: "The margin is two years under the selected assumptions.",
    overreach:
      "The result guarantees that delaying migration by two years is safe.",
    evidence:
      "A rollout decision needs an inventory of affected systems, evidence for migration durations and data lifetimes, and sensitivity analysis for earlier threat horizons.",
  },
] as const;

export function SimulationLimits() {
  const [caseIndex, setCaseIndex] = useState(0);
  const [choice, setChoice] = useState<string>();
  const scenario = cases[caseIndex];

  return (
    <section className="panel lesson-stack" aria-labelledby="simulation-limits">
      <h2 id="simulation-limits">What this simulation does not prove</h2>
      <p>
        Match each observation to the conclusion its evidence supports. Then
        identify what you would need to investigate the broader claim.
      </p>
      <label>
        Example{" "}
        <select
          value={caseIndex}
          onChange={(event) => {
            setCaseIndex(Number(event.target.value));
            setChoice(undefined);
          }}
        >
          {cases.map(({ title }, index) => (
            <option key={title} value={index}>
              {title}
            </option>
          ))}
        </select>
      </label>
      <p>
        <ProvenanceLabel kind="derived" /> {scenario.observation}
      </p>
      <ChoiceActivity
        name="simulation-conclusion"
        prompt="Which conclusion does the observation support?"
        choices={[
          ["broader", scenario.overreach],
          ["supported", scenario.supported],
        ]}
        selected={choice}
        onSelect={setChoice}
      />
      <div role="status">
        {choice && (
          <>
            <p>
              <strong>
                {choice === "supported"
                  ? "Correct."
                  : "That conclusion goes beyond the example."}
              </strong>{" "}
              {scenario.supported}
            </p>
            <p>{scenario.evidence}</p>
          </>
        )}
      </div>
    </section>
  );
}
