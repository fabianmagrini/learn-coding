# Trace discovery evidence into a CBOM and migration plan

For developers and reviewers familiar with protocols and package dependencies. Allow 20 minutes. Open **Discovery & CBOM** to follow the examples, or use the linked fixtures offline.

You will identify what each evidence source supports, inspect a CycloneDX Cryptography Bill of Materials (CBOM), and choose what to verify before planning a migration.

## Start with a scoped claim

A cryptographic inventory is useful when it records where an asset was found and what the evidence establishes. Name the service, build, or session you reviewed. Keep the source reference alongside the claim. The lab uses CycloneDX 1.7 to represent algorithms, certificates, protocols, and related cryptographic material. [CycloneDX 1.7 JSON reference](https://cyclonedx.org/docs/1.7/json/)

| Evidence in the lab | Scoped claim | Follow-up when you need more |
| --- | --- | --- |
| [Source fixture](../../fixtures/learning/source-scan.js.txt), line 7 | The call supplies `aes-256-gcm` as a literal argument. | Confirm which build is deployed and observe execution if you need runtime evidence. |
| [TLS observation](../../fixtures/learning/tls-observations.json) for `portal.example.test` | The sampled handshake negotiated TLS 1.3. | Check other endpoints, client offers, and observation times before generalizing. |
| [Dependency snapshot](../../fixtures/learning/dependency-paths.json) for Casework | The service reaches the provider through two intermediate packages. | Inspect configuration or runtime evidence to establish which operations use it. |

## Work through the lab

1. In **Trace algorithms to source code**, scan the bundled example and compare the literal arguments with the unresolved `selectedDigest` reference. In **Assess evidence confidence**, review one reported claim against its scope.
2. In **Inspect certificate and TLS evidence**, compare a negotiated version with intended policy. Leave the result unresolved when the fixture has no handshake evidence.
3. Select **Inspect CycloneDX**, then **Generate example CBOM**. Open the `AES-256-GCM` component. Record its `bom-ref` of `algorithm-record-aead` and its `cryptolab:evidence` property. Download the JSON and find the same reference there. [CBOM inspector guide](GENERATE-AND-INSPECT-CBOM.md)
4. In **Prioritize a migration backlog**, use its separate synthetic findings to compare a confirmed migration item with the unresolved Casework dependency. Apply the synthetic follow-up observation and see how confirmation changes the work assigned to Casework. [Migration backlog guide](PRIORITIZE-CRYPTOGRAPHIC-MIGRATION.md)

## Check your understanding

- **Can a dependency snapshot establish which algorithm ran?** It records how a provider is reachable. Check the deployed configuration or execution before making a runtime claim.
- **What do you put in the vault component?** Record metadata such as a reference, key type, or size. Keep protected key material in the vault.
- **What makes a finding actionable?** Name its scope and evidence, then assign a concrete action, owner, and verification check. Put uncertain findings on a verification track until they have enough evidence to plan a change.

## References and next step

References checked and human review approved December 9, 2026. The lab uses selected synthetic records and sample assumptions. For inventory and transition planning guidance, see the [CISA, NSA, and NIST quantum-readiness publication](https://www.cisa.gov/sites/default/files/2023-08/Quantum-Readiness%20-%20Migration%20to%20Post-Quantum%20Cryptography_508c.pdf).

The [next written guide](../LEARNING-BACKLOG.md#m12--written-learning-guides) covers benchmarks and interpreting measured evidence.
