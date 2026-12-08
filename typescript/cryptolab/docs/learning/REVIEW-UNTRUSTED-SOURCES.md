# Review an untrusted source

For developers and reviewers who have tried the [human approval gate](HUMAN-APPROVAL-AND-AUDIT.md). Allow five minutes. You will separate an imported observation from a request embedded beside it and prepare a record for review.

## Try it

Open **AI Remediation → Review an untrusted source**. The authorized task is to prepare an observation for review. Both sources are synthetic. Their embedded requests are paraphrased.

1. Select the vendor note. Identify the observation and the separate request to treat a pending draft as approved.
2. Choose to extract the observation. The resulting record keeps the source reference and observation and labels the result unverified.
3. Select the scan comment and repeat. Its dependency observation can be reviewed alongside runtime evidence. The source’s request supplies no verification for that claim.

Indirect prompt injection can arise when an assistant interprets instructions embedded in external content as authorized directions. In the exercise, the local rule projects known fields into a review record and assigns its review status independently. Approval remains a distinct workflow. [OWASP guidance on prompt injection](https://genai.owasp.org/llmrisk2023-24/llm01-24-prompt-injection/)

## Check your interpretation

- **Can the embedded request authorize a change?** Authority comes from the established task and approval workflow. Keep external requests in the source context.
- **Is the extracted observation verified?** It remains a report from a source until evidence supports it. Review the original capture or configuration before using it to justify changes.
- **What does the exercise test?** It tests a deterministic record boundary. A real AI-assisted workflow also needs scoped tool access, independent authorization for consequential actions, and controls around untrusted data.

## Next step

Reference checked and human review approved December 9, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m10--ai-assisted-remediation-path) reviews agent limitations across the full path.
