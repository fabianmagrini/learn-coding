# Software-engineer learning path

For developers who can distinguish hashing, encryption, and signatures. Allow about 35 minutes. If any of those concepts are new, start with the [beginner path](BEGINNER-PATH.md).

Open **Overview → Software-engineer learning path**. Each link opens the exercise in its lab.

| Step | Time | What you’ll practice |
| --- | --- | --- |
| HKDF context | 10 min | Change context or salt independently and compare derived output. |
| Transcript binding | 5 min | Hold the input material fixed while changing the transcript. Explain which context the exercise binds to the keys. |
| Record-format migration | 10 min | Compare reader compatibility at each phase. Identify the checks that justify cutover. |
| Digest throughput | 10 min | Compare the same workload in two scheduling modes and describe the measurement conditions. |

## Check your understanding

- **Where can cross-purpose key derivation go wrong?** Review which inputs distinguish one purpose from another and how both peers agree on them.
- **What evidence supports retiring old readers?** Review whether the migrated readers can access historical and new records and whether the measured rollout gates pass.
- **What do you record with a throughput comparison?** Include the provider, input size, scheduling modes, and run conditions. [Benchmark interpretation guide](BENCHMARK-INTERPRETATION.md)

## Next step

Human review approved December 9, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m11--learning-paths-navigation-and-glossary) builds the security-engineer path.
