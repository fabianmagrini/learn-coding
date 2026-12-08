import { useState } from "react";
import type { PqcPurpose } from "../../domain/pqcCategories";
import { shortlistPqc } from "../../domain/pqcShortlist";

export function PqcSelectionGuide() {
  const [purpose, setPurpose] = useState<PqcPurpose>("key establishment");
  const [minimum, setMinimum] = useState(3);
  const [budget, setBudget] = useState(2400);
  const candidates = shortlistPqc(purpose, minimum, budget);

  return (
    <section className="panel lesson-stack" aria-labelledby="pqc-selection">
      <h3 id="pqc-selection">Shortlist post-quantum parameters</h3>
      <p>
        Start with the purpose, required category, and available bytes. This
        guide covers the parameter sets in CryptoLab’s artifact comparisons.
      </p>
      <label>
        Required operation{" "}
        <select
          value={purpose}
          onChange={(event) =>
            setPurpose(
              event.target.value === "signatures"
                ? "signatures"
                : "key establishment",
            )
          }
        >
          <option value="key establishment">Key establishment</option>
          <option value="signatures">Digital signatures</option>
        </select>
      </label>
      <label>
        Required category{" "}
        <select
          value={minimum}
          onChange={(event) => setMinimum(Number(event.target.value))}
        >
          {[1, 2, 3, 4, 5].map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>
      <label>
        Exchange byte limit{" "}
        <select
          value={budget}
          onChange={(event) => setBudget(Number(event.target.value))}
        >
          {[1600, 2400, 3200, 6000, 18000].map((bytes) => (
            <option key={bytes} value={bytes}>
              {bytes} bytes
            </option>
          ))}
        </select>
      </label>
      <p>
        Count one encapsulation key and ciphertext for a KEM, or one
        verification key and signature for signing. Certificates and framing
        need their own budget.
      </p>
      <div role="status">
        <p>
          {candidates.length
            ? "Parameter sets within these constraints"
            : "No parameter sets fit these constraints."}
        </p>
        {candidates.length > 0 && (
          <ul>
            {candidates.map(({ name, bytes }) => (
              <li key={name}>
                {name} ({bytes} bytes)
              </li>
            ))}
          </ul>
        )}
      </div>
      <h4>Checks before choosing a provider</h4>
      <ol>
        <li>
          Confirm the protocol and both peers support the exact parameter set
          and encodings.
        </li>
        <li>
          Run interoperability checks for the implementations and directions you
          intend to deploy.
        </li>
        <li>
          Measure full wire size and performance for your configuration, then
          record the selection and rollout criteria.
        </li>
      </ol>
    </section>
  );
}
