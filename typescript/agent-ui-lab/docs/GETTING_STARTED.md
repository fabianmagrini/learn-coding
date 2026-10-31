# Getting started

## Prerequisites

- Node.js 20 or newer.
- npm 10 or newer.

No model API key, database or external service is required for the current deterministic demos.

## Install

From `typescript/agent-ui-lab`:

```bash
npm install
```

## Run an application

Banking Copilot is the default:

```bash
npm run dev
```

Each other app has a root shortcut:

| Application                      | Command                  |
| -------------------------------- | ------------------------ |
| Banking Operations Copilot       | `npm run dev:banking`    |
| AI Pull Request Review Workbench | `npm run dev:review`     |
| Incident Commander               | `npm run dev:incident`   |
| AI Solution Designer             | `npm run dev:designer`   |
| Customer Onboarding Orchestrator | `npm run dev:onboarding` |
| Generative Analytics Studio      | `npm run dev:analytics`  |
| Collaborative Document Studio    | `npm run dev:document`   |
| Agent Control Tower              | `npm run dev:tower`      |

The development server opens on `http://localhost:4173` by default. Run one app at a time unless you override its Vite port.

You can also address a workspace directly:

```bash
npm run dev -w @agent-ui/analytics-studio
```

## Validate the repository

```bash
npm run typecheck
npm run build
npm test
npm run format:check
```

- `typecheck` checks every application and package through the shared TypeScript configuration.
- `build` type-checks and creates a production bundle for all eight applications.
- `test` runs the Vitest suite as tests are added.
- `format:check` verifies consistent source, manifest, stylesheet and documentation formatting.

Use `npm run check` to run the complete test, build and formatting gate.

## Add an application

1. Create `apps/<name>/package.json` with a unique `@agent-ui/*` workspace name.
2. Add `index.html` and `src/main.tsx`.
3. Depend on shared packages with the workspace version `"*"`.
4. Add a root `dev:*` shortcut when the application is part of the public portfolio.
5. Add its demo flow to `docs/DEMO_GUIDE.md`.

Keep product-specific state and fixtures in the app. Move code into a package only when it has a stable platform responsibility or multiple consumers.

## Add a package

1. Create `packages/<name>/package.json`.
2. Export a narrow public API from `src/index.ts`.
3. Avoid deep imports from package consumers.
4. Add tests beside the behavior or under `tooling/testing` for cross-package contracts.
5. Document the responsibility in `docs/PLATFORM_PACKAGES.md`.

## Common issues

### Port 4173 is already in use

Stop the existing dev server or run the workspace with an alternate port:

```bash
npm run dev -w @agent-ui/pr-review -- --port 4174
```

### Workspace imports do not resolve

Run `npm install` from the monorepo root. npm creates the workspace links there; installing inside an individual app is not supported.

### Styles are missing

Every app entry point must import the shared stylesheet:

```ts
import '@agent-ui/ui/styles.css'
```

### A root build fails after package changes

Run `npm run typecheck` first. It produces a shorter error stream than the eight-app build and usually identifies the package boundary causing the failure.
