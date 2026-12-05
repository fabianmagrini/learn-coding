# ADR 0006: Deep feature modules and fitness checks

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

The MVP originally implemented several laboratories directly in `App.tsx`. The behavior was tested, but routing, application composition, and feature details changed together. Documented dependency intentions could also regress without a failing CI check.

## Decision

Each laboratory is a feature module that owns its interaction state and presentation. `src/features/index.ts` is the application-facing public surface; `App.tsx` owns only routing, navigation, and composition. Framework-independent rules remain in `src/domain`, and shared visual semantics remain in `src/components`.

CryptoLab favors deep modules: small public APIs that hide cohesive decisions. Interfaces are introduced for real capability, trust, or replacement boundaries—not as mandatory wrappers around every implementation.

An architecture fitness script enforces dependency direction for domain, learning, component, feature, server, and application-composition layers. CI runs it alongside formatting, tests, coverage, builds, documentation checks, and audits.

## Alternatives

- Keep all labs in `App.tsx`: fewer files, but a shallow application module and growing change coupling.
- Create a component for every visual fragment: more files without necessarily hiding decisions.
- Adopt a full architecture-lint framework: powerful, but unnecessary while the dependency rules remain small and explicit.
- Split into a monorepo immediately: operational overhead without independently deployed applications or packages.

## Consequences

Feature behavior is easier to find, test, and replace. Application composition sees a small public surface. Contributors must intentionally update the fitness rules and ADR when adding a new dependency direction. The lightweight checker handles static imports; TypeScript and review still protect semantics it cannot infer.

## Revisit when

Dynamic imports, package boundaries, or multiple applications make the lightweight fitness checker insufficient, or independent deployment justifies the documented monorepo evolution.
