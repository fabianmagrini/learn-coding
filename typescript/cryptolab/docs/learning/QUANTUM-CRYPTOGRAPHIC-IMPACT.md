# Compare symmetric and asymmetric quantum impact

For developers familiar with encryption, key agreement, and signatures. Allow five minutes. The [Shor](SHOR-ORDER-FINDING.md) and [Grover](GROVER-SEARCH.md) examples introduce the two quantum algorithms. This exercise applies the distinction to a synthetic service.

## Compare the effects

Assume a **hypothetical** attacker with a sufficiently capable fault-tolerant quantum computer.

| Primitive | What changes | What to review |
| --- | --- | --- |
| AES for bulk encryption | Grover reduces the number of queries required for ideal generic key search. | Key-size policy, key management, and the cost of implementing and running the key-checking circuit |
| ECDH for key agreement | Shor solves the underlying elliptic-curve discrete logarithm problem. | Replace the vulnerable key-establishment mechanism and verify protocol compatibility |
| RSA for authentication signatures | Factoring the RSA modulus with Shor undermines the signing key. | Migrate the signature and verification path, including how peers establish trust |

The square-root speedup describes queries in a search model. It supplies no estimate of wall-clock time, physical resources, or a date when a deployment becomes vulnerable. Larger RSA or ECDH parameters still rely on the same underlying problems that Shor targets. [Grover’s search paper](https://arxiv.org/abs/quant-ph/9605043) · [Shor’s factoring and discrete-logarithm paper](https://arxiv.org/abs/quant-ph/9508027) · [NIST PQC FAQ](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs)

## Try it

Open **Threat Simulator → Compare symmetric and asymmetric impact**. Predict which parts of the illustrative service need a public-key migration. Try changing only the symmetric key size, then try migrating only the key-agreement mechanism. Read the feedback before selecting the plan that covers both key establishment and authentication.

## Check your interpretation

- **Does changing AES repair vulnerable key agreement?** The symmetric cipher uses the key it receives. Its key size cannot restore the security of a vulnerable agreement mechanism.
- **Does moving to post-quantum key establishment also migrate authentication?** Each role has its own mechanism. Check the signature, verification, and trust paths separately.
- **Can the four-entry Grover exercise estimate the time to recover a real AES key?** It shows the effect of ideal iterations. An attack estimate also requires a key-checking circuit, a resource model, and hardware assumptions.

## Next step

Sources checked and human review approved December 8, 2026. Continue with the [harvest-now-decrypt-later timeline](../LEARNING-BACKLOG.md#m6--quantum-threat-learning-path) to connect the exposure of recorded traffic with confidentiality lifetimes.
