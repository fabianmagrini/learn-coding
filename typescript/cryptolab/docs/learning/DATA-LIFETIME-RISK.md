# Prioritize migration by data lifetime

For developers and migration planners familiar with the [Mosca calculator](MOSCA-INEQUALITY.md). Allow five minutes. Compare confidentiality lifetime and migration lead time across three synthetic services, then test how changes to the assumptions affect the priority.

## Compare the records

Open **Threat Simulator → Prioritize by data lifetime**. The exercise assumes comparable exposure and applies one triage rule: start with the smallest planning margin. The **illustrative** records have fictional confidentiality requirements and lead times.

| Record type | Confidentiality lifetime | Migration lead time | Derived margin at a 12-year horizon |
| --- | --- | --- | --- |
| Research records | 10 years | 2 years | 0 years |
| Partner records | 5 years | 9 years | −2 years |
| Support transcripts | 1 year | 1 year | 10 years |

Margin equals the threat horizon minus the sum of lifetime and migration lead time. [Mosca’s security shelf life and migration model](https://eprint.iacr.org/2015/1075)

1. Predict which record type has the smallest margin, then choose it to reveal the calculations.
2. Expedite partner-record migration from nine years to four. Predict the new priority and check it. The partner-record margin rises to three years. The research-record margin stays at zero.
3. Move the shared horizon from 12 to 16 years. Every margin increases by four years. Compare which record still has the smallest margin.

## Check your interpretation

- **Should the longest-lived records always go first?** Partner records have a shorter lifetime in the original scenario but a longer migration, giving them the smallest margin.
- **Can changing only the shared horizon rearrange this ranking?** No. Adding the same amount to every margin preserves their order. Changing a service’s migration lead time can move its position.
- **Does this exercise set a real migration order?** It applies one declared rule to comparable synthetic exposures. A deployment decision also needs evidence about the systems, impact, migration dependencies, and the uncertainty of each estimate.

## Next step

Source checked and human review approved December 8, 2026. Continue with the [quantum simulation limits exercise](QUANTUM-SIMULATION-LIMITS.md) to match conclusions to the evidence available in each model.
