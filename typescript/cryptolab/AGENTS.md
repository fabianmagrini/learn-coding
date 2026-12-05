# CryptoLab agent instructions

## Mission

CryptoLab is an educational cryptographic engineering playground. Optimize for conceptual accuracy, safe trust boundaries, learner understanding, accessibility, testability, and maintainable feature boundaries—in that order. Do not optimize for feature count at their expense.

## Sources of truth

Read these before changing the project:

1. `AGENTS.md`
2. `docs/LEARNING-BACKLOG.md`
3. `docs/ARCHITECTURE.md`
4. `docs/ENGINEERING-STANDARDS.md`
5. `docs/SECURITY.md`
6. `docs/TESTING.md`
7. `docs/EXPERIMENT-RUNTIME.md`
8. Relevant ADRs under `docs/decisions/`

For learning content, also read `docs/CONTRIBUTING-LESSONS.md` and the relevant primary sources. If instructions conflict, stop and report the conflict. Do not silently weaken security, accessibility, evidence, or content requirements.

## Backlog workflow

Work on one stable backlog ID or explicitly requested vertical slice at a time. Before implementation:

1. Identify the backlog ID and learner outcome.
2. Check dependencies and exclusions.
3. List acceptance criteria, tests, references, and documentation.
4. Confirm prerequisite items are complete or explicitly approved for combined delivery.

Do not mark an item complete because code merely exists. On completion, change its marker to `[x]`, add implementation/test evidence, update active focus if needed, and update affected documentation. Do not opportunistically complete adjacent items.

## Scope discipline

- Prefer one coherent vertical slice and fewer than roughly 15 touched files.
- Do not perform unrelated refactoring or rewrite stable backlog IDs.
- Preserve behavior outside the requested scope.
- Justify new dependencies, pin exact versions, update the lockfile, and run `npm audit`.
- Do not change public contracts without updating consumers, tests, and documentation.
- Do not introduce a new framework when existing project capabilities are sufficient.

## Architecture boundaries

- `src/domain/`: framework-independent browser domain rules.
- `src/features/`: feature-owned UI and interaction state.
- `src/features/index.ts`: public feature surface used by application composition.
- `src/components/`: shared presentation components.
- `src/learning/`: lesson contracts, validation, and learning-domain rules.
- `server/providers/`: provider-specific cryptographic execution.
- `server/experimentService.ts`: orchestration and public evidence construction.
- `server/repository.ts`: experiment persistence.
- `server/keyVault.ts`: opaque, expiring secret handles.
- `docs/learning/`: long-form learning guides.
- `docs/decisions/`: durable architectural decisions.
- `fixtures/learning/`: approved synthetic educational fixtures.

React components must not perform server-side cryptographic operations. Provider-specific types must not leak into UI or orchestration contracts.

Prefer deep modules: small public surfaces that hide cohesive decisions. Do not create pass-through wrappers or interfaces without a real capability, trust, or replacement boundary. Keep `src/App.tsx` focused on routing and composition, and run `npm run architecture:check` when changing imports or module boundaries.

## Cryptographic implementation rules

- Use platform cryptography or an explicitly approved, reviewed library.
- Never implement production cryptographic primitives manually.
- Keep private keys and shared secrets behind opaque handles.
- Never place secrets in API responses, SQLite records, logs, screenshots, browser state, fixtures, or test failure output.
- Use synthetic data only; validate algorithms and formats at trust boundaries.
- Preserve request limits, timeouts, allowlists, rate limits, and key expiry.
- Treat a KEM as key establishment, not peer authentication.
- Explain authentication, downgrade, nonce, lifecycle, and protocol boundaries where relevant.
- Do not present browser timing as a universal performance result.

The Noble Post-Quantum provider is educational and does not claim constant-time execution.

## Lesson requirements

Complete lessons follow: **Learn → Predict → Run → Inspect → Challenge → Check → Continue**.

Every lesson defines audience, prerequisites, objectives, estimated duration, misconceptions, primary references, and a next lesson. Support quick, engineering, mathematical, and enterprise depth where useful; mathematical depth must remain optional to the main journey.

Lesson content must validate against `src/learning/schema.ts`. Do not create lesson-specific content structures that bypass the shared schema without an approved ADR.

## Claim provenance and references

Classify factual claims as `standard-defined`, `measured`, `derived`, `illustrative`, or `hypothetical`.

- Standards and security claims require primary sources.
- Measured values identify provider and environment.
- Illustrative values must not resemble measured results.
- Hypothetical threats are explicitly labelled.
- Simplified mathematics states omitted real-world properties.
- Key size alone never establishes equivalent security.

Prefer NIST publications, RFCs, official Node.js/OpenSSL/CycloneDX/provider documentation, and original research. Blogs may provide context but cannot be the sole authority for standards or security claims.

## Accessibility

All learning interactions must be keyboard operable, screen-reader labelled, understandable without color, usable with reduced motion, and responsive at supported sizes. Diagrams require textual equivalents. Hover content must also work through focus or explicit activation. Knowledge checks explain correct and incorrect answers.

## Learner progress and privacy

- Progress is local by default and requires no account.
- Version stored progress schemas and provide reset behavior.
- Do not store learner messages or cryptographic artifacts as progress.
- Preserve a path for progress export and deletion.
- Never present lesson completion as professional certification.

## Testing and verification

Run:

```bash
npm run verify
npm run verify:full
```

Use the appropriate layer:

- Domain rule: unit test.
- Provider behavior: provider contract test.
- API boundary: Fastify injection test.
- React interaction: Testing Library test.
- Complete learner journey: Playwright test.

Use published vectors for real provider behavior. Do not reduce thresholds, delete tests, weaken assertions, or exclude files to make CI pass. Domain and service coverage remains 100% for statements, branches, functions, and lines.

## Documentation and decisions

Update documentation in the same change as behavior. Keep current behavior separate from future direction. Create or update an ADR when changing lesson schemas, persistence, provenance, provider boundaries, accessibility policy, or another durable cross-feature decision.

## Definition of done

A backlog item is complete only when:

- Acceptance criteria are satisfied with evidence.
- Relevant automated tests pass at the correct layers.
- Coverage thresholds remain satisfied.
- Browser tests pass when learner behavior changes.
- Accessibility and security boundaries are verified.
- Claims have provenance and primary references.
- Documentation and backlog state are current.
- Formatting, build, audit, link, and CI checks pass.
- No unrelated changes or generated artifacts are included.

Human review is required before completing a milestone and for security claims, mathematical explanations, new providers, secret-handling changes, new dependencies, and claims marked `standard-defined`.

## Git practices

- Use focused commits and the existing commit-message style.
- Do not commit generated builds, SQLite databases, coverage, traces, or secrets.
- Do not amend, force-push, rewrite history, or delete user work unless explicitly requested.
- Do not push unless the user explicitly requests it.
