# CryptoLab architecture

## Goals

CryptoLab is an educational system that makes cryptographic choices observable. The architecture keeps learning content and UI independent from cryptographic execution so that simulated browser experiments can later be replaced by Node.js, OpenSSL, or Noble providers without changing the product flows.

## Current boundaries

```text
React application
  ├── App.tsx
  │    ├── route-driven application shell and navigation
  │    └── feature composition through the public feature surface
  ├── features/
  │    ├── one deep module per laboratory
  │    ├── feature-owned interaction state and presentation
  │    └── index.ts public application surface
  ├── components/
  │    └── shared laboratory presentation primitives
  ├── data.ts
  │    └── static catalogue and synthetic estate data
  └── domain/
       ├── hashing and byte encoding
       ├── ML-KEM learning state transitions
       ├── cryptographic policies and compatibility
       └── discovery filtering and summaries

Fastify experiment service
  ├── HTTP validation and resource limits
  ├── ExperimentService orchestration
  ├── capability-specific providers
  │    ├── node:crypto (AES-GCM and ECDSA)
  │    └── @noble/post-quantum (ML-KEM-768)
  ├── process-local expiring KeyVault
  └── SQLite public experiment evidence
```

`src/domain` is framework-independent. It contains deterministic rules, immutable configuration, browser cryptographic operations, and the current digest-provider seam. `src/data.ts` provides synthetic demonstration records. `src/App.tsx` is a thin route and application-composition layer. Each laboratory hides its interaction and presentation decisions behind an entry point under `src/features`; `src/features/index.ts` is the public surface visible to composition.

This is a feature-oriented modular architecture. A feature is deep when its small entry surface hides cohesive behavior and decisions; depth is not created by splitting every visual fragment into another file. Extract reusable domain rules only when they are framework-independent, and shared presentation only when it expresses recurring visual semantics. `npm run architecture:check` makes the documented dependency direction executable.

Laboratories have stable routes (`/labs/classical`, `/labs/pqc`, and so on). Browser history, direct navigation, and refresh therefore preserve the selected lab.

The API follows dependency inversion: orchestration depends on `AeadProvider`, `SignatureProvider`, `KemProvider`, and `ExperimentRepository` contracts rather than concrete libraries. Provider outputs contain opaque key handles and public artifacts. `ExperimentService` reduces them to persistable evidence; raw keys and shared secrets are never part of `ExperimentResult`.

SQLite is accessed through Node's built-in `node:sqlite` module. Node.js currently reports that API as experimental, so the repository contract is deliberately narrow and replaceable.

## Provider direction

Cryptographic experiments execute behind capability-specific contracts:

```ts
interface KemProvider {
  readonly id: string;
  run(): Promise<KemProviderResult>;
}
```

Private keys remain opaque provider handles. The API validates inputs at its boundary, emits structured experiment results, and never returns secret key material to the browser. Provider contracts can evolve toward finer-grained key generation, encapsulation, and decapsulation when the learning UI requires those individual operations.

## Extension rules

1. Put algorithm metadata in immutable catalogue modules.
2. Put state transitions and security rules in `src/domain`, with unit tests.
3. Keep provider-specific APIs behind narrow capability interfaces.
4. Treat measured results and illustrative values as different data types and label them in the UI.
5. Add a user-journey test for every new interactive lab flow.
6. Expose feature entry points through `src/features/index.ts`; do not deep-import feature implementation from application composition.

## Intended monorepo evolution

If the runtime grows beyond this learning project, the target architecture is a split into `apps/web`, `apps/api`, `packages/contracts`, `packages/crypto-policy`, and provider packages. This is a future direction rather than the current repository layout. The current provider and repository APIs are deliberately small enough to move without rewriting the UI.
