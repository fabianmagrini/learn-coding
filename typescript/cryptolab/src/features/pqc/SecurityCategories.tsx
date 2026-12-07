import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  categoryBenchmarks,
  eligiblePqcSets,
  type PqcPurpose,
} from "../../domain/pqcCategories";

export function SecurityCategories() {
  const [purpose, setPurpose] = useState<PqcPurpose>("key establishment");
  const [minimum, setMinimum] = useState(3);
  const eligible = eligiblePqcSets(purpose, minimum);
  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="pqc-categories"
    >
      <h3 id="pqc-categories">Compare NIST security categories</h3>
      <p>
        <ProvenanceLabel kind="standard-defined" /> Categories compare the work
        required to break a security goal with a reference search problem. They
        are neither artifact lengths nor exact estimates of security in bits.
      </p>
      <table className="hybrid-compatibility-table">
        <caption>NIST reference problems</caption>
        <thead>
          <tr>
            <th scope="col">Category</th>
            <th scope="col">Reference work</th>
          </tr>
        </thead>
        <tbody>
          {categoryBenchmarks.map(({ category, benchmark }) => (
            <tr key={category}>
              <th scope="row">{category}</th>
              <td>{benchmark}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <fieldset className="choice-group">
        <legend>Required purpose</legend>
        {(["key establishment", "signatures"] as const).map((item) => (
          <label key={item}>
            <input
              type="radio"
              name="pqc-category-purpose"
              checked={purpose === item}
              onChange={() => setPurpose(item)}
            />{" "}
            {item === "signatures" ? "Digital signatures" : "Key establishment"}
          </label>
        ))}
      </fieldset>
      <label>
        Minimum claimed category{" "}
        <select
          value={minimum}
          onChange={(event) => setMinimum(Number(event.target.value))}
        >
          {categoryBenchmarks.map(({ category }) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
      <div role="status">
        <p>{eligible.length} options meet this illustrative filter.</p>
        <ul>
          {eligible.map(({ name, category }) => (
            <li key={name}>
              {name} (category {category})
            </li>
          ))}
        </ul>
      </div>
      <p>
        ML-KEM-768 and ML-DSA-65 both target category 3. The former establishes
        shared material, and the latter signs messages. SLH-DSA results group
        SHA2 and SHAKE variants, including the smaller-signature and
        faster-signing sets.
      </p>
      <p>
        <a href="https://csrc.nist.gov/Projects/Post-Quantum-Cryptography/Post-Quantum-Cryptography-Standardization/Evaluation-Criteria/Security-%28Evaluation-Criteria%29">
          NIST category criteria
        </a>
        {" · "}
        <a href="https://doi.org/10.6028/NIST.FIPS.203">FIPS 203 §8</a>
        {" · "}
        <a href="https://doi.org/10.6028/NIST.FIPS.204">FIPS 204 §4</a>
        {" · "}
        <a href="https://doi.org/10.6028/NIST.FIPS.205">FIPS 205 §11</a>
      </p>
    </section>
  );
}
