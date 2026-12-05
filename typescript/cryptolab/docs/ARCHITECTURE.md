# CryptoLab architecture

## Goals

CryptoLab is an educational system that makes cryptographic choices observable. The architecture keeps learning content and UI independent from cryptographic execution so that simulated browser experiments can later be replaced by Node.js, OpenSSL, or Noble providers without changing the product flows.

## Current boundaries

```text
React application
  ├── labs and reusable presentation components
  ├── static catalogue and synthetic estate data
  └── domain modules
       ├── hashing and byte encoding
       ├── ML-KEM learning state machine
       ├── cryptographic policies and compatibility
       └── discovery filtering and summaries
```

`src/domain` is framework-independent. It contains deterministic rules, immutable configuration, and small provider contracts. React owns interaction state and rendering only. `src/data.ts` provides synthetic demonstration records.

## Provider direction

Production-like cryptographic experiments should execute behind capability-specific contracts:

```ts
interface KeyEncapsulationProvider {
  generateKeyPair(algorithm: KemAlgorithm): Promise<KemKeyPair>;
  encapsulate(publicKey: PublicKeyReference): Promise<EncapsulationResult>;
  decapsulate(privateKey: PrivateKeyReference, ciphertext: Uint8Array): Promise<Uint8Array>;
}
```

Private keys must remain opaque provider handles. A future API should select providers from policy, validate inputs at its boundary, emit structured experiment results, and never return secret key material to the browser.

## Extension rules

1. Put algorithm metadata in immutable catalogue modules.
2. Put state transitions and security rules in `src/domain`, with unit tests.
3. Keep provider-specific APIs behind narrow capability interfaces.
4. Treat measured results and illustrative values as different data types and label them in the UI.
5. Add a user-journey test for every new interactive lab flow.

## Intended monorepo evolution

When real providers arrive, split the project into `apps/web`, `apps/api`, `packages/contracts`, `packages/crypto-policy`, and provider packages. The current domain APIs are deliberately small enough to move without rewriting the UI.
