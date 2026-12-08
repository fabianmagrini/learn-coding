# Post-quantum cryptography primer

For developers and reviewers who can tell key establishment from signatures. Allow 15 minutes. Start with [cryptography fundamentals](CRYPTOGRAPHY-FUNDAMENTALS.md) if those roles are unfamiliar.

You will identify which public-key roles need review, match three NIST standards to their purposes, and outline what to verify in a migration.

## What changes

Post-quantum cryptography uses algorithms designed to resist attacks by both classical and quantum computers. The threat model assumes an adversary with a sufficiently capable quantum computer. Shor’s algorithm targets factoring and discrete logarithms, the mathematical problems behind widely used public-key schemes such as RSA and elliptic-curve cryptography. Symmetric key search is a separate question. For the difference between Shor’s structural speedup and Grover’s generic search speedup, see the [quantum impact exercise](QUANTUM-CRYPTOGRAPHIC-IMPACT.md). [NIST overview](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography) · [Shor’s paper](https://arxiv.org/abs/quant-ph/9508027)

Long-lived encrypted traffic can matter before such a capability exists. Under a harvest-now-decrypt-later scenario, archived traffic can remain valuable to an adversary. Treat capability dates as scenario inputs and review confidentiality lifetime alongside migration lead time. [Recorded traffic timeline](HARVEST-NOW-DECRYPT-LATER.md) · [Mosca calculator](MOSCA-INEQUALITY.md)

## Match the standard to the role

| Standard | Primitive | Where it fits |
| --- | --- | --- |
| [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final) | ML-KEM | Establishes shared key material using encapsulation and decapsulation. An authenticated protocol supplies the peer identity binding. |
| [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) | ML-DSA | Lattice-based digital signatures for signing and public verification. |
| [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final) | SLH-DSA | Stateless hash-based digital signatures for signing and public verification. |

Selection starts with the required role and then considers the supported parameter set, encoding, provider, and protocol. **A KEM and a signature serve different purposes.** A protocol can combine them with a symmetric mechanism for protecting application records. [NIST recommendations for KEMs](https://csrc.nist.gov/pubs/sp/800/227/final)

## Work through a migration decision

A fictional service uses elliptic-curve key agreement to establish session keys, a certificate-based signature to authenticate its handshake, and authenticated encryption for application records.

1. **List the roles.** Mark agreement, authentication, and record protection separately. If the migration replaces key agreement with an ML-KEM-based protocol, the signature and trust path still need their own review.
2. **Try a compatibility case.** In **Hybrid Crypto → Compare peer compatibility**, select peers with different group support. Predict which policy permits their connection. Use the [post-quantum migration path](POST-QUANTUM-MIGRATION-PATH.md) for the linked exercise.
3. **Plan checks before rollout.** Check what both peers negotiate, which identity and transcript the protocol authenticates, and whether actual handshake sizes fit the deployment’s limits. Hybrid key establishment combines classical and post-quantum inputs under a specified protocol. Review its authentication, fallback, and key derivation rules as part of that protocol.

If you are reading offline, use the fictional service to write one inventory entry for each role. For each entry, name a piece of evidence that could establish what the service actually uses.

## Check your understanding

- **Does exchanging ML-KEM artifacts authenticate the other party?** The KEM establishes shared material. Verify the peer through the surrounding protocol and its trust mechanism.
- **Can two digital signature schemes be substituted based on the name alone?** Check the verifier’s support, trust configuration, encodings, resource constraints, and signatures already in use.
- **Does passing a toy quantum exercise estimate a migration deadline?** The exercises isolate selected behavior. Build a plan around evidence about your assets, data lifetimes, and migration dependencies, then compare plausible horizons.

## Continue

References checked and human review approved December 9, 2026. Start the [ML-KEM-768 walkthrough](ML-KEM-WALKTHROUGH.md) to trace an exchange and inspect the output of a real run.
