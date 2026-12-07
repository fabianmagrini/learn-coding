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
      <h3 id="kem-comparison">Compare ML-KEM-512 and ML-KEM-768</h3>
      <p>
        <ProvenanceLabel kind="standard-defined" /> FIPS 203 specifies artifact
        lengths and describes the security categories each parameter set is
        designed to meet. Both produce 32-byte shared secrets, but they target
        different categories.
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
        </select>
      </label>
      <p role="status">
        {matches.length
          ? `Meets both constraints: ${matches.join(", ")}.`
          : "Neither parameter set meets both constraints."}
      </p>
      <p>
        Try an 1800-byte budget with a category 3 minimum. ML-KEM-512 fits the
        byte budget but misses the category, and ML-KEM-768 meets the category
        but needs more bytes. Equivalent output length does not imply equivalent
        security. This is a specification comparison, not a provider benchmark.{" "}
        <a href="https://doi.org/10.6028/NIST.FIPS.203">
          FIPS 203 §8 and Table 3
        </a>
      </p>
    </section>
  );
}
