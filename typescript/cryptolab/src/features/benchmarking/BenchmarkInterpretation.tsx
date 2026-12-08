import { ProvenanceLabel } from "../../components/LearningUi";

export function BenchmarkInterpretation() {
  return (
    <section
      className="panel lesson-stack"
      aria-labelledby="benchmark-interpretation"
    >
      <h2 id="benchmark-interpretation">Interpret your benchmark</h2>
      <ol>
        <li>
          Run the same workload twice with this tab visible. Record the
          provider, browser, workload, and any change in conditions.
        </li>
        <li>
          Compare the median and the slowest batch. With eight batches, the
          reported P95 is that single slowest batch. Inspect the individual
          times before drawing a conclusion.
        </li>
        <li>
          Report throughput in digests per second and batch duration in
          milliseconds per batch. A protocol budget instead answers which
          modeled artifacts fit within a byte limit.
        </li>
      </ol>
      <p>
        <ProvenanceLabel kind="illustrative" /> Two runs both have a 3 ms
        median. Their P95 values are 5 ms and 12 ms. What changed?
      </p>
      <details>
        <summary>Reveal interpretation</summary>
        <p>
          The middle of the batch timings stayed the same while the slowest
          observed batch took longer. Repeat under comparable conditions before
          attributing the difference. To assess a production latency target,
          collect request-level timings under representative traffic.
        </p>
      </details>
    </section>
  );
}
