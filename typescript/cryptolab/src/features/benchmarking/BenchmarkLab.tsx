import { CircleDot, RefreshCw } from "lucide-react";
import { useState } from "react";
import { LabShell, Pill } from "../../components/LabUi";
import { ProvenanceLabel } from "../../components/LearningUi";
import { signatureData } from "../../data";
import { ArtifactWorkload } from "./ArtifactWorkload";
import { BenchmarkInterpretation } from "./BenchmarkInterpretation";
import { ProtocolBudget } from "./ProtocolBudget";
import { ThroughputExperiment } from "./ThroughputExperiment";
import {
  digestMethod,
  runDigestBenchmark,
  summarizeBatchDurations,
} from "../../domain/benchmark";

type BenchmarkRun = {
  samples: number[];
  startedAt: string;
  userAgent: string;
  logicalProcessors: number;
  visibilityAtStart: DocumentVisibilityState;
  visibilityAtEnd: DocumentVisibilityState;
};

export function BenchmarkLab() {
  const [running, setRunning] = useState(false);
  const [throughputRunning, setThroughputRunning] = useState(false);
  const [result, setResult] = useState<BenchmarkRun>();
  const [failed, setFailed] = useState(false);
  const samples = result?.samples ?? [];
  const summary = summarizeBatchDurations(samples);

  async function run() {
    setRunning(true);
    setResult(undefined);
    setFailed(false);
    try {
      const input = new Uint8Array(digestMethod.bytes);
      const startedAt = new Date().toISOString();
      const userAgent = navigator.userAgent;
      const logicalProcessors = navigator.hardwareConcurrency;
      const visibilityAtStart = document.visibilityState;
      const samples = await runDigestBenchmark(
        () => crypto.subtle.digest("SHA-256", input),
        () => performance.now(),
      );
      setResult({
        samples,
        startedAt,
        userAgent,
        logicalProcessors,
        visibilityAtStart,
        visibilityAtEnd: document.visibilityState,
      });
    } catch {
      setFailed(true);
    } finally {
      setRunning(false);
    }
  }

  return (
    <LabShell
      no="05"
      title="Cryptographic benchmarking"
      sub="Measure the resource costs hidden behind an algorithm choice."
      tag="LOCAL BENCHMARK"
    >
      <section
        className="panel lesson-stack"
        aria-labelledby="digest-benchmark"
      >
        <h2 id="digest-benchmark">Repeat a SHA-256 benchmark</h2>
        <p>
          <ProvenanceLabel kind="measured" /> Browser Web Crypto hashes the same{" "}
          {digestMethod.bytes / 1024} KiB zero-filled buffer. Each run performs{" "}
          {digestMethod.warmupOperations} untimed warm-up operations, then
          measures {digestMethod.samples} batches of{" "}
          {digestMethod.operationsPerSample} sequential operations.
        </p>
        <p>
          Input allocation stays outside the timed batches. Each sample includes
          browser API and promise overhead. Timings vary with the device, timer
          resolution, and competing work.
        </p>
        <div>
          <button
            className="primary"
            disabled={running || throughputRunning}
            onClick={run}
          >
            <RefreshCw size={15} className={running ? "spin" : ""} />
            {running ? "Running…" : "Run benchmark"}
          </button>
        </div>
        <p role="status">
          {running
            ? "Warming up and measuring…"
            : failed
              ? "The benchmark failed. Try again."
              : samples.length
                ? `${samples.length} measured batches complete.`
                : "Ready to measure."}
        </p>
        {result && (
          <section aria-labelledby="benchmark-environment">
            <h3 id="benchmark-environment">Provider and run environment</h3>
            <dl style={{ overflowWrap: "anywhere" }}>
              <div>
                <dt>Provider</dt>
                <dd>Browser Web Crypto (SubtleCrypto)</dd>
              </div>
              <div>
                <dt>Operation</dt>
                <dd>SHA-256 digest</dd>
              </div>
              <div>
                <dt>Timer</dt>
                <dd>performance.now()</dd>
              </div>
              <div>
                <dt>Run started (UTC)</dt>
                <dd>
                  <time dateTime={result.startedAt}>{result.startedAt}</time>
                </dd>
              </div>
              <div>
                <dt>Browser-reported user agent</dt>
                <dd>{result.userAgent || "Unavailable"}</dd>
              </div>
              <div>
                <dt>Browser-reported logical processors</dt>
                <dd>{result.logicalProcessors || "Unavailable"}</dd>
              </div>
              <div>
                <dt>Page visibility at start and end</dt>
                <dd>
                  {result.visibilityAtStart} / {result.visibilityAtEnd}
                </dd>
              </div>
            </dl>
            <p>
              The browser may report reduced environment values. These details
              describe the local comparison conditions and stay with the result
              in this page session.
            </p>
          </section>
        )}
        {summary && (
          <section aria-labelledby="batch-summary">
            <h3 id="batch-summary">Batch timing summary</h3>
            <dl>
              <div>
                <dt>Median</dt>
                <dd>{summary.median.toFixed(2)} ms</dd>
              </div>
              <div>
                <dt>P75</dt>
                <dd>{summary.p75.toFixed(2)} ms</dd>
              </div>
              <div>
                <dt>P95</dt>
                <dd>{summary.p95.toFixed(2)} ms</dd>
              </div>
            </dl>
            <p>
              <ProvenanceLabel kind="derived" /> The median averages the middle
              two batches. P75 and P95 use nearest rank. With eight
              observations, P95 is the slowest batch in this run.
            </p>
          </section>
        )}
        {samples.length > 0 && (
          <ol aria-label="Measured batch durations">
            {samples.map((duration, index) => (
              <li key={index}>
                Batch {index + 1} · {duration.toFixed(2)} ms
              </li>
            ))}
          </ol>
        )}
      </section>
      <ThroughputExperiment
        running={throughputRunning}
        blocked={running}
        onRunningChange={setThroughputRunning}
      />
      <div className="benchmark-head">
        <div>
          <Pill tone="amber">Size comparison</Pill>
          <h2 id="signature-payload">Digital signature payload</h2>
          <p>Raw signature bytes, excluding protocol and encoding overhead.</p>
        </div>
      </div>
      <section
        className="panel chart hybrid-refresher-links"
        aria-labelledby="signature-payload"
      >
        <p>
          <ProvenanceLabel kind="standard-defined" /> Ed25519, ML-DSA, and
          SLH-DSA lengths come from their specifications.{" "}
          <a href="https://www.rfc-editor.org/rfc/rfc8032.html#section-5.1.6">
            RFC 8032
          </a>
          {" · "}
          <a href="https://doi.org/10.6028/NIST.FIPS.204">FIPS 204 Table 2</a>
          {" · "}
          <a href="https://doi.org/10.6028/NIST.FIPS.205">FIPS 205 Table 2</a>
        </p>
        <p>
          <ProvenanceLabel kind="derived" /> RSA-2048 uses a 2048-bit modulus.
          Dividing by eight gives its 256-byte signature length.{" "}
          <a href="https://www.rfc-editor.org/rfc/rfc8017.html#section-8.1.1">
            RFC 8017
          </a>
        </p>
        {signatureData.map((item) => (
          <div className="bar-row" key={item.name}>
            <span>{item.name}</span>
            <div>
              <i
                style={{
                  width: `${(item.bytes / 7856) * 100}%`,
                }}
                className={item.family === "PQC" ? "pqc-bar" : ""}
              />
            </div>
            <strong>{item.bytes.toLocaleString()} B</strong>
          </div>
        ))}
      </section>
      <div className="callout">
        <CircleDot />
        <div>
          <strong>Compare properties, not just bytes.</strong>
          <p>
            These schemes do not provide identical security levels, assumptions,
            or operational characteristics.
          </p>
        </div>
      </div>
      <ArtifactWorkload />
      <ProtocolBudget />
      <BenchmarkInterpretation />
    </LabShell>
  );
}
