import { useState } from "react";
import source from "../../../fixtures/learning/source-scan.js.txt?raw";
import { ProvenanceLabel } from "../../components/LearningUi";
import { scanToyCryptoSource } from "../../domain/sourceScan";

export function SourceScanWalkthrough() {
  const [findings, setFindings] =
    useState<ReturnType<typeof scanToyCryptoSource>>();
  const literalCount =
    findings?.filter(({ kind }) => kind === "literal").length ?? 0;

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="source-scan-walkthrough"
    >
      <h2 id="source-scan-walkthrough">Trace algorithms to source code</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Read the synthetic source and
        predict which lines name an algorithm at the point of use. The example
        uses two Node.js crypto APIs whose first argument chooses the algorithm.
      </p>
      <ol aria-label="Synthetic source lines">
        {source
          .trimEnd()
          .split("\n")
          .map((line, index) => (
            <li
              key={index}
              style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
            >
              <code>{line || " "}</code>
            </li>
          ))}
      </ol>
      <div>
        <button
          className="primary"
          onClick={() => setFindings(scanToyCryptoSource(source))}
        >
          Scan example source
        </button>
      </div>
      <p role="status">
        {findings &&
          `${literalCount} hard-coded algorithm arguments and ${findings.length - literalCount} unresolved call site.`}
      </p>
      {findings && (
        <>
          <p>
            <ProvenanceLabel kind="derived" /> Source evidence from the example
            scan
          </p>
          <ul aria-label="Source findings">
            {findings.map(({ line, api, argument, kind }) => (
              <li key={line}>
                Line {line} · <code>{api}</code> ·{" "}
                {kind === "literal" ? "Literal: " : "Unresolved identifier: "}
                <code>{argument}</code>
              </li>
            ))}
          </ul>
          <p>
            Trace <code>selectedDigest</code> to its configuration source to
            identify the configured algorithm. Use runtime evidence if your
            question is which algorithm the service actually used.
          </p>
        </>
      )}
      <p>
        This text matcher reads same-line declarations in the bundled example.
        It leaves import resolution, multiline calls, and runtime execution to
        inspection with other tools.
      </p>
      <p>
        <a href="https://nodejs.org/api/crypto.html#cryptocreatehashalgorithm-options">
          Node.js createHash
        </a>
        {" · "}
        <a href="https://nodejs.org/api/crypto.html#cryptocreatecipherivalgorithm-key-iv-options">
          Node.js createCipheriv
        </a>
      </p>
    </section>
  );
}
