import { useState } from "react";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";
import { findRepeatedBlocks } from "../../domain/repeatedBlocks";

const captures = [
  {
    name: "Repeated input blocks",
    input: ["A", "B", "A", "C"],
    output: ["X7", "Q2", "X7", "M4"],
  },
  {
    name: "Distinct input blocks",
    input: ["A", "B", "D", "C"],
    output: ["X7", "Q2", "V1", "M4"],
  },
] as const;

const plans = [
  ["rotate", "Rotate the key and keep the same block mode."],
  [
    "validate",
    "Review an authenticated-encryption migration and verify integrity and historical reads.",
  ],
] as const;

export function WeakenedCipherInvestigation() {
  const [index, setIndex] = useState(0);
  const [repeats, setRepeats] =
    useState<ReturnType<typeof findRepeatedBlocks>>();
  const [plan, setPlan] = useState<string>();
  const capture = captures[index];

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="weakened-cipher"
    >
      <h2 id="weakened-cipher">Investigate a weakened cipher fixture</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> These precomputed labels model a
        block mode that preserves equality under one key. The browser compares
        labels only. There is no real ciphertext or secret key in the fixture.
      </p>
      <label>
        Toy capture{" "}
        <select
          value={index}
          onChange={(event) => {
            setIndex(Number(event.target.value));
            setRepeats(undefined);
            setPlan(undefined);
          }}
        >
          {captures.map(({ name }, option) => (
            <option key={name} value={option}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <table className="hybrid-compatibility-table">
        <caption>Precomputed block labels</caption>
        <thead>
          <tr>
            <th scope="col">Position</th>
            <th scope="col">Input label</th>
            <th scope="col">Output label</th>
          </tr>
        </thead>
        <tbody>
          {capture.output.map((label, position) => (
            <tr key={position}>
              <th scope="row">{position + 1}</th>
              <td>{capture.input[position]}</td>
              <td>{label}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <button
          className="primary"
          onClick={() => setRepeats(findRepeatedBlocks(capture.output))}
        >
          Check for repeated output
        </button>
      </div>
      <div role="status" aria-label="Block comparison result">
        {repeats && (
          <>
            <p>
              <ProvenanceLabel kind="derived" />{" "}
              {repeats.length
                ? "Repeated output labels found in this capture."
                : "No repeated output labels in this capture. A sample with distinct inputs leaves the mode’s behavior on repeats untested."}
            </p>
            {repeats.map(({ block, positions }) => (
              <p key={block}>
                {block} repeats at positions {positions.join(", ")}.
              </p>
            ))}
          </>
        )}
      </div>
      {repeats && (
        <ChoiceActivity
          name="weakened-cipher-remediation"
          prompt="A scripted AI draft proposes rotating the key. Which plan addresses the repeated-pattern behavior?"
          choices={plans}
          selected={plan}
          onSelect={setPlan}
          feedback={
            <p role="status">
              {plan === "validate"
                ? "Correct. Review the mode and nonce requirements, test that modified records are rejected, and verify supported historical reads before rollout."
                : "Key rotation changes the labels, but the toy mode still preserves equality within a key. Check what the replacement mode and record format guarantee."}
            </p>
          }
        />
      )}
      <p>
        ECB is the real-world mode whose independent block behavior this example
        illustrates. The labels here represent an invented record format.
      </p>
      <p>
        <a href="https://csrc.nist.gov/pubs/sp/800/38/a/final">
          NIST SP 800-38A · Block cipher modes
        </a>
        {" · "}
        <a href="https://csrc.nist.gov/pubs/sp/800/38/d/final">
          NIST SP 800-38D · GCM
        </a>
      </p>
    </section>
  );
}
