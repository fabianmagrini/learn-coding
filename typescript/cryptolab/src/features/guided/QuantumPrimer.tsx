import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";

const circuits = [
  {
    id: "one-gate",
    label: "One Hadamard, then measure",
    outcome: "0: 50%. 1: 50%.",
    explanation:
      "One Hadamard prepares equal amplitudes for 0 and 1. Squaring their magnitudes gives equal probabilities.",
  },
  {
    id: "two-gates",
    label: "Two Hadamards, then measure",
    outcome: "0: 100%. 1: 0%.",
    explanation:
      "At the second Hadamard, the two contributions to amplitude 0 add and the two contributions to amplitude 1 cancel.",
  },
  {
    id: "measure-between",
    label: "Measure between the Hadamards and again at the end",
    outcome: "0: 50%. 1: 50%.",
    explanation:
      "The first measurement leaves a definite 0 or 1. Applying a Hadamard to either measured state gives equal probabilities at the final measurement.",
  },
] as const;

export function QuantumPrimer() {
  const [circuit, setCircuit] = useState<(typeof circuits)[number]>(
    circuits[0],
  );

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="quantum-primer"
    >
      <h2 id="quantum-primer">Quantum computing primer</h2>
      <p>
        For developers new to quantum computing · 5 minutes · No quantum
        hardware required
      </p>
      <p>
        Measuring a classical bit in this exercise gives its stored value. A
        qubit can have amplitudes for both outcomes, but measurement in the 0
        and 1 basis returns one bit. Gates change amplitudes, which can add or
        cancel before measurement.
      </p>
      <p>
        <ProvenanceLabel kind="illustrative" /> Each circuit starts with one
        ideal qubit in state 0. Predict the chance of getting 1 if you apply a
        second Hadamard before measuring.
      </p>
      <fieldset>
        <legend>Compare circuits</legend>
        {circuits.map((option) => (
          <div key={option.id}>
            <label>
              <input
                type="radio"
                name="quantum-primer-circuit"
                checked={option.id === circuit.id}
                onChange={() => setCircuit(option)}
              />{" "}
              {option.label}
            </label>
          </div>
        ))}
      </fieldset>
      <div role="status">
        <p>
          <ProvenanceLabel kind="derived" /> Final measurement ·{" "}
          {circuit.outcome}
        </p>
        <p>{circuit.explanation}</p>
      </div>
      <details>
        <summary>Check your understanding</summary>
        <p>
          Why do two Hadamards yield different statistics when we measure in
          between? The intermediate measurement replaces the superposition with
          a definite outcome. Without it, both amplitudes enter the second gate
          and can interfere.
        </p>
      </details>
      <p>
        These are exact probabilities for an ideal circuit. The example omits
        physical noise, hardware constraints, and the resources a cryptographic
        attack would require. Continue with Shor’s algorithm to see why a
        complete quantum algorithm needs more than a single interference step.
      </p>
      <p>
        <a href="https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information">
          IBM Quantum Learning · Single-qubit states, gates, and measurement
        </a>
      </p>
    </section>
  );
}
