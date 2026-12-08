import { useState } from "react";
import { cbomInventory } from "../../../fixtures/learning/cbom-inventory";
import { ProvenanceLabel } from "../../components/LearningUi";
import { generateSyntheticCbom } from "../../domain/cbom";

export function CbomInspector() {
  const [bom, setBom] = useState<ReturnType<typeof generateSyntheticCbom>>();
  const [selected, setSelected] = useState(0);
  const asset = bom?.components[selected];

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="cbom-inspector"
    >
      <h2 id="cbom-inspector" style={{ scrollMarginTop: "5rem" }}>
        Generate and inspect a CycloneDX CBOM
      </h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Generate a CycloneDX 1.7 JSON
        document from {cbomInventory.length} selected learning records. Each
        component carries its synthetic evidence description. The key record
        contains metadata about a fictional vault reference.
      </p>
      <div>
        <button
          className="primary"
          onClick={() => {
            setBom(generateSyntheticCbom(cbomInventory));
            setSelected(0);
          }}
        >
          Generate example CBOM
        </button>
      </div>
      <p role="status">
        {bom &&
          `CycloneDX ${bom.specVersion} document generated with ${bom.components.length} cryptographic assets.`}
      </p>
      {bom && asset && (
        <>
          <label>
            Component to inspect{" "}
            <select
              value={selected}
              onChange={(event) => setSelected(Number(event.target.value))}
            >
              {bom.components.map((component, index) => (
                <option key={component["bom-ref"]} value={index}>
                  {component.name}
                </option>
              ))}
            </select>
          </label>
          <dl>
            <dt>Asset type</dt>
            <dd>{asset.cryptoProperties.assetType}</dd>
            <dt>Evidence</dt>
            <dd>{asset.properties[0].value}</dd>
          </dl>
          <pre
            aria-label="Selected component JSON"
            style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
          >
            {JSON.stringify(asset, null, 2)}
          </pre>
          <div>
            <a
              className="ghost"
              download="cryptolab-example.cbom.json"
              href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(bom, null, 2))}`}
            >
              Download CycloneDX JSON
            </a>
          </div>
        </>
      )}
      <p>
        <a href="https://cyclonedx.org/docs/1.7/json/">
          CycloneDX 1.7 JSON reference
        </a>
      </p>
    </section>
  );
}
