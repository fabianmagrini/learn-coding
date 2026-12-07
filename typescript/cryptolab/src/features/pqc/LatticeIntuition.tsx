import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { latticePoint, noisyModularRows } from "../../domain/latticeIntuition";

const weights = [-1, 0, 1, 2];

export function LatticeIntuition({
  noise,
  onNoise,
}: {
  noise: number;
  onNoise: (value: number) => void;
}) {
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const [x, y] = latticePoint(a, b);
  const rows = noisyModularRows(noise);
  return (
    <section
      className="depth-panel lesson-stack hybrid-refresher-links"
      aria-labelledby="lattice-intuition"
    >
      <h3 id="lattice-intuition">Lattice and noisy equation intuition</h3>
      <p>
        <ProvenanceLabel kind="illustrative" /> A lattice repeats in space. Here
        every point is an integer combination of the two basis vectors (2, 0)
        and (1, 2).
      </p>
      <label>
        First basis weight{" "}
        <select
          value={a}
          onChange={(event) => setA(Number(event.target.value))}
        >
          {weights.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      <label>
        Second basis weight{" "}
        <select
          value={b}
          onChange={(event) => setB(Number(event.target.value))}
        >
          {weights.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      <p role="status">
        {a} × (2, 0) + {b} × (1, 2) gives lattice point ({x}, {y}).
      </p>
      <p>
        Now use the fixed toy secret (2, 3) in two public equations. Add a small
        error to each sum, then wrap the results modulo 17. With zero error the
        observed values are exact remainders. Nonzero error changes those
        remainders while the equations and secret stay fixed.
      </p>
      <label>
        Illustrative noise: {noise}
        <input
          aria-label="Illustrative noise"
          type="range"
          min="0"
          max="3"
          value={noise}
          onChange={(event) => onNoise(Number(event.target.value))}
        />
      </label>
      <table className="hybrid-compatibility-table">
        <caption>Toy observations modulo 17</caption>
        <thead>
          <tr>
            <th scope="col">Equation</th>
            <th scope="col">Exact sum</th>
            <th scope="col">Error</th>
            <th scope="col">Observed</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.equation}>
              <th scope="row">{row.equation}</th>
              <td>{row.clean}</td>
              <td>{row.error}</td>
              <td>{row.observed}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        These are separate toy models for geometric structure and noise. Real
        Module-LWE uses structured polynomial arithmetic, larger parameters, and
        sampled errors. Neither example estimates security.{" "}
        <a href="https://doi.org/10.6028/NIST.FIPS.203">FIPS 203 §§3 and 8</a>
      </p>
    </section>
  );
}
