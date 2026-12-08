import { useState } from "react";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";

const kinds = [
  ["algorithm", "Algorithm"],
  ["certificate", "Certificate"],
  ["protocol", "Protocol"],
  ["related-crypto-material", "Related cryptographic material"],
  ["library", "Software dependency"],
] as const;

const records = [
  {
    title: "AES-256-GCM configuration",
    kind: "algorithm",
    evidence:
      "Record the algorithm variant and the configured purpose. Here the fixture identifies authenticated encryption for stored records.",
  },
  {
    title: "API server TLS leaf certificate",
    kind: "certificate",
    evidence:
      "Record the issuer, expiry, and public-key algorithm from the certificate metadata.",
  },
  {
    title: "TLS 1.3 negotiated by the gateway",
    kind: "protocol",
    evidence:
      "Record the negotiated protocol version and the endpoint where it was observed.",
  },
  {
    title: "Opaque reference to a key held in a vault",
    kind: "related-crypto-material",
    evidence:
      "Record the reference, usage, and ownership as inventory metadata. Keep the key itself in the vault.",
  },
  {
    title: "Installed provider library and version",
    kind: "library",
    evidence:
      "Record the package identity and version and link it to the algorithms you have evidence the service uses.",
  },
] as const satisfies ReadonlyArray<{
  title: string;
  kind: (typeof kinds)[number][0];
  evidence: string;
}>;

export function AssetTaxonomy() {
  const [recordIndex, setRecordIndex] = useState(0);
  const [choice, setChoice] = useState<string>();
  const record = records[recordIndex];
  const expected = kinds.find(([id]) => id === record.kind);

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="crypto-asset-taxonomy"
    >
      <h2 id="crypto-asset-taxonomy">
        Classify cryptographic inventory records
      </h2>
      <p>
        <ProvenanceLabel kind="standard-defined" /> CycloneDX cryptographic
        asset types cover algorithms, certificates, protocols, and related
        cryptographic material. A provider library has its own software
        component record.
      </p>
      <p>
        <ProvenanceLabel kind="illustrative" /> Choose one of five synthetic
        inventory records and classify what it describes.
      </p>
      <label>
        Inventory record{" "}
        <select
          value={recordIndex}
          onChange={(event) => {
            setRecordIndex(Number(event.target.value));
            setChoice(undefined);
          }}
        >
          {records.map(({ title }, index) => (
            <option key={title} value={index}>
              {title}
            </option>
          ))}
        </select>
      </label>
      <ChoiceActivity
        name="crypto-asset-kind"
        prompt="What kind of record is this?"
        choices={kinds}
        selected={choice}
        onSelect={setChoice}
      />
      <div role="status">
        {choice && (
          <p>
            <strong>
              {choice === record.kind ? "Correct." : "Try again."}
            </strong>{" "}
            Classification: {expected?.[1]}. {record.evidence}
          </p>
        )}
      </div>
      <p>
        <a href="https://cyclonedx.org/docs/1.7/json/">
          CycloneDX 1.7 JSON reference · Cryptographic properties
        </a>
      </p>
    </section>
  );
}
