# AI and discovery learning path

For developers and reviewers who can read a source snippet and want practice evaluating AI-assisted findings. Allow about 30 minutes. The [security-engineer path](SECURITY-ENGINEER-PATH.md) offers more practice evaluating evidence and scoping a response.

Open **Overview → AI and discovery learning path**. Each exercise uses synthetic records or scripted drafts. Together they illustrate what to carry from discovery into review.

| Step | Time | What to record |
| --- | --- | --- |
| [Source scanning](CRYPTOGRAPHIC-SOURCE-SCAN.md) | 5 min | Source location, exact literal, or unresolved reference |
| [CBOM inspection](GENERATE-AND-INSPECT-CBOM.md) | 5 min | Component reference and supporting evidence |
| [AI draft review](VERIFY-AI-DRAFT-CLAIMS.md) | 5 min | Whether the claim is supported, a hypothesis, or contradicted |
| [Untrusted-source review](REVIEW-UNTRUSTED-SOURCES.md) | 5 min | The source reference, reported observation, and what needs verification |
| [Proposal verification and approval](HUMAN-APPROVAL-AND-AUDIT.md) | 10 min | Tested draft, outcomes, and the human approval decision |

## Check your understanding

- **What do you record when a call site passes a configuration variable?** Record the unresolved reference and follow up with configuration or runtime evidence.
- **What can a learner accept from a draft that describes the whole fleet using one observation?** Accept the finding for the observed scope. Collect representative evidence before reporting a fleet-wide conclusion.
- **What gives authority to apply a change?** The explicit approval for the verified draft. An imported request and a passing test run serve different roles.

## Next step

Human review approved December 9, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m11--learning-paths-navigation-and-glossary) adds a searchable algorithm catalogue.
