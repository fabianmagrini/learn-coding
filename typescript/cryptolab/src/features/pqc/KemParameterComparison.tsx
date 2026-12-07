import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { assessKemBudget } from "../../domain/kemParameters";

export function KemParameterComparison() {
  const [budget, setBudget] = useState(1800);
  const [minimum, setMinimum] = useState(3);
  const comparison = assessKemBudget(budget, minimum);
  const matches = comparison
    .filter(({ fitsBudget, meetsCategory }) => fitsBudget && meetsCategory)
    .map(({ name }) => name);

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="kem-comparison"
    >
      <h3 id="kem-comparison">Compare ML-KEM parameter sets</h3>
      <p>
        <ProvenanceLabel kind="standard-defined" /> FIPS 203 specifies artifact
        lengths and describes the security categories each parameter set is
        designed to meet. All three produce 32-byte shared secrets, but they
        target different categories.
      </p>
      <table className="hybrid-compatibility-table">
        <caption>ML-KEM parameter sets and artifact sizes</caption>
        <thead>
          <tr>
            <th scope="col">Artifact or property</th>
            {comparison.map(({ name }) => (
              <th key={name} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(
            [
              ["Encapsulation key (bytes)", "encapsulationKey"],
              ["Decapsulation key (bytes)", "decapsulationKey"],
              ["Ciphertext (bytes)", "ciphertext"],
              ["Shared secret (bytes)", "sharedSecret"],
              ["Claimed security category", "category"],
              ["Public artifact subtotal (bytes, derived)", "publicBytes"],
            ] as const
          ).map(([label, field]) => (
            <tr key={field}>
              <th scope="row">{label}</th>
              {comparison.map((item) => (
                <td key={item.name}>{item[field]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        <ProvenanceLabel kind="hypothetical" /> Choose constraints for a
        synthetic protocol. The byte budget covers one encapsulation key and one
        ciphertext. It excludes framing and authentication.
      </p>
      <label>
        Public artifact budget{" "}
        <select
          value={budget}
          onChange={(event) => setBudget(Number(event.target.value))}
        >
          <option value={1500}>1500 bytes</option>
          <option value={1800}>1800 bytes</option>
          <option value={2400}>2400 bytes</option>
          <option value={3200}>3200 bytes</option>
        </select>
      </label>
      <label>
        Minimum security category{" "}
        <select
          value={minimum}
          onChange={(event) => setMinimum(Number(event.target.value))}
        >
          <option value={1}>Category 1</option>
          <option value={3}>Category 3</option>
          <option value={5}>Category 5</option>
        </select>
      </label>
      <p role="status">
        {matches.length
          ? `Meets both constraints: ${matches.join(", ")}.`
          : "No parameter set meets both constraints."}
      </p>
      <p>
        At category 5, try increasing the budget from 2400 to 3200 bytes.
        ML-KEM-1024 needs 3136 bytes for the two public artifacts, 864 more than
        ML-KEM-768. This exercise compares specification values without
        measuring provider performance.{" "}
        <a href="https://doi.org/10.6028/NIST.FIPS.203">
          FIPS 203 §8 and Table 3
        </a>
      </p>
    </section>
  );
}
