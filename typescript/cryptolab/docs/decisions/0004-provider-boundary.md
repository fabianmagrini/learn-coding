# ADR 0004: Cryptographic provider boundary

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

The learning UI needs real operations and public evidence without gaining access to private keys or shared secrets. Providers will change as Node.js and PQC support evolve.

## Decision

Server orchestration depends on capability-specific `AeadProvider`, `SignatureProvider`, and `KemProvider` contracts. Providers return opaque key handles and public artifacts. Secrets remain in the expiring `KeyVault`; `ExperimentService` persists public or redacted evidence only. Provider-specific types do not cross the service boundary.

## Alternatives

- Browser-only cryptography: useful for classical basics but cannot demonstrate the intended server trust boundary.
- One generic crypto interface: hides capability differences and encourages invalid abstractions.
- Persisting exported private keys: unacceptable for this learning design.

## Consequences

Provider contract tests are mandatory. Introducing KMS/HSM or Node-native PQC affects provider adapters rather than learning workflows. Noble Post-Quantum remains explicitly educational and non-constant-time.

## Revisit when

Individual key-generation/encapsulation steps require separately addressable provider operations or a managed key service is introduced.
