import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { compareArtifactWorkloads } from "../../domain/artifactWorkload";

export function ArtifactWorkload() {
  const [exchanges, setExchanges] = useState(1);
  const [signatures, setSignatures] = useState(1);
  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="artifact-workload"
    >
      <h2 id="artifact-workload">Compare artifact bytes across a workload</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Each exchange counts one
        encapsulation key, one ciphertext, one verification key, and the
        selected number of signatures.
      </p>
      <p>
        <ProvenanceLabel kind="derived" /> Workload totals multiply raw lengths
        from the standards by the selected counts.
      </p>
      <label>
        Exchange count{" "}
        <select
          value={exchanges}
          onChange={(event) => setExchanges(Number(event.target.value))}
        >
          {[1, 10, 100].map((count) => (
            <option key={count}>{count}</option>
          ))}
        </select>
      </label>
      <label>
        Signatures per exchange{" "}
        <select
          value={signatures}
          onChange={(event) => setSignatures(Number(event.target.value))}
        >
          {[1, 2, 5].map((count) => (
            <option key={count}>{count}</option>
          ))}
        </select>
      </label>
      <table className="hybrid-compatibility-table">
        <caption>Modeled workload bytes</caption>
        <thead>
          <tr>
            <th scope="col">Parameter pair</th>
            <th scope="col">Public keys</th>
            <th scope="col">Ciphertexts</th>
            <th scope="col">Signatures</th>
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          {compareArtifactWorkloads(exchanges, signatures).map((row) => (
            <tr key={row.signerName}>
              <th scope="row">
                {row.kemName} + {row.signerName}
              </th>
              {[row.keys, row.ciphertexts, row.signatures, row.total].map(
                (bytes, index) => (
                  <td key={index}>{bytes}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Increasing signatures per exchange affects only the signature column.
        These illustrative pairs have different security categories. The totals
        exclude framing, certificates, encoding overhead, and retransmission.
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
