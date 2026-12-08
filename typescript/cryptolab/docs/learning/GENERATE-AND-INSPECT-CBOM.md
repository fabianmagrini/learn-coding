# Generate and inspect a CycloneDX CBOM

For developers and reviewers who have tried the [asset classification](CRYPTOGRAPHIC-ASSET-TAXONOMY.md) and [evidence confidence](DISCOVERY-EVIDENCE-CONFIDENCE.md) exercises. Allow five minutes. You will generate a CycloneDX 1.7 Cryptography Bill of Materials, connect inventory evidence to component records, and inspect the file before using it elsewhere.

## Generate the example

1. Open **Discovery & CBOM**, select **Inspect CycloneDX**, then **Generate example CBOM**. The example uses [four selected synthetic inventory records](../../fixtures/learning/cbom-inventory.ts).
2. Inspect each component. `bom-ref` identifies the record within the document. `cryptoProperties.assetType` identifies its category. The exercise adds a custom `cryptolab:evidence` property to identify the source fixture.
3. Select **Download CycloneDX JSON**. Open the file and find the same component by its reference. The export describes the selected learning records. The inventory counts and search results elsewhere in Discovery are a separate simulation.

| Example component | Asset type | Evidence |
| --- | --- | --- |
| AES-256-GCM | Algorithm | Algorithm literal in the source example |
| Portal leaf certificate | Certificate | Synthetic certificate metadata |
| Portal TLS 1.3 | Protocol | Synthetic negotiated-version observation |
| Vault encryption key reference | Related cryptographic material | Synthetic vault metadata with key size and type |

The file declares CycloneDX 1.7 and uses its cryptographic component fields. Example-specific properties preserve the distinction between the synthetic source and the exported structure. [CycloneDX 1.7 JSON reference](https://cyclonedx.org/docs/1.7/json/)

## Check your interpretation

- **Does a generated record prove the algorithm ran?** Check the evidence property. A literal from source records an algorithm argument. Runtime use needs runtime evidence.
- **What key information is safe to use in this exercise?** The synthetic record stores metadata such as type, size, and reference. Keep key bytes in the provider or vault.
- **Does selecting a component limit what the file contains?** The inspector displays one component at a time. The download contains all four records from the generated document.

## Next step

Reference checked and human review approved December 8, 2026. Continue with the [dependency graph](CRYPTOGRAPHIC-DEPENDENCY-GRAPH.md) to see how services reach a shared provider in a separate synthetic package snapshot.
