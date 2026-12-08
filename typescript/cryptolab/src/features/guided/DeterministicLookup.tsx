import { useState } from "react";
import { cbomInventory } from "../../../fixtures/learning/cbom-inventory";
import { ProvenanceLabel } from "../../components/LearningUi";
import { generateSyntheticCbom } from "../../domain/cbom";
import { inspectCbomComponent } from "../../domain/cbomLookup";

const { components } = generateSyntheticCbom(cbomInventory);
const references = [
  "protocol-portal-tls",
  "material-record-key",
  "protocol-unlisted",
];
const codeStyle = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;

type Execution = {
  output: string;
  repeated: boolean;
};

export function DeterministicLookup() {
  const [reference, setReference] = useState(references[0]);
  const [current, setCurrent] = useState<Execution>();
  const input = { reference };

  function run() {
    const output = JSON.stringify(
      inspectCbomComponent(components, input),
      null,
      2,
    );
    setCurrent({ output, repeated: current?.output === output });
  }

  return (
    <section
      className="panel lesson-stack"
      aria-labelledby="deterministic-lookup"
    >
      <h2 id="deterministic-lookup">Rerun a deterministic evidence tool</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> This read-only lookup searches
        one synthetic CBOM by exact component reference. Run the same request
        twice, then change the reference and compare the response.
      </p>
      <label>
        Component reference{" "}
        <select
          value={reference}
          onChange={(event) => {
            setReference(event.target.value);
            setCurrent(undefined);
          }}
        >
          {references.map((id) => (
            <option key={id}>{id}</option>
          ))}
        </select>
      </label>
      <pre aria-label="Lookup request" style={codeStyle}>
        {JSON.stringify({ tool: "inspect_cbom_component", input }, null, 2)}
      </pre>
      <div>
        <button className="primary" onClick={run}>
          Run component lookup
        </button>
      </div>
      <p role="status">
        {current &&
          (current.repeated
            ? "Same input and snapshot: response matched byte for byte."
            : "Response recorded. Rerun the lookup to compare.")}
      </p>
      {current && (
        <pre aria-label="Lookup response" style={codeStyle}>
          {current.output}
        </pre>
      )}
      <p>
        Keep the request, snapshot, and response together when citing a result.
        A missing reference describes this snapshot; use other evidence for
        broader inventory claims.
      </p>
    </section>
  );
}
