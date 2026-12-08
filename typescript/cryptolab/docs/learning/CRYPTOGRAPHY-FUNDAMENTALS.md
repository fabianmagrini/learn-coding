# Cryptography fundamentals

For developers and reviewers who know what an input byte is. Allow 15 minutes. You can read the worked example offline. Use [Start here](START-HERE.md) if this is your first visit.

By the end, you can choose a primitive for a security goal, explain who needs which key, and describe what a verification result establishes.

## Start with the property you need

| Goal | Primitive and key boundary | CryptoLab exercise |
| --- | --- | --- |
| Compare input bytes using a digest | A hash such as SHA-256 takes input bytes and produces a fixed-length digest. Anyone with the input can compute it. | SHA-256 foundations |
| Check integrity between parties that share a key | HMAC produces a message authentication tag using a shared secret. Each holder of that secret can generate a valid tag. | HMAC-SHA-256 |
| Keep a record confidential and detect modification | Authenticated encryption such as AES-GCM protects plaintext and authenticates associated data. Use a suitable key and follow the mode’s nonce requirements. | AES-256-GCM |
| Verify a message using a public key | A digital signature uses a private key to sign and the corresponding public key to verify. Trust in the identity depends on how the verifying key was established. | ECDSA P-256 |
| Establish shared material for later key derivation | A KEM encapsulates to a public key. The matching private key decapsulates the ciphertext. Protocols need an authentication mechanism for the peer. | [ML-KEM-768](ML-KEM-768.md) |
| Derive separate keys for distinct roles | A key derivation function such as HKDF uses input keying material and can take context that distinguishes purposes. | HKDF |

Find each lesson in the [algorithm catalogue](ALGORITHM-CATALOGUE.md). The five classical exercises above are under **Classical Crypto**.

## Worked example: verify a message with HMAC

The original RFC 4231 test uses 20 bytes of hexadecimal `0b` and the exact UTF-8 message `Hi There`, with no trailing newline. The first row below comes from the published vector. The other rows use **illustrative** controls to vary one input at a time. Each prefix is the first eight hexadecimal characters of its HMAC-SHA-256 tag. Use the full tag when verifying the fixture. [RFC 4231, test case 1](https://www.rfc-editor.org/rfc/rfc4231.html#section-4.2)

| Case | Message | Public test key bytes | Computed tag prefix |
| --- | --- | --- | --- |
| Original | `Hi There` | 20 repetitions of `0b` | `b0344c61` |
| Edit the message | `Hi there` | 20 repetitions of `0b` | `b983359e` |
| Change the key | `Hi There` | 20 repetitions of `0c` | `7cb05110` |

Predict which rows can verify the **original** full tag. Then open **Classical Crypto → Open guided HMAC lesson**, select Run, and choose **Generate and verify HMAC**. Inspect the original check, edited-message check, and unrelated-key check.

## Check your understanding

- **Who can generate a matching HMAC tag?** Anyone who holds the shared key can generate it. For public verification, use a signature and establish trust in the signer’s public key.
- **What protection does AES-GCM provide for associated data?** It checks associated-data integrity while leaving those bytes readable. Use associated data for fields such as record headers that must stay in view and be authenticated.
- **Why would a protocol authenticate a KEM exchange?** Establishing shared material answers how the parties get a key. Authentication addresses whose key or identity the exchange used.
- **What does an edited-message rejection show in the example?** The original tag failed verification for that edited input and key. Other messages, key-management behavior, and protocol boundaries require their own checks.

## References and next step

References checked and human review approved December 9, 2026.

- [NIST FIPS 180-4, Secure Hash Standard](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [RFC 4231, HMAC-SHA test vectors](https://www.rfc-editor.org/rfc/rfc4231.html)
- [NIST SP 800-38D, authenticated encryption with GCM](https://csrc.nist.gov/pubs/sp/800/38/d/final)
- [NIST FIPS 186-5, Digital Signature Standard](https://csrc.nist.gov/pubs/fips/186-5/final)
- [NIST FIPS 203, ML-KEM](https://csrc.nist.gov/pubs/fips/203/final)
- [RFC 5869, HKDF](https://www.rfc-editor.org/rfc/rfc5869.html)

Continue with the [post-quantum migration path](POST-QUANTUM-MIGRATION-PATH.md) or consult the [written guide backlog](../LEARNING-BACKLOG.md#m12--written-learning-guides) for the upcoming post-quantum primer.
