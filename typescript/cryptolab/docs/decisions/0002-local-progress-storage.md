# ADR 0002: Local progress storage

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

Learners should resume lessons without creating an account or disclosing learning behavior. Stored state must survive lesson evolution without retaining experiment messages or cryptographic artifacts.

## Decision

Progress uses the versioned `LessonProgress` contract and will be stored locally in the browser. It contains lesson/section IDs, completed activity IDs, prediction choices, knowledge-check outcomes, attempts, and timestamps only. Provide reset first, then export and deletion before progress features are considered complete.

## Alternatives

- Server accounts: adds identity, consent, security, and operational scope.
- Unversioned local storage: simple initially but unsafe to evolve.
- No persistence: conflicts with the resume requirement.

## Consequences

Progress is device/browser-specific and is not a credential or certification record. Schema migrations must fail safely and offer reset. Lesson messages, keys, ciphertexts, signatures, and experiment evidence are excluded.

## Revisit when

Cross-device learning becomes an explicit requirement with an approved privacy and identity design.
