# Agent UI Lab documentation

Agent UI Lab is an engineering portfolio for testing agent-native application patterns with TypeScript and React. It contains eight independently runnable applications and a shared platform layer.

## Start here

| Document                                    | Purpose                                                                 |
| ------------------------------------------- | ----------------------------------------------------------------------- |
| [Product brief](./BRIEF.md)                 | Goals, application concepts, technology choices and evaluation criteria |
| [Architecture](./ARCHITECTURE.md)           | Monorepo boundaries, runtime flow, state ownership and extension points |
| [Getting started](./GETTING_STARTED.md)     | Installation, commands, development workflow and troubleshooting        |
| [Demo guide](./DEMO_GUIDE.md)               | A repeatable walkthrough for presenting all eight applications          |
| [Platform packages](./PLATFORM_PACKAGES.md) | Responsibilities and public contracts of the shared packages            |
| [Testing strategy](./TESTING.md)            | Quality gate, current coverage and future test requirements             |

## Current implementation status

The repository currently provides a polished, deterministic UI prototype for every application. The shared packages define the initial contracts for events, tools, collaboration, authorization, telemetry and mock services.

The deterministic runtime is intentional: every demo works locally without credentials or external systems. Connecting real TanStack AI, AG-UI and CopilotKit runtimes is the next integration phase; the boundaries documented here are designed for that work.

## Design principles

- The backend-owned persisted document is authoritative.
- Agent working state is explicit and observable.
- Tools are typed and enforced on the server boundary.
- Consequential actions stop at an approval boundary.
- Generated interfaces use a controlled component registry.
- Every run can be reconstructed from events and traces.
- CopilotKit is an optional collaboration capability, not a platform-wide requirement.
