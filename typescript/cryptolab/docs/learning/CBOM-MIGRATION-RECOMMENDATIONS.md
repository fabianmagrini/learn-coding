# Review CBOM migration recommendations

For developers and reviewers who have used the [CBOM inspector](GENERATE-AND-INSPECT-CBOM.md). Allow five minutes. You will connect a recommendation to a component reference, explain the evidence gap, and choose a verification step.

## Review the draft

Open **AI Remediation → Review CBOM migration recommendations**. Each example has a generated component, a fictional rollout context, and a scripted recommendation.

| Component | Evidence and risk | Action and verification |
| --- | --- | --- |
| `certificate-portal-leaf` | The recorded leaf expires May 1, 2027. The hypothetical rollout is June 1. If this leaf is still presented, clients that check validity can reject it. | Check the deployed certificate and schedule renewal if needed. After renewal, confirm the expected leaf, hostname, and trust chain. |
| `algorithm-record-aead` | A source literal identifies AES-256-GCM. The record gives no deployment, nonce lifecycle, or historical-read evidence. | Verify deployed settings and review nonce handling. Check integrity and supported historical reads before migration. |

1. Find the evidence for each statement in the referenced record.
2. Pick the action that follows from what you can verify.
3. Record the reference, the conditional risk, and the concrete check you would perform before rollout.

The [certificate walkthrough](CERTIFICATE-AND-TLS-DISCOVERY.md) explains leaf metadata. The [weakened-cipher investigation](WEAKENED-CIPHER-INVESTIGATION.md) covers integrity and migration checks.

## Check your interpretation

- **What turns a recorded expiration into an operational concern?** Compare the expiry with the rollout date and establish which certificate the endpoint still presents.
- **What does the algorithm name establish?** It identifies the literal argument in the source evidence. Deployed behavior and safe key and nonce handling require their own checks.

## Next step

Human review approved December 9, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m10--ai-assisted-remediation-path) pairs a proposed change with generated tests and verification.
