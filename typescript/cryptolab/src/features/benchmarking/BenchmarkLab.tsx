import { CircleDot, RefreshCw } from "lucide-react";
import { useState } from "react";
import { LabShell, Pill } from "../../components/LabUi";
import { signatureData } from "../../data";
import {
  digestMethod,
  runDigestBenchmark,
  summarizeBatchDurations,
} from "../../domain/benchmark";

export function BenchmarkLab() {
  const [running, setRunning] = useState(false);
  const [samples, setSamples] = useState<number[]>([]);
  const [failed, setFailed] = useState(false);
  const summary = summarizeBatchDurations(samples);

  async function run() {
    setRunning(true);
    setSamples([]);
    setFailed(false);
    try {
      const input = new Uint8Array(digestMethod.bytes);
      setSamples(
        await runDigestBenchmark(
          () => crypto.subtle.digest("SHA-256", input),
          () => performance.now(),
        ),
      );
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
          Browser Web Crypto hashes the same {digestMethod.bytes / 1024} KiB
          zero-filled buffer. Each run performs {digestMethod.warmupOperations}{" "}
          untimed warm-up operations, then measures {digestMethod.samples}{" "}
          batches of {digestMethod.operationsPerSample} sequential operations.
        </p>
        <p>
          Input allocation stays outside the timed batches. Each sample includes
          browser API and promise overhead. Timings vary with the device, timer
          resolution, and competing work.
        </p>
        <div>
          <button className="primary" disabled={running} onClick={run}>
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
              The median averages the middle two batches. P75 and P95 use
              nearest rank. With eight observations, P95 is the slowest batch in
              this run.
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
      <div className="benchmark-head">
        <div>
          <Pill tone="amber">Size comparison</Pill>
          <h2>Digital signature payload</h2>
          <p>Raw signature bytes, excluding protocol and encoding overhead.</p>
        </div>
      </div>
      <section className="panel chart">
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
    </LabShell>
  );
}
