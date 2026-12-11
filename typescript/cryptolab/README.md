# CryptoLab

An interactive post-quantum cryptography and crypto-agility learning playground.

[Start here](docs/learning/START-HERE.md) to choose a learning path or try a short worked example without running the application.

Running a team session? Use the [facilitator guide](docs/learning/TEAM-WORKSHOP.md) for a 60-minute workshop with a shared first experiment and a Crypto Storm team decision.

CryptoLab is also an architecture learning example: it uses deep feature and service modules, explicit trust boundaries, executable dependency rules, and layered tests. See [Engineering Standards](docs/ENGINEERING-STANDARDS.md).

## Run locally

### Prerequisites

- Node.js 22.13 or newer on the 22.x line, or a newer LTS line. The API uses built-in `node:sqlite`. [Node.js SQLite documentation](https://nodejs.org/api/sqlite.html)
- npm 10 or newer

The experiment service uses Node.js Crypto for classical algorithms and Noble Post-Quantum for ML-KEM-768. A future Node-native ML-KEM or ML-DSA provider would require Node.js 24.

```bash
npm ci
npm run dev
```

Then open the URL printed by Vite.

This starts the Fastify API on `127.0.0.1:8787` and Vite on its printed URL. Vite proxies `/api` to the service. Experiment history is stored in `data/experiments.sqlite`.

Use `npm ci` for a reproducible installation from `package-lock.json`. Use `npm install` only when intentionally changing dependencies.

## Included in this MVP

- Cryptographic estate command center and Crypto Storm scenario
- Real browser SHA-256, AES-256-GCM, and ECDSA experiments through Web Crypto
- API-backed AES-256-GCM, ECDSA P-256, and real ML-KEM-768 experiments
- SQLite experiment history with measured duration, assertions, and public evidence
- Interactive ML-KEM-768 key encapsulation walkthrough
- Hybrid crypto and quantum-threat learning flows
- Signature-size benchmarking visualization
- Simulated bank crypto-policy switching and key rotation
- Discovery findings and CBOM-oriented inventory view
- Governed AI remediation workflow

The guided PQC walkthrough is conceptual; the provider runtime performs real ML-KEM-768 operations. Neither path exposes private key material or shared secrets to the UI.

## Quality checks

```bash
npm run verify
npm run verify:full
```

`verify` runs formatting, unit/integration tests, coverage, the production build, and documentation link checks. `verify:full` also runs browser journeys and the dependency audit.

## Project structure

```text
src/components/ Shared laboratory presentation components
src/domain/     Framework-independent cryptographic rules and provider seams
src/features/   Deep feature modules exposed through one public surface
src/learning/   Versioned lesson, activity, claim, and progress contracts
server/         Fastify API, providers, key vault, orchestration and SQLite
src/test/       Shared browser-like test setup
src/App.tsx     Routed application shell and remaining MVP labs
src/data.ts     Typed synthetic catalogue and estate records
e2e/            Playwright desktop and mobile smoke tests
docs/learning/  Long-form learning guides and their authoring conventions
docs/decisions/ Durable architecture decision records
fixtures/       Synthetic educational inputs only
AGENTS.md       Repository rules for human and agentic contributors
```

Read [Architecture](docs/ARCHITECTURE.md), [Engineering Standards](docs/ENGINEERING-STANDARDS.md), [Testing](docs/TESTING.md), and [Security](docs/SECURITY.md) before adding a real cryptographic provider.

The API and evidence model are documented in [Experiment Runtime](docs/EXPERIMENT-RUNTIME.md).

Educational work is planned and tracked in the [Learning Backlog](docs/LEARNING-BACKLOG.md). See the backlog’s Current focus for the active milestone. Before contributing learning content, read the [lesson authoring guide](docs/CONTRIBUTING-LESSONS.md) and the [agent instructions](AGENTS.md).

The first complete guided journey is the [ML-KEM-768 lesson](docs/learning/ML-KEM-768.md), available interactively at `/labs/pqc`.
