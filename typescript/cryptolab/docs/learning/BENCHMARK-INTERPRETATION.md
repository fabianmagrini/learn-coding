# Interpret a CryptoLab benchmark

For developers and students who have run a browser benchmark or want to practice reading one. Allow about 10 minutes. You can work through the example without starting the app. By the end, you can explain a batch timing, distinguish throughput from per-request latency, and write a conclusion that preserves the measurement conditions.

## Read the evidence

| Question | Evidence to use | What to report |
| --- | --- | --- |
| How long did a batch take? | Measured elapsed batch durations and derived median, P75, and P95 | Milliseconds per batch, batch size, and sample count |
| How much work finished in a second? | Derived throughput from the completed digest count and elapsed time | Digests per second, workload size, and number of requests in flight |
| Will the modeled artifacts fit? | Standard-defined raw byte lengths and derived protocol subtotals | Chosen fixtures, subtotal scope, and assumed limit |

See the [browser benchmark methodology](../EXPERIMENT-RUNTIME.md#browser-benchmarking) for the exact workload, timing boundaries, and labels used by the lab.

## Compare two runs

1. Open **Benchmarking → Repeat a SHA-256 benchmark**. Keep the tab visible, run twice in the same browser, and record both results before starting another run. Note the device, reported browser and provider, and any competing work or visibility changes you observed.
2. Compare the median and examine the eight batch times. If the slowest batch differs between runs, repeat under similar conditions. Report the spread you observed and any conditions you could reproduce.
3. Run **Compare digest throughput** twice. Record elapsed time and digests per second for both modes. The concurrent mode uses groups of four and always runs second. Repeatability under that order is evidence about the local comparison. To investigate ordering effects, design a follow-up that alternates which mode runs first.
4. In **Compare protocol byte budgets**, raise the certificate-chain fixture, then change the JWT field limit. Describe which result each input affects. To size a deployment, gather encoded artifact lengths and limits from the actual path.

Use this template to report a result in one sentence. “On [device and browser] using Browser Web Crypto, [metric and unit] was [observed result] for [input, sample count, and scheduling mode] under [recorded conditions].”

## Worked example

These are **illustrative** batch durations in ascending order. The median and P95 columns are **derived** using CryptoLab’s rules.

| Run | Batch times (ms) | Median (ms) | P95 (ms) |
| --- | --- | --- | --- |
| A | 2, 2, 3, 3, 3, 4, 4, 5 | 3 | 5 |
| B | 2, 2, 3, 3, 3, 4, 4, 12 | 3 | 12 |

Both medians average the fourth and fifth values. With eight samples, P95 is the eighth value. Only the slowest observed batch differs. This sample gives no basis for attributing the difference to the hash implementation or estimating a production request percentile.

## Check your interpretation

- **If both runs have the same median, did their batch timings behave identically?** The median describes the center. In the example, the slowest batch changed from 5 ms to 12 ms. Inspect individual samples to see which observations moved.
- **If concurrent throughput is higher, did individual requests finish faster?** Throughput counts completions per unit time. An individual request may still take longer. Measure request latency separately.
- **Does a JWT that fits the sample limit establish interoperability?** The result applies to the selected fixtures and the modeled Authorization value. Verify encoded tokens and request acceptance through the relevant client, intermediaries, and server.

## References and next step

Sources checked and human review approved December 8, 2026.

- The browser timer’s definition and resolution are documented by W3C. [High Resolution Time](https://www.w3.org/TR/hr-time/#dom-performance-now)
- The lab’s implementation defines warm-up, batch size, percentile rank, and scheduling. [Benchmark implementation](../../src/domain/benchmark.ts)
- Continue by planning measurements at the deployment boundary you care about. For example, combine a [protocol-size comparison](../EXPERIMENT-RUNTIME.md#browser-benchmarking) with request-level telemetry from representative traffic.
