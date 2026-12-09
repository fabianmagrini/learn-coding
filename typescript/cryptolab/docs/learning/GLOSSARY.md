# CryptoLab glossary

For readers looking up terms from the labs and guides. No software setup is required. Allow about five minutes to review a group, or use your viewer’s Find command for a specific term. Each entry gives a definition and links to an exercise or example.

## A–D

| Term | Meaning | Where to practice |
| --- | --- | --- |
| AEAD | Authenticated encryption with associated data. Protects plaintext confidentiality and detects changes to the ciphertext and associated data. Associated data remains readable. | [Cryptography fundamentals](CRYPTOGRAPHY-FUNDAMENTALS.md) |
| Authentication | Establishing an identity or verifying the origin of data in a stated context. In a handshake, check what identifies the peer and how that identity is bound to the exchange. | [Threat modelling](THREAT-MODELLING.md) |
| CBOM | Cryptography Bill of Materials. An inventory of cryptographic assets and relevant metadata, such as algorithms, protocols, certificates, and key references. | [CBOM and discovery](CBOM-AND-DISCOVERY.md) |
| Certificate | A signed object that binds a public key to a subject under an issuer’s authority. Acceptance depends on the relevant trust and identity checks. | [Certificate and TLS discovery](CERTIFICATE-AND-TLS-DISCOVERY.md) |
| Ciphertext | Encrypted output. In a KEM, the ciphertext is an encapsulation artifact used to recover shared material. | [ML-KEM walkthrough](ML-KEM-WALKTHROUGH.md) |
| Crypto-agility | The ability to change cryptography while preserving security and ongoing operations. It includes policy, compatibility, key lifecycle, and recovery. | [Crypto-agility](CRYPTO-AGILITY.md) |
| Digest | The output of a hash function. SHA-256 produces a fixed-length digest from the input bytes. | [Cryptography fundamentals](CRYPTOGRAPHY-FUNDAMENTALS.md) |
| Digital signature | A value produced using a private signing key and verified against a message with the corresponding public key. Establish how the verifying key is trusted. | [Cryptography fundamentals](CRYPTOGRAPHY-FUNDAMENTALS.md) |
| Downgrade | A transition to an older or weaker mode. A policy determines whether an explicitly verified compatibility choice is permitted. | [Hybrid migration](HYBRID-MIGRATION.md) |

## E–M

| Term | Meaning | Where to practice |
| --- | --- | --- |
| Evidence provenance | The origin and scope of a claim. CryptoLab uses labels such as measured, derived, illustrative, and hypothetical to show how a claim was obtained. | [Benchmarking guide](BENCHMARKING-GUIDE.md) |
| Harvest now, decrypt later | Capturing encrypted data now in the hope that a future capability can recover it while the data still matters. | [Recorded traffic timeline](HARVEST-NOW-DECRYPT-LATER.md) |
| HKDF | HMAC-based key derivation function. Uses extraction and expansion to derive key material, with context available to separate purposes. | [Cryptography fundamentals](CRYPTOGRAPHY-FUNDAMENTALS.md) |
| HMAC | A keyed message authentication code constructed with a hash function. Parties that hold the shared key can generate and verify tags. | [Cryptography fundamentals](CRYPTOGRAPHY-FUNDAMENTALS.md) |
| Hybrid key establishment | A specified protocol construction that combines classical and post-quantum contributions to shared key material. | [Hybrid migration](HYBRID-MIGRATION.md) |
| Implicit rejection | In ML-KEM, a ciphertext that fails the internal ciphertext comparison can lead to a pseudorandom result. The presence of output alone gives no key agreement evidence. | [ML-KEM walkthrough](ML-KEM-WALKTHROUGH.md) |
| KEM | Key encapsulation mechanism. Encapsulation uses a public key to produce a ciphertext and shared key material. Decapsulation uses the corresponding private key to obtain matching material for a valid exchange. | [Post-quantum primer](POST-QUANTUM-PRIMER.md) |
| Key rotation | Replacing the key used for future operations and managing access to historical keys under policy. | [Crypto-agility](CRYPTO-AGILITY.md) |
| Mosca inequality | A planning model that compares confidentiality lifetime plus migration lead time with a hypothetical threat horizon. The model indicates a shortfall when the sum exceeds the horizon. | [Mosca calculator](MOSCA-INEQUALITY.md) |

## N–Z

| Term | Meaning | Where to practice |
| --- | --- | --- |
| Nonce | A value intended for one use within the context required by a scheme, such as encryption with a given key. | [Cryptography fundamentals](CRYPTOGRAPHY-FUNDAMENTALS.md) |
| P95 | The 95th percentile of the recorded measurements under the chosen calculation rule. The lab uses nearest rank, so P95 selects the largest sample when the run has eight batches. | [Benchmark interpretation](BENCHMARK-INTERPRETATION.md) |
| Post-quantum cryptography | Cryptography designed to resist attacks by classical and quantum computers. Security claims depend on the algorithm, parameters, implementation, and protocol. | [Post-quantum primer](POST-QUANTUM-PRIMER.md) |
| Public key | The shareable half of an asymmetric key pair. Its role depends on the primitive, such as signature verification or encapsulation. | [Cryptography fundamentals](CRYPTOGRAPHY-FUNDAMENTALS.md) |
| Shared secret | Confidential material held by both peers, often used as input to derive session keys. | [ML-KEM walkthrough](ML-KEM-WALKTHROUGH.md) |
| Throughput | Completed operations per unit time, such as digests per second for a measured workload. | [Benchmarking guide](BENCHMARKING-GUIDE.md) |
| Transcript binding | Tying a protocol result to the messages exchanged, so changes to the covered transcript affect derived keys or verification. | [Hybrid migration](HYBRID-MIGRATION.md) |
| Trust boundary | A point where data or a decision moves between actors or components with different authority or assumptions. | [Threat modelling](THREAT-MODELLING.md) |

## Try a lookup

A report says that a service includes a provider in its CBOM and that a hybrid handshake completed. Which terms help you review those claims? Start with **CBOM**, **evidence provenance**, **hybrid key establishment**, and **authentication**. Ask which source establishes each claim, what scope it covers, and which evidence identifies the peer.

## References and next step

References checked and human review approved December 9, 2026.

- [NIST CSRC Glossary](https://csrc.nist.gov/glossary)
- [NIST FIPS 203, ML-KEM](https://csrc.nist.gov/pubs/fips/203/final)
- [NIST crypto-agility guidance](https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final)
- [RFC 5869, HKDF](https://www.rfc-editor.org/rfc/rfc5869.html)
- [RFC 8446, TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html)
- [CycloneDX 1.7 JSON reference](https://cyclonedx.org/docs/1.7/json/)

Return to [Start here](START-HERE.md) for a learning path, or use the [searchable glossary](CRYPTOGRAPHY-GLOSSARY.md) in the running app.
