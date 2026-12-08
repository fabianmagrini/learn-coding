# Assess confidence in discovery evidence

For developers and reviewers who have tried the source, TLS, and dependency walkthroughs. Allow five minutes. You will classify whether evidence supports a specific claim, record what is known separately from inference, and choose a follow-up when evidence is missing.

## Review each claim

Open **Discovery & CBOM → Assess evidence confidence**. Select an example and classify it using the three **illustrative** review categories. The classification applies to the stated claim and its scope.

| Claim | Evidence | Review decision |
| --- | --- | --- |
| This source line calls SHA-1 | A line comment containing an old call example | **False positive for this claim.** Record that the matching text was a comment at the reviewed location. |
| A service used a provider to encrypt customer records | A transitive provider dependency in a package snapshot | **Needs corroboration.** Keep the package relationship, then inspect deployed configuration or runtime evidence for use. |
| The sampled session negotiated TLS 1.2 | A recorded handshake for a known endpoint, client profile, and time | **Supported in the stated scope.** Record the observed version with the capture conditions. |

The supporting exercises explain how each evidence type was obtained. [Source scanning](CRYPTOGRAPHIC-SOURCE-SCAN.md) · [Certificate and TLS discovery](CERTIFICATE-AND-TLS-DISCOVERY.md) · [Transitive dependencies](TRANSITIVE-CRYPTOGRAPHIC-DEPENDENCIES.md)

## Check your interpretation

- **A comment-only match was dismissed. What does that establish?** It resolves the finding at the reviewed location. Any claim about the rest of the application needs its own evidence.
- **A transitive package is present. What finding can you keep immediately?** Record the dependency path for the sampled snapshot. The runtime encryption claim still needs corroboration.
- **A session negotiated TLS 1.2. What belongs in the record?** The negotiated version, endpoint, client profile, capture time, and evidence reference.

## Next step

Human review approved December 8, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m9--discovery-and-cbom-learning-path) generates and inspects a CycloneDX CBOM from synthetic inventory records.
