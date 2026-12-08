import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";

const baseTwo = {
  base: 2,
  residues: "1, 2, 4, 8, 1",
  order: 4,
  halfPower: 4,
  gcds: "gcd(3, 15) = 3 and gcd(5, 15) = 5.",
  outcome: "Nontrivial factors: 3 and 5.",
};

const baseFourteen = {
  base: 14,
  residues: "1, 14, 1",
  order: 2,
  halfPower: 14,
  gcds: "gcd(13, 15) = 1 and gcd(15, 15) = 15.",
  outcome: "Trivial divisors only. Try base 2.",
};

export function ShorDemonstration() {
  const [example, setExample] = useState(baseTwo);
  const [revealed, setRevealed] = useState(false);

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="shor-demo"
    >
      <h2 id="shor-demo">Small Shor demonstration</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Work with the fixed toy integer
        15. Choose a base and predict how many powers it takes for the remainder
        to return to 1, starting from exponent zero.
      </p>
      <p>
        Shor’s quantum step finds the order, the smallest positive exponent that
        gives remainder 1. Here, a short arithmetic trace supplies that order so
        you can focus on the classical factor-recovery step.
      </p>
      <label>
        Toy base{" "}
        <select
          value={example.base}
          onChange={(event) => {
            setExample(event.target.value === "2" ? baseTwo : baseFourteen);
            setRevealed(false);
          }}
        >
          <option value={2}>2</option>
          <option value={14}>14</option>
        </select>
      </label>
      <div>
        <button
          className="primary"
          onClick={() => setRevealed(true)}
          disabled={revealed}
        >
          Reveal order and factors
        </button>
      </div>
      <div role="status">
        {revealed && (
          <>
            <p>
              <ProvenanceLabel kind="derived" /> Remainders from exponent zero:{" "}
              {example.residues}. Order: {example.order}.
            </p>
            <p>
              The power at half the order is {example.halfPower} modulo 15.
              Compute the greatest common divisors after subtracting and adding
              one. {example.gcds} <strong>{example.outcome}</strong>
            </p>
          </>
        )}
      </div>
      <details>
        <summary>Why can an even order fail to give factors?</summary>
        <p>
          For base 14, the power at half the order is already one less than 15.
          Adding one produces 15 itself. The two greatest common divisors are 1
          and 15, so they give no proper factor.
        </p>
      </details>
      <p>
        The two precomputed traces illustrate order-finding and factor recovery.
        They give no estimate of hardware requirements or the time needed to
        factor a production key.
      </p>
      <p>
        <a href="https://arxiv.org/abs/quant-ph/9508027">
          Peter Shor · Original factoring paper, §5
        </a>
      </p>
    </section>
  );
}
