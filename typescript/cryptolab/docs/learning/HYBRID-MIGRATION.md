# Plan a hybrid cryptography migration

For developers and migration reviewers familiar with TLS and [ML-KEM key establishment](ML-KEM-WALKTHROUGH.md). Allow 20 minutes. Work through the lab or use the compatibility example offline.

You will distinguish hybrid key establishment from authentication, compare fallback policies, and decide when to pilot, roll back, and retest.

## Read the handshake

A hybrid key-establishment group combines classical and post-quantum components using the protocol’s specified encodings and key schedule. The TLS fixture illustrates X25519 with ML-KEM-768. In the certificate-authenticated handshake, the peers negotiate and exchange key shares, the client validates the server identity and signature, and Finished authenticates the transcript using handshake-derived key material. A hybrid group changes the key establishment. Review the signature, certificate trust, and record protection as separate parts of the protocol. [RFC 8446, §4.4](https://www.rfc-editor.org/rfc/rfc8446.html#section-4.4) · [Pinned hybrid TLS draft used by the lab](https://datatracker.ietf.org/doc/html/draft-ietf-tls-ecdhe-mlkem-05#section-4)

Open **Hybrid Crypto → Trace a hybrid TLS handshake**. At each stage, record which values cross the network and which are derived locally. Then use **Bind keys to the transcript** to change the illustrative handshake context while keeping the input material fixed.

## Work through compatibility

Open **Compare peer compatibility** and toggle **Require hybrid**. Predict what each row should show before checking the matrix. These hypothetical profiles assume peer authentication and transcript verification have succeeded.

| Client and server | Require hybrid | Permit authenticated classical fallback |
| --- | --- | --- |
| Both support hybrid and classical | Hybrid | Hybrid |
| Dual-capable client, classical-only server | Blocked by policy | Classical fallback |
| Hybrid-only client, classical-only server | No shared group | No shared group |

In **Decide whether to allow fallback**, compare a verified classical choice with one whose transcript verification fails. A compatibility exception still requires verification and explicit policy permission. The table models negotiation capabilities. Check deployed implementations, supported groups, and intermediary limits separately.

## Plan the rollout

Use **Plan a staged hybrid rollout**. Start by collecting an inventory and baseline failure measurements. Choose a pilot cohort whose peers meet policy and record the evidence that will permit expansion.

1. Test representative peers, negotiated groups, authentication, and handshake size. Use the [protocol budget exercise](../EXPERIMENT-RUNTIME.md#browser-benchmarking) to identify size assumptions to confirm.
2. Compare the pilot against its agreed failure limit. In the scenario, it exceeds the limit, so pause expansion and restore the last approved configuration. Confirm that recovery still meets policy for every affected peer.
3. Fix the compatibility issue and rerun the agreed checks. Expand by cohort after the retest passes and recovery remains available.

Fallback describes a connection’s negotiation outcome. Rollback changes the deployed configuration after a failed rollout. Both decisions have policy and evidence requirements.

## Check your understanding

- **What happens when the peers share no group?** The scenario blocks the connection even if its policy permits classical fallback.
- **What makes a classical fallback acceptable?** The negotiated outcome must verify and the applicable policy must permit it.
- **What evidence supports resuming rollout after a failure?** Record the cause and fix, a passing retest against the agreed gates, and a recovery configuration that meets policy.

## Continue

References checked and human review approved December 9, 2026. The [next written guide](../LEARNING-BACKLOG.md#m12--written-learning-guides) covers the crypto-agility practices that keep future migrations manageable.
