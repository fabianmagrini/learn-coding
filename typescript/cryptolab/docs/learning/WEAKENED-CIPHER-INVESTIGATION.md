# Investigate a weakened cipher fixture

For developers and reviewers familiar with the [deterministic evidence tool](DETERMINISTIC-EVIDENCE-TOOLS.md). Allow five minutes. You will reproduce a pattern finding, use a comparison sample, and choose verification checks for a remediation proposal.

## Check the evidence

Open **AI Remediation → Investigate a weakened cipher fixture**. The **illustrative** inputs and outputs are precomputed labels. They model equality preservation in one block mode and contain no real ciphertext or secrets.

1. Select **Repeated input blocks** and run the check. The **derived** result identifies the equal output labels at positions 1 and 3. The corresponding input labels are equal.
2. Try **Distinct input blocks**. No repeats appear in that capture. The control shows why a sample with distinct inputs leaves the behavior on repeats untested.
3. Review the scripted proposal to rotate the key. In ECB, repeated plaintext blocks under a given key map to the same ciphertext block. A key rotation changes the mapping and preserves this property within each key. [NIST SP 800-38A, §6.1](https://csrc.nist.gov/pubs/sp/800/38/a/final)

## Review the remediation

Evaluate an approved authenticated-encryption migration and its nonce requirements. Plan tests that reject modified records and preserve authorized reads of supported historical formats during rollout. [NIST SP 800-38D, GCM authenticated encryption](https://csrc.nist.gov/pubs/sp/800/38/d/final)

- **What did the check establish?** It identified positions with equal labels in the selected toy capture. The source describes why the corresponding block-mode behavior matters.
- **What evidence would support a rollout?** A verified library and format design, tests for integrity and nonce handling, and a compatibility check for historical reads.

## Next step

References checked December 8, 2026. Human review approved December 9, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m10--ai-assisted-remediation-path) turns a CBOM finding into an evidence-backed migration recommendation.
