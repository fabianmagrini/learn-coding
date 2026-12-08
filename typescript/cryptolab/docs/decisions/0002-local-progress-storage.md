# ADR 0002: Local progress storage

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

Learners should resume lessons without creating an account or disclosing learning behavior. Stored state must survive lesson evolution without retaining experiment messages or cryptographic artifacts.

## Decision

Progress uses the versioned `LessonProgress` contract and will be stored locally in the browser. It contains lesson/section IDs, completed activity IDs, prediction choices, knowledge-check outcomes, attempts, and timestamps only. Provide reset first, then export and deletion before progress features are considered complete.

The overview dashboard reads the existing per-lesson records through the progress store. It counts completed section IDs that still exist in the lesson and keeps lesson reset and export attached to the lesson.

Learning path bookmarks use a separate `cryptolab.path-bookmarks.v1` key containing a schema version and path IDs. Clearing bookmarks removes that record. Time estimates come from the path and lesson definitions and are calculated when the dashboard renders.

## Alternatives

### Implemented storage layout

Each lesson uses its own `cryptolab.lesson-progress.v1.<lesson-id>` key. The reader migrates matching records from the previous shared key. Reset removes the saved record and starts a fresh session. The learner can continue in memory if browser storage rejects writes.

Navigation and completion are separate actions. Opening another section changes the resume location. Marking a section complete updates the completion meter, including on the final section.

- Server accounts: adds identity, consent, security, and operational scope.
- Unversioned local storage: simple initially but unsafe to evolve.
- No persistence: conflicts with the resume requirement.

## Consequences

Progress is device/browser-specific and is not a credential or certification record. Schema migrations must fail safely and offer reset. Lesson messages, keys, ciphertexts, signatures, and experiment evidence are excluded.

## Revisit when

Cross-device learning becomes an explicit requirement with an approved privacy and identity design.
