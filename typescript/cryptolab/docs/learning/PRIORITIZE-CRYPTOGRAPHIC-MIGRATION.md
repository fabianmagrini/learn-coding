# Prioritize a cryptographic migration backlog

For developers and migration planners who have completed the [evidence confidence exercise](DISCOVERY-EVIDENCE-CONFIDENCE.md) and [Mosca calculator](MOSCA-INEQUALITY.md). Allow five minutes. You will use discovery evidence to decide what to verify, rank confirmed work, and identify what a migration owner needs to demonstrate before rollout.

## Build a backlog

Open **Discovery & CBOM → Prioritize a migration backlog**. The exercise uses synthetic findings, owners, and estimates. The ranking rule uses the smallest planning margin first for confirmed findings. Each action has an owner and an exit check.

1. Keep the shared horizon at 12 years. The document gateway has a two-year shortfall and ranks ahead of the archive exchange. Casework’s transitive provider path is sufficient to assign verification work.
2. Move the horizon to 14 years. The gateway has zero margin, and the relative order of confirmed work stays the same.
3. Apply synthetic runtime confirmation for Casework. It now enters the migration queue with a three-year shortfall at the 14-year horizon and ranks first. Inspect its action and exit check.
4. Download the JSON backlog. Confirm it records the illustrative provenance, chosen horizon, ordered migration items, verification items, evidence, owners, and exit checks.

## Check your interpretation

- **Why verify Casework before assigning it a migration rank?** Its original evidence is a dependency path. The follow-up establishes use of the affected mechanism for this exercise.
- **Does the margin capture all operational risk?** The rule compares selected timing assumptions. A real decision also needs deployment exposure, impact, dependencies, uncertainty, and review.
- **What makes an item actionable?** A named owner, a specific next action, and an observable exit check.

## Next step

Human review approved December 8, 2026. The [AI-assisted remediation path](../LEARNING-BACKLOG.md#m10--ai-assisted-remediation-path) starts by distinguishing verified results from hypotheses.
