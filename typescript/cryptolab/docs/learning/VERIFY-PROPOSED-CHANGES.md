# Verify a proposed TLS policy change

For developers who have reviewed [CBOM recommendations](CBOM-MIGRATION-RECOMMENDATIONS.md). Allow five minutes. You will compare two scripted proposals, run generated tests, and decide which proposal is ready for review.

## Run the tests

Open **AI Remediation → Verify a proposed change**. A fictional gateway must allow TLS 1.3, retire TLS 1.2, and keep missing observations marked as unobserved. Those requirements generate the expected cases independently of the selected draft.

1. Select Draft A and run the tests. It preserves TLS 1.2, so the retired-version test fails.
2. Select Draft B and rerun. Its allowed list contains TLS 1.3 only. The requirements and expected results stay the same.
3. Inspect the missing-observation row. Both drafts retain uncertainty when there is no handshake evidence.

| Test case | Expected result |
| --- | --- |
| TLS 1.3 observation | Allowed |
| TLS 1.2 observation | Outside policy |
| Missing observation | Unobserved |

The browser runs the cases against the same local [policy comparison function](../../src/domain/tlsDiscovery.ts) used by the [certificate and TLS walkthrough](CERTIFICATE-AND-TLS-DISCOVERY.md). The calculation uses synthetic input. It changes no settings and connects to no endpoints.

## Check your interpretation

- **Why derive expectations from requirements?** A test that simply reflects a proposal’s current behavior can pass even when that behavior violates policy.
- **What does passing show?** This local comparison behaved as required for the cases shown. A rollout review still needs deployment evidence, representative compatibility checks, and explicit approval.

## Next step

Human review approved December 9, 2026. Continue with [human approval and the audit trail](HUMAN-APPROVAL-AND-AUDIT.md) to review and record a decision on the verified draft.
