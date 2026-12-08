# Beginner learning path

For learners new to cryptography. You need a browser and sample text. Allow about 65 minutes, or finish one lesson at a time. Open **Overview → Beginner learning path** and follow the lessons in order.

| Step | Time | What you’ll practice |
| --- | --- | --- |
| SHA-256 foundations | 10 min | Compare identical and edited messages. Explain what a digest tells you. |
| AES-256-GCM | 10 min | Encrypt and recover a sample. Observe what happens when a protected record is modified. |
| ECDSA P-256 | 10 min | Verify a signature using a public key. Check how editing the message affects verification. |
| ML-KEM-768 | 35 min | Follow encapsulation and decapsulation, then explain how both parties obtain matching shared material. |

Try the short learning activities first. Each lesson explains its result and offers optional depth. Use the lab’s synthetic data throughout.

## Check your understanding

- **Which lesson recovers the original message?** Authenticated encryption recovers it with the key when verification succeeds.
- **Which lesson verifies a signed message with a public key?** The digital signature lesson demonstrates this.
- **Which lesson establishes shared key material?** ML-KEM shows encapsulation and decapsulation. Review the difference between establishing a shared key and verifying a sender’s identity. [ML-KEM learner guide](ML-KEM-768.md)

## Next step

Human review approved December 9, 2026. Continue with the [software-engineer path](SOFTWARE-ENGINEER-PATH.md) for key derivation, migration compatibility, and measurement.
