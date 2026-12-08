# Enterprise-architect learning path

For architects and migration leads who can read a cryptographic inventory and compare policy with observed evidence. Allow about 35 minutes. Review the [security-engineer path](SECURITY-ENGINEER-PATH.md) if you want practice assessing individual findings first.

Open **Overview → Enterprise-architect learning path**. Work through the four synthetic exercises and record the planning decision each one supports.

| Step | Time | What to capture |
| --- | --- | --- |
| [Migration backlog](PRIORITIZE-CRYPTOGRAPHIC-MIGRATION.md) | 5 min | Ranked confirmed work, evidence gaps, owners, and exit checks |
| [Protocol byte budgets](../EXPERIMENT-RUNTIME.md#browser-benchmarking) | 10 min | Which TLS and token dimensions matter and the real deployment limits to verify |
| Staged hybrid rollout | 10 min | Pilot cohort, compatibility checks, rollback trigger, and retest conditions |
| Second Crypto Storm | 10 min | Scoped response and a decision record with a follow-up owner and revisit condition |

## Check your understanding

- **What connects an inventory finding to a migration commitment?** Record the supporting evidence, expected impact, dependency, owner, and the check that closes the work.
- **How do you use a modeled byte budget?** Use it to identify constraints to measure against actual artifacts, test clients, and intermediaries.
- **What would justify expanding beyond the pilot?** Check that compatibility and recovery evidence meets the rollout gates and record who reviews the decision.

## Next step

Human review approved December 9, 2026. Continue with the [post-quantum migration path](POST-QUANTUM-MIGRATION-PATH.md) to examine timing, hybrid compatibility, and recovery in more detail.
