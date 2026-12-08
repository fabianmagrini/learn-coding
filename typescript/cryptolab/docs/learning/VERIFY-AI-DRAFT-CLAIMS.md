# Check an AI draft against evidence

For developers and security reviewers who have generated the [example CBOM](GENERATE-AND-INSPECT-CBOM.md). Allow five minutes. You will distinguish a verified result from a hypothesis or a contradicted claim, and decide what belongs in a reviewed report.

## Review the draft

Open **AI Remediation → Check an AI draft against evidence**. The draft is scripted, and the evidence is generated from the same **illustrative** records used in the CBOM inspector. The exercise uses local data.

| Draft statement | Disposition | What to record |
| --- | --- | --- |
| The synthetic CBOM includes a TLS 1.3 protocol record for the portal | Verified against the evidence | The protocol record and its document reference |
| Every production connection uses TLS 1.3 | Hypothesis requiring more evidence | A scoped follow-up for affected systems and representative runtime observations |
| The vault component includes a value field with the raw key | Contradicted by the evidence | The complete record shows metadata including key type and size, with no value field in its material properties |

Choose a classification for each statement. Before accepting the first one, find the version in the component’s protocol properties. For the second, identify what observations would cover the claimed population. For the third, inspect the complete material properties.

## Check your interpretation

- **What makes the first statement verifiable?** It makes a narrow claim about a particular generated document. The component’s reference and version support it directly.
- **Why keep a separate hypothesis entry?** It lets a reviewer record the follow-up evidence needed for a broader claim while preserving the smaller verified finding.
- **What happens when a draft conflicts with the artifact?** Correct or discard the claim and cite the conflicting evidence so a reviewer can retrace the decision.

## Next step

Human review approved December 8, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m10--ai-assisted-remediation-path) explores how a deterministic tool can produce repeatable evidence from known inputs.
