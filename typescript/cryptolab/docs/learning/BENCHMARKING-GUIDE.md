# Plan a cryptographic benchmark and byte-budget review

For developers and reviewers familiar with the [cryptography fundamentals](CRYPTOGRAPHY-FUNDAMENTALS.md). Allow 20 minutes. Use the live benchmarking lab or calculate the worked examples offline.

You will choose a metric that answers a deployment question, capture comparable conditions, and identify what evidence the lab leaves to a follow-up.

## Define the question before running

| If you need to know… | Record… |
| --- | --- |
| The time to finish a fixed batch | The input size, warm-up, operations per batch, individual batch times, and summary statistics |
| How much work finishes per second under a scheduling mode | The completed count, elapsed time, concurrency limit, and run order |
| Whether a protocol fits a request or handshake budget | The encoded artifacts counted, their scope, and the relevant deployment limit |

Write down the provider, operation, hardware and browser, and what the timer includes. Keep the workload and conditions comparable or note what changed. The browser lab times Web Crypto together with browser and scheduling overhead. Its timer resolution depends on the environment. [Experiment runtime](../EXPERIMENT-RUNTIME.md#browser-benchmarking) · [W3C High Resolution Time](https://www.w3.org/TR/hr-time/#dom-performance-now)

## Run a timing comparison

In **Benchmarking → Repeat a SHA-256 benchmark**, repeat a run and capture each batch time before the next run replaces it. Use the [interpretation exercise](BENCHMARK-INTERPRETATION.md) to compare the typical batch and the slowest observed batch.

Then open **Compare digest throughput**. Both modes hash the same 256 KiB input 64 times after warm-up. The concurrent mode submits groups of four and runs second. Report the measured elapsed times and the derived rates. If the clock records no elapsed time, keep the rate unavailable. For a closer comparison, collect more runs and plan a follow-up with the order reversed.

**Offline example.** These durations are **illustrative**. If 64 digests finish in 80 ms sequentially and 64 ms concurrently, the derived rates are 800 digests/s and 1,000 digests/s. The latter is 25% higher for these assumptions. Each case measures a whole workload. A latency target needs measurements for individual requests.

## Check an encoded byte budget

In **Compare protocol byte budgets → Signed JWT and HTTP field value**, keep the modeled limit at 1,024 bytes and change only the raw signature fixture. The fixed header and claims are 32 and 256 bytes. The lab accounts for unpadded base64url, two periods, and the `Bearer ` prefix. [RFC 7515, compact serialization](https://www.rfc-editor.org/rfc/rfc7515.html#section-3.1)

| Illustrative signature input | Derived Authorization value | Fits the modeled limit? |
| --- | --- | --- |
| 64 bytes | 480 bytes | Yes |
| 2,420 bytes | 3,621 bytes | No |

Change the limit to 4,096 bytes. The Authorization value remains 3,621 bytes, and the modeled fit changes. Before deployment, measure actual encoded artifacts and check field limits at the client, intermediaries, and server. [RFC 9110, field limits](https://www.rfc-editor.org/rfc/rfc9110.html#section-5.4)

## Check your understanding

- **Which evidence supports a claim about throughput?** The same completed work and the corresponding elapsed times, with the provider and conditions recorded.
- **What does an assumed byte limit tell you?** It lets you compare the selected artifacts to a modeled constraint. Validate the actual limits and what they count before rollout.
- **Can these SHA-256 timings rank signature providers?** The benchmark measures a particular digest workload. Collect comparable measurements for the signature operations and providers you plan to compare.

## Continue

References checked and human review approved December 9, 2026. Continue with the [threat modelling guide](THREAT-MODELLING.md) to connect evidence to trust boundaries and controls.
