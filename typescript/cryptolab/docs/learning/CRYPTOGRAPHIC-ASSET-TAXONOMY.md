# Classify cryptographic inventory records

For developers and security reviewers familiar with encryption and TLS. Allow five minutes. You will distinguish four cryptographic asset types from a software dependency and identify what evidence to record for each.

## Classify the record

Open **Discovery & CBOM → Classify cryptographic inventory records**. Select an **illustrative** inventory record and choose the type that describes the item itself. A single connection can contribute distinct protocol, certificate, algorithm, and material records.

| Example | Classification | Inventory evidence |
| --- | --- | --- |
| AES-256-GCM configured for stored records | Algorithm | Specific variant and configured purpose |
| API server leaf certificate | Certificate | Issuer, expiry, and public-key algorithm |
| TLS 1.3 observed at the gateway | Protocol | Negotiated version and observation point |
| Opaque reference to a vault-held key | Related cryptographic material | Opaque identifier, usage, and ownership |
| Installed provider library and version | Software dependency | Package identity, version, and supported links to observed use |

The first four categories correspond to the **standard-defined** CycloneDX 1.7 cryptographic asset types. Keep the library as a separate software component and link its role through inventory evidence. Record metadata about vault-held keys and leave key bytes in the vault. [CycloneDX 1.7 JSON reference](https://cyclonedx.org/docs/1.7/json/)

## Check your interpretation

- **Why does the certificate classification differ from the protocol classification when both concern the same connection?** They describe different things. An observation can identify the protocol version and the certificate presented.
- **Does an installed package establish that a particular algorithm is negotiated?** Package evidence establishes a dependency. Check configuration or runtime observations to establish which algorithms a service selects or uses.

## Next step

Source checked and human review approved December 8, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m9--discovery-and-cbom-learning-path) traces where algorithm evidence comes from in source code.
