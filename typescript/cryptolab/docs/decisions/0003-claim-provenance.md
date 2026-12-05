# ADR 0003: Claim provenance

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

CryptoLab combines standards, local measurements, simplified demonstrations, derived explanations, and hypothetical threats. Presenting them alike would teach misleading conclusions.

## Decision

Every material claim is classified as `standard-defined`, `measured`, `derived`, `illustrative`, or `hypothetical`. Standard-defined and derived claims reference sources; measured claims include provider and environment context. Standards and security claims prefer primary sources. The lesson schema enforces the core metadata requirements.

## Alternatives

- Free-text citations: cannot reliably distinguish evidence classes.
- References only at the end of a lesson: makes individual claims hard to audit.

## Consequences

Content takes longer to author but becomes reviewable and safer to reuse. UI components must display provenance without overwhelming the primary lesson. Human review is required for security claims and standard-defined content.

## Revisit when

User research demonstrates a clearer provenance vocabulary with equivalent rigor.
