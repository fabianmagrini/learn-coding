import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { groverToyTrace } from "../../domain/groverToy";

const trace = groverToyTrace();

export function GroverDemonstration() {
  const [iteration, setIteration] = useState(0);
  const entries = trace[iteration];
  const marked = entries.find((entry) => entry.marked)!;

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="grover-demo"
    >
      <h2 id="grover-demo">Small Grover demonstration</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Search four synthetic entries
        with exactly one match, 11. Each entry starts with an equal chance of
        being measured. Predict whether applying two iterations will improve on
        one.
      </p>
      <p>
        Each iteration flips the sign of the marked amplitude, then reflects
        each amplitude around the new average. The probability of each outcome
        is the square of its amplitude in this real-valued example.
      </p>
      <label>
        Grover iterations{" "}
        <select
          value={iteration}
          onChange={(event) => setIteration(Number(event.target.value))}
        >
          {trace.map((_, index) => (
            <option key={index} value={index}>
              {index}
            </option>
          ))}
        </select>
      </label>
      <p role="status">
        <ProvenanceLabel kind="derived" /> Chance of measuring the marked entry
        after {iteration === 1 ? "1 iteration" : `${iteration} iterations`}:{" "}
        {marked.probability * 100}%.
      </p>
      <table className="hybrid-compatibility-table">
        <caption>State at the selected iteration</caption>
        <thead>
          <tr>
            <th scope="col">Entry</th>
            <th scope="col">Amplitude</th>
            <th scope="col">Probability</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.label}>
              <th scope="row">
                {entry.label}
                {entry.marked && " (marked)"}
              </th>
              <td>{entry.amplitude}</td>
              <td>{entry.probability * 100}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      <details>
        <summary>Why can a second iteration make the result worse?</summary>
        <p>
          The reflection keeps changing amplitudes even after the marked entry
          reaches probability 100%. In this example the second iteration moves
          it away from that peak, back to 25%.
        </p>
      </details>
      <p>
        This ideal calculation exposes exact probabilities for a fixed toy
        oracle. It omits hardware noise and the cost of building and running a
        real oracle.
      </p>
      <p>
        <a href="https://arxiv.org/abs/quant-ph/9605043">
          Lov Grover · Original search paper
        </a>
      </p>
    </section>
  );
}
