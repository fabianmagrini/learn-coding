# Security-engineer learning path

For security engineers and reviewers familiar with TLS and the difference between static and runtime evidence. Allow about 25 minutes. The [software-engineer path](SOFTWARE-ENGINEER-PATH.md) covers implementation and migration prerequisites.

Open **Overview → Security-engineer learning path**. Each exercise practices a step in documenting and reviewing a decision for a fictional service.

| Step | Time | What to record |
| --- | --- | --- |
| [Certificate and TLS evidence](CERTIFICATE-AND-TLS-DISCOVERY.md) | 5 min | Endpoint, capture conditions, negotiated version, and comparison with intended policy |
| [Evidence confidence](DISCOVERY-EVIDENCE-CONFIDENCE.md) | 5 min | The exact claim, what supports it, and any follow-up |
| [Algorithm advisory](ALGORITHM-ADVISORY-SCENARIO.md) | 5 min | The affected mechanism, which inventory entry matches, and what changes in the plan |
| [Proposal verification and approval](HUMAN-APPROVAL-AND-AUDIT.md) | 10 min | The draft tested, which acceptance checks passed, and the explicit approval decision |

## Check your understanding

- **How should you report missing handshake evidence?** Record the observation as unavailable and arrange an authorized follow-up before deciding whether the endpoint matches policy.
- **What is the practical difference between a test result and approval?** A test describes the behavior of the draft for specific cases. Approval records a human decision for the verified draft.
- **What should a reviewer be able to retrace?** The source of each finding, the affected scope, the accepted proposal, and how it was verified.

## Next step

Human review approved December 9, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m11--learning-paths-navigation-and-glossary) builds a path for enterprise architects.
