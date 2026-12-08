# Respond to an unexpected algorithm advisory

For developers and migration planners who have completed [the simulation limits exercise](QUANTUM-SIMULATION-LIMITS.md). Allow five minutes. You will separate a change in a resource estimate from evidence of an incident, find which service matches the advisory, and reassess its migration plan.

## Triage the advisory

Open **Threat Simulator → Unexpected algorithm advisory**. Every advisory detail, system, and date is **hypothetical**. The advisory lowers a modeled resource estimate for attacking RSA key transport. A forwarded claim of production decryption goes beyond the advisory. Consult the fictional inventory to scope review to the document gateway that uses that mechanism.

The gateway requires a 10-year confidentiality lifetime and an estimated four-year migration. The team compares an original 18-year horizon with a separately chosen 11-year sensitivity case. These horizons illustrate a planning decision. A revised resource model by itself establishes neither a date nor observed exploitation.

| Planning case | Horizon | Derived margin |
| --- | --- | --- |
| Original assumption | 18 years | 4 years |
| Earlier sensitivity case | 11 years | −3 years |

Use the [Mosca comparison](MOSCA-INEQUALITY.md) to explain why the change in margin warrants revisiting the gateway’s schedule. Choose a response that retains confidentiality controls and verifies an approved migration path before rollout.

## Check your interpretation

- **What changed in the advisory?** A resource estimate. Confirm its assumptions and seek separate incident evidence if someone reports an actual breach.
- **Why scope the exercise to the gateway?** Its inventory entry matches the affected mechanism. The symmetric-only service’s entry falls outside the advisory’s scope.
- **What belongs in the decision record?** The advisory and its assumptions, the inventory match, the sensitivity case, the owner, and the tests that must pass before deployment.

## Reference and next step

The joint guidance describes using cryptographic inventory, data criticality, and system dependencies to prioritize transition planning. Source checked and human review approved December 8, 2026. [CISA, NSA, and NIST, *Quantum-Readiness: Migration to Post-Quantum Cryptography*](https://www.cisa.gov/sites/default/files/2023-08/Quantum-Readiness%20-%20Migration%20to%20Post-Quantum%20Cryptography_508c.pdf)

Continue with the [cryptographic asset taxonomy exercise](CRYPTOGRAPHIC-ASSET-TAXONOMY.md) in **Discovery & CBOM** to connect inventory evidence to a broader migration roadmap.
