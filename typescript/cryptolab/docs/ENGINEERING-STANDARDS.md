# Engineering standards

CryptoLab is both a learning product and a software-architecture example. These standards explain the qualities that automated checks and reviews protect.

## Prefer deep modules

A deep module exposes a small, stable surface while hiding meaningful decisions. Depth is about the ratio of capability to interface size, not the number of lines or classes.

Good examples in CryptoLab include:

- `ExperimentService`, which exposes run/list/get operations while hiding timing, evidence construction, redaction, assertion aggregation, IDs, and persistence;
- capability-specific provider contracts, which hide Node Crypto and Noble APIs from orchestration;
- `lessonSchema`, which provides one validation boundary for lesson structure, provenance, references, activities, and progress;
- feature entry points under `src/features/index.ts`, which keep routing independent from feature implementation.

Avoid pass-through wrappers, one-class-per-file ceremony, generic repositories for data that has no persistence boundary, and interfaces with only one trivial implementation unless they protect a real trust or replacement boundary.

## Dependency direction

```text
App composition -> feature public surface -> shared components + browser domain
                                      \----> learning contracts

API composition -> experiment service -> provider/repository contracts
                                  \----> provider and SQLite adapters
```

- `src/domain` contains framework-independent browser rules and imports only sibling domain modules.
- `src/learning` contains learning contracts and may depend on Zod, not React or feature code.
- `src/components` is presentation-only and does not depend on features or the server.
- `src/features` may use components, domain rules, learning contracts, and browser APIs; it never imports server implementation.
- `server` never imports browser implementation.
- `src/App.tsx` uses the feature public surface rather than feature internals.

`npm run architecture:check` enforces these dependency rules in CI. When a valid design needs a new direction, update the architecture decision first rather than bypassing the check.

## Feature shape

Each laboratory owns its interaction state and presentation under `src/features/<feature>/`. Other modules import it through a feature `index.ts`. Extract domain rules when they can be expressed without React or when multiple views need them. Keep local details local; sharing similar-looking code prematurely often creates a shallow abstraction.

Application composition resolves routes, navigation, and top-level providers. It does not implement laboratory behavior. Shared components express recurring visual semantics without knowing which laboratory consumes them.

## Technology policy

- Prefer maintained platform APIs before dependencies.
- Pin direct dependency versions and commit the lockfile.
- Add a dependency only when it removes substantial risk or complexity.
- Check release notes for framework and test-tool upgrades; keep the Playwright package and CI image on the same version.
- Run `npm outdated` during planned maintenance, not as an automatic major-version upgrade.
- Run `npm audit --audit-level=high` in the full verification path and CI.

Modern does not mean maximal. CryptoLab intentionally avoids a state framework, ORM, component framework, and monorepo tooling until demonstrated complexity justifies them.

## Testing architecture

Tests follow the boundary that owns the behavior:

- pure domain rules: Vitest unit tests;
- providers: contract tests and published vectors where available;
- API trust boundaries: Fastify injection with in-memory SQLite;
- feature behavior: Testing Library through accessible roles and visible outcomes;
- complete journeys and responsive behavior: Playwright;
- automatically detectable WCAG A/AA regressions: Axe through Playwright at desktop and mobile sizes;
- dependency direction: architecture fitness check;
- documentation navigation: link check.

Coverage is a backstop, not the objective. Assertions should demonstrate behavior, failures, redaction, and invariants. Do not test private implementation details merely to increase a percentage.

## Change checklist

1. Identify the owning module and its public surface.
2. Keep dependencies pointing inward toward stable rules and contracts.
3. Add the lowest-layer test that proves the behavior and one user-visible journey when appropriate.
4. Update the relevant ADR or documentation when a durable boundary changes.
5. Run `npm run verify:full` before handoff.
