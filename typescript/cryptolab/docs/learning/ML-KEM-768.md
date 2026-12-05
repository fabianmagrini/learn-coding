# ML-KEM-768 lesson guide

**Audience:** software engineers, security engineers, and enterprise architects.  
**Prerequisites:** public/private keys, shared secrets, symmetric encryption, and untrusted channels.  
**Estimated time:** 35 minutes.

## Objectives

After the interactive lesson, a learner should be able to trace ML-KEM key generation, encapsulation, and decapsulation; separate public artifacts from protected material; explain why a KEM does not authenticate its peer; and interpret local provider evidence without treating it as universal performance data.

## Mental model

Alice generates an encapsulation key and a protected decapsulation key. Bob uses the public encapsulation key to create an ML-KEM ciphertext and shared key material. Alice decapsulates the ciphertext and derives matching key material. The public key and ciphertext may cross an untrusted channel; the private key and shared-secret bytes must not.

ML-KEM is key establishment, not arbitrary application-data encryption. It also does not prove that Bob used a public key belonging to Alice. A surrounding authenticated protocol must bind identities and public keys to the exchange.

## Standard-defined artifacts

For ML-KEM-768, the public encapsulation key is 1,184 bytes, the ciphertext is 1,088 bytes, and the shared secret is 32 bytes. These are standard-defined values, not benchmark results. CryptoLab’s duration is a measured value from one local Node.js process using the educational `@noble/post-quantum` provider.

## Failure reasoning

- A modified ciphertext should not reproduce the original shared secret. ML-KEM uses implicit rejection behavior, so protocols must not treat the mere presence of decapsulation output as success.
- A wrong private key cannot reproduce key material established for another key pair.
- Random bytes are not evidence of a successful exchange.
- KEM ciphertext is not a container for application messages.
- Possession of an unauthenticated public key does not establish peer identity.

## Simplified Module-LWE intuition

ML-KEM’s security is related to the Module Learning with Errors problem. A useful intuition is that structured modular equations contain small errors that obscure the secret structure. CryptoLab’s adjustable-noise visualization is explicitly illustrative: it omits compression, transforms, rejection behavior, and the security reduction, and it is not an ML-KEM implementation or proof.

## Engineering implications

Account for larger protocol messages and limits, version serialized formats, authenticate algorithm negotiation to resist downgrade, plan key lifecycle and interoperability, and measure candidate providers in the target environment. Hybrid deployment can preserve classical and post-quantum assumptions during migration, but it still needs transcript binding and authentication.

## Primary references

- [NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard](https://csrc.nist.gov/pubs/fips/203/final)
- [NIST SP 800-227: Recommendations for Key-Encapsulation Mechanisms](https://csrc.nist.gov/pubs/sp/800/227/final)
- [Noble Post-Quantum provider documentation](https://github.com/paulmillr/noble-post-quantum)

Sources and claims were reviewed on 2026-12-06. Continue with the Hybrid Crypto laboratory to study combined key establishment, transcript binding, authentication, and migration sequencing.
