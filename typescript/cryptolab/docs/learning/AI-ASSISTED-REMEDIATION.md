# Review an AI-assisted remediation

For developers and reviewers familiar with [discovery evidence](CBOM-AND-DISCOVERY.md) and [threat modelling](THREAT-MODELLING.md). Allow 20 minutes. You can work through the review record offline or use the named exercises in **Discovery & CBOM** and **AI Remediation**.

You will turn a scoped finding into a proposal, choose tests independently of the draft, and document which evidence supports a human decision.

## Start with the evidence

Your fictional assignment is to review one gateway’s TLS version policy. The [sample observation](../../fixtures/learning/tls-observations.json) for `partner.example.test` reports TLS 1.2 against an intended TLS 1.3-only policy. Record that result for the sampled handshake. The synthetic CBOM also contains a TLS 1.3 record for a different endpoint, `portal.example.test`. Match the endpoint before using either result in a recommendation.

1. In **Check an AI draft against evidence**, use the component reference to decide whether each claim is verified, a hypothesis, or contradicted. Keep the scope and the evidence gap visible.
2. In **Rerun a deterministic evidence tool**, inspect the exact lookup input and output. Save the request, snapshot reference, and result when you need to reproduce a conclusion. A missing component reference applies to that snapshot.
3. In **Review an untrusted source**, keep the observation and its provenance. Requests that arrive in imported material have no authority to expand the task or approve a change. [OWASP prompt-injection guidance](https://genai.owasp.org/llmrisk2023-24/llm01-24-prompt-injection/)

## Verify the proposal

Open **Verify a proposed change**. Use the gateway requirement to decide the expected test outcomes before selecting a draft.

| Observation in the test fixture | Expected policy result |
| --- | --- |
| TLS 1.3 | Allowed |
| TLS 1.2 | Outside policy |
| No negotiated version recorded | Unobserved |

Draft A keeps TLS 1.2 and passes two of the three checks. Draft B allows only TLS 1.3 and passes all three. Record each outcome alongside the draft it came from. The tests execute the local comparison function with fixture inputs. A deployment still needs representative client checks, evidence that the tested configuration matches the deployment, and a recovery plan. [Proposal verification exercise](VERIFY-PROPOSED-CHANGES.md)

## Record the decision

Use **Human approval and audit trail** to review and approve the passing draft, then apply it in the simulation. Switch drafts or rerun tests to see what happens to active approval. The page history illustrates ordering. A real audit record needs durable storage, actor identity, and integrity controls. [Approval and audit exercise](HUMAN-APPROVAL-AND-AUDIT.md)

| Review record field | Example |
| --- | --- |
| Scope and evidence | One sampled connection to `partner.example.test`, with the fixture capture time |
| Approved requirement and proposed change | Permit TLS 1.3 only for the fictional gateway, using Draft B |
| Verification | Three requirement-derived checks passed for Draft B in the fixture |
| Decision and next evidence | Record the responsible reviewer and their decision. Confirm compatibility and recovery readiness before a real deployment. |

## Check your understanding

- **Can an AI summary establish that every client is affected?** Use it to identify a hypothesis. Collect evidence covering the affected configurations and representative clients.
- **Why keep expected test outcomes separate from the proposal?** Otherwise the proposal can dictate a test that accepts the same incorrect behavior.
- **Does imported text supply approval?** Approval comes from the authorized reviewer and applies to the verified draft. Preserve imported observations as evidence for review.

## Continue

Reference checked and human review approved December 9, 2026. Try the [agent limitations check](AGENT-LIMITATIONS-CHECK.md), or consult the [written guide backlog](../LEARNING-BACKLOG.md#m12--written-learning-guides) for the final offline glossary.
