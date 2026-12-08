# Post-quantum migration learning path

For learners familiar with public and symmetric keys. Allow about 70 minutes, or take one exercise at a time. The [beginner path](BEGINNER-PATH.md) covers the foundations.

Open **Overview → Post-quantum migration learning path**. Use the exercises to develop a migration plan and record the assumptions behind it.

| Step | Time | What to practice |
| --- | --- | --- |
| [Mosca inequality](MOSCA-INEQUALITY.md) | 5 min | Compare planning margins under different hypothetical threat horizons. |
| [ML-KEM-768](ML-KEM-768.md) | 35 min | Identify public artifacts and explain what the shared material establishes. |
| Hybrid TLS handshake | 10 min | Identify which parts establish shared keys, authenticate the peer, and check the handshake. |
| Peer compatibility | 10 min | Explain when policy allows classical fallback and what happens when peers lack a shared group. |
| Format migration recovery | 10 min | Check authorized access to historical and new records before resuming writes. |

## Check your understanding

- **Does a hypothetical horizon predict the arrival of a capable quantum computer?** Treat it as a planning input. Compare several horizons to see how the margin changes.
- **Where does peer authentication come from?** Find the certificate and handshake authentication steps in the hybrid TLS walkthrough. ML-KEM supplies shared key material.
- **What should block resumption after a migration failure?** Keep writes paused until compatibility and recovery checks cover the records and formats the service must support.

## Next step

Human review approved December 9, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m11--learning-paths-navigation-and-glossary) connects discovery evidence with AI-assisted review.
