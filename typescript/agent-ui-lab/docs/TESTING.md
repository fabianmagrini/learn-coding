# Testing strategy

## Quality gate

Run the complete local gate from the monorepo root:

```bash
npm run check
```

The gate runs, in order:

1. the Vitest suite;
2. TypeScript checks across every app and package;
3. production builds for all eight applications.

## Test layers

### Contract and policy tests

Small unit tests protect the platform rules most likely to create cross-application failures:

- AG-UI terminal-event classification and run correlation;
- authorization allow/deny behavior;
- collaboration revision increments and unrelated-event handling;
- typed tool execution;
- trace identifiers and attributes;
- mock-service latency and fixture isolation.

These tests live beside their package implementations under `packages/*/src`.

### Runtime integration tests

The agent-runtime test consumes the complete async event generator and verifies:

- lifecycle ordering;
- one correlation ID across the run;
- typed tool metadata;
- a terminal success event.

When the real TanStack AI adapter is added, the same assertions should run against recorded provider streams and a deterministic fake provider.

### React workflow tests

`packages/ui/src/PortfolioApp.test.tsx` exercises user-observable behavior with Testing Library:

- all seven operational applications render the correct domain workspace;
- each primary agent action enters a running state;
- each run stops at its domain-specific human approval request;
- approval changes to an explicit approved state;
- queue selection updates agent context;
- follow-up prompts update the conversation and clear the composer;
- the portfolio rail exposes all eight apps and navigates between them;
- Solution Designer turns the “add a cache” request into shared canvas state.

Queries prefer roles, labels and visible text. This keeps the tests aligned with accessibility semantics instead of component internals.

## Current baseline

The current baseline is:

- 9 test files;
- 25 tests;
- all shared platform packages with executable behavior covered;
- all eight demos represented in interaction tests;
- both approval and rejection decisions covered;
- eight production bundles built by the final quality gate.

## Adding tests

Use the suffix `.test.ts` or `.test.tsx` anywhere under `packages/`. Cross-package harnesses belong in `tooling/testing`.

For a new workflow, cover at least:

1. initial state;
2. running or streaming state;
3. successful completion;
4. approval, rejection or cancellation when applicable;
5. failure and retry behavior;
6. the emitted protocol events.

## Next test investments

Before connecting production services, add:

- AG-UI schema validation and compatibility fixtures;
- disconnect, resume, cancellation and duplicate-event tests;
- authorization tests at the server tool boundary;
- idempotency tests for consequential writes;
- user/agent concurrent-edit conflict tests;
- Playwright browser tests for each standalone app;
- visual regression snapshots at supported breakpoints;
- accessibility checks with automated axe rules;
- persisted trace replay tests in Agent Control Tower.

The deterministic local runtime should remain available as the fast test double after real providers are introduced.
