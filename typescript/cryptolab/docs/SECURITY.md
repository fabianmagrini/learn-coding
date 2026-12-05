# Security and educational boundaries

CryptoLab is a learning environment, not a production cryptographic system.

## Trust boundaries

- Browser experiments may display public material and derived demonstration output only.
- Private keys and shared secrets must remain inside the provider that created them.
- The current post-quantum flows are explicitly conceptual simulations.
- Discovery records, bank services, advisories, and vulnerabilities are synthetic.
- AI-generated hypotheses are untrusted until verified by deterministic tooling.

## Implementation rules

- Use platform cryptography or reviewed libraries; never implement primitives for production use.
- Pin and review provider versions before introducing real cryptographic execution.
- Use authenticated encryption for data protection and domain-separated KDF inputs.
- Authenticate key establishment; a KEM alone does not establish peer identity.
- Validate algorithm identifiers and key formats at API boundaries.
- Prevent downgrade attacks by binding policy and negotiated algorithms into authenticated transcripts.
- Never log keys, plaintext, shared secrets, or full sensitive payloads.
- Use synthetic fixtures in demonstrations and automated tests.

## Reporting

Do not submit real secrets or real customer data in an issue. Describe the affected component and a minimal synthetic reproduction.
