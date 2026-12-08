import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { mlKemParameters } from "../../domain/kemParameters";
import {
  artifactBudget,
  signatureArtifactSizes,
} from "../../domain/pqcArtifactSizes";

export function PqcArtifactComparison() {
  const [kemIndex, setKemIndex] = useState(1);
  const [signerIndex, setSignerIndex] = useState(1);
  const [sendKey, setSendKey] = useState(true);
  const kem = mlKemParameters[kemIndex];
  const signer = signatureArtifactSizes[signerIndex];
  const budget = artifactBudget(kem, signer, sendKey);

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="pqc-artifacts"
    >
      <h3 id="pqc-artifacts">Compare post-quantum artifact sizes</h3>
      <p>
        <ProvenanceLabel kind="hypothetical" /> Model an exchange with one KEM
        key and ciphertext, plus one signature. Assume that omitting the
        verification key is permitted only because the verifier already has a
        trusted copy.
      </p>
      <label>
        Key establishment parameter set{" "}
        <select
          value={kemIndex}
          onChange={(event) => setKemIndex(Number(event.target.value))}
        >
          {mlKemParameters.map(({ name }, index) => (
            <option key={name} value={index}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Signing parameter set{" "}
        <select
          value={signerIndex}
          onChange={(event) => setSignerIndex(Number(event.target.value))}
        >
          {signatureArtifactSizes.map(({ name }, index) => (
            <option key={name} value={index}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={sendKey}
          onChange={(event) => setSendKey(event.target.checked)}
        />{" "}
        Include verification key bytes
      </label>
      <table className="hybrid-compatibility-table">
        <caption>
          Public artifact lengths and bytes counted in the model
        </caption>
        <thead>
          <tr>
            <th scope="col">Artifact</th>
            <th scope="col">Specified bytes</th>
            <th scope="col">Counted bytes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Encapsulation key</th>
            <td>{kem.encapsulationKey}</td>
            <td>{kem.encapsulationKey}</td>
          </tr>
          <tr>
            <th scope="row">KEM ciphertext</th>
            <td>{kem.ciphertext}</td>
            <td>{kem.ciphertext}</td>
          </tr>
          <tr>
            <th scope="row">Verification key</th>
            <td>{signer.publicKey}</td>
            <td>{sendKey ? signer.publicKey : 0}</td>
          </tr>
          <tr>
            <th scope="row">Signature</th>
            <td>{signer.signature}</td>
            <td>{signer.signature}</td>
          </tr>
        </tbody>
      </table>
      <p role="status">
        <ProvenanceLabel kind="derived" /> Selected payload subtotal:{" "}
        {budget.total} bytes ({budget.establishment} establishment,{" "}
        {budget.authentication} authentication).
      </p>
      <p>
        Compare ML-DSA-65 with SLH-DSA-SHA2-128f. The latter has a smaller
        public key and a larger signature. This accounting excludes
        certificates, framing, and transport overhead. Compare categories and
        protocol requirements separately.
      </p>
      <p>
        <a href="https://doi.org/10.6028/NIST.FIPS.203">FIPS 203 Table 3</a>
        {" · "}
        <a href="https://doi.org/10.6028/NIST.FIPS.204">FIPS 204 Table 2</a>
        {" · "}
        <a href="https://doi.org/10.6028/NIST.FIPS.205">FIPS 205 Table 2</a>
      </p>
    </section>
  );
}
