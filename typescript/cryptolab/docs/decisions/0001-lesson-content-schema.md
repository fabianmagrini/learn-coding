# ADR 0001: Typed lesson content schema

- **Status:** Accepted
- **Date:** 2026-12-06

The run activity allowlist includes `sha-256`, `hmac`, `hkdf`, `x25519`, and `rsa` for browser Web Crypto. An experiment identifier describes the lesson capability and does not imply an API route.

## Context

Multiple lessons and coding agents need compatible navigation, activities, references, progress, and assessment behavior. Lesson-specific component trees would duplicate infrastructure and make content impossible to validate consistently.

## Decision

Lesson definitions validate through the versioned Zod contracts in `src/learning/schema.ts`. Stable kebab-case IDs identify lessons, sections, activities, claims, and references. Activities use a discriminated union for learn, predict, run, inspect, challenge, check, and continue steps.

## Alternatives

- Unvalidated Markdown front matter: easy to author, but insufficient for interactive activity contracts.
- Lesson-specific React components: flexible, but duplicates progress and accessibility behavior.
- A remote CMS: unnecessary operational scope for the learning demo.

## Consequences

Agents must extend the shared schema before inventing new activity shapes. Schema changes require migration consideration, tests, documentation, and human review. Long prose may still live in Markdown, referenced by typed lesson metadata.

## Revisit when

The schema prevents a proven learning activity, content authors require non-code authoring, or a CMS becomes an explicit product goal.
