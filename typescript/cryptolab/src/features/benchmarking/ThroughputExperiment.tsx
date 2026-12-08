import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  digestMethod,
  runDigestThroughput,
  throughputMethod,
} from "../../domain/benchmark";

type ThroughputRun = {
  measurements: Awaited<ReturnType<typeof runDigestThroughput>>;
  environment: string;
};

type Props = {
  running: boolean;
  blocked: boolean;
  onRunningChange: (running: boolean) => void;
};

export function ThroughputExperiment({
  running,
  blocked,
  onRunningChange,
}: Props) {
  const [result, setResult] = useState<ThroughputRun>();
  const [failed, setFailed] = useState(false);

  async function run() {
    onRunningChange(true);
    setResult(undefined);
    setFailed(false);
    try {
      const input = new Uint8Array(digestMethod.bytes);
      const environment = navigator.userAgent || "Browser details unavailable";
      const measurements = await runDigestThroughput(
        () => crypto.subtle.digest("SHA-256", input),
        () => performance.now(),
      );
      setResult({ measurements, environment });
    } catch {
      setFailed(true);
    } finally {
      onRunningChange(false);
    }
  }

  return (
    <section className="panel lesson-stack" aria-labelledby="digest-throughput">
      <h2 id="digest-throughput">Compare digest throughput</h2>
      <p>
        <ProvenanceLabel kind="measured" /> Browser Web Crypto hashes the same{" "}
        {digestMethod.bytes / 1024} KiB zero-filled buffer{" "}
        {throughputMethod.operations} times per run. After{" "}
        {digestMethod.warmupOperations} untimed warm-up calls per run, the
        sequential run awaits one digest at a time. The concurrent run submits
        groups of {throughputMethod.concurrentLimit} and waits for each group to
        finish before starting the next.
      </p>
      <p>
        Predict which run will complete more digests per second. The comparison
        runs sequential first, then concurrent. The browser decides how to
        schedule the work, so overlapping requests may improve or reduce
        throughput.
      </p>
      <div>
        <button className="primary" disabled={running || blocked} onClick={run}>
          {running ? "Comparing…" : "Run throughput comparison"}
        </button>
      </div>
      <p role="status">
        {running
          ? "Measuring both runs…"
          : failed
            ? "The throughput comparison failed. Try again."
            : result
              ? "Both throughput runs completed."
              : "Ready to compare."}
      </p>
      {result && (
        <>
          <dl>
            {(
              [
                ["Sequential", result.measurements.sequential],
                ["Concurrent", result.measurements.concurrent],
              ] as const
            ).map(([label, measurement]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {measurement.elapsedMs.toFixed(2)} ms ·{" "}
                  {measurement.operationsPerSecond === undefined
                    ? "Rate unavailable at this timer resolution"
                    : `${measurement.operationsPerSecond.toFixed(1)} digests/s`}
                </dd>
              </div>
            ))}
          </dl>
          <p style={{ overflowWrap: "anywhere" }}>
            Local SHA-256 measurements using performance.now() ·{" "}
            {result.environment}
          </p>
          <p>
            <ProvenanceLabel kind="derived" /> Digests per second divide the
            completed count by elapsed wall time. These rates describe the whole
            run. To measure how long an individual request takes under
            concurrent load, time each request separately.
          </p>
        </>
      )}
    </section>
  );
}
