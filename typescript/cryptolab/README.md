# CryptoLab

An interactive post-quantum cryptography and crypto-agility learning playground.

## Run locally

### Prerequisites

- Node.js `20.19+` or `22.12+` (Node.js 22 LTS or newer is recommended)
- npm 10 or newer

The browser application does not require Node.js 24. Node.js 24 is only required when a future native ML-KEM or ML-DSA provider service is introduced.

```bash
npm ci
npm run dev
```

Then open the URL printed by Vite.

Use `npm ci` for a reproducible installation from `package-lock.json`. Use `npm install` only when intentionally changing dependencies.

## Included in this MVP

- Cryptographic estate command center and Crypto Storm scenario
- Real browser SHA-256, AES-256-GCM, and ECDSA experiments through Web Crypto
- Interactive ML-KEM-768 key encapsulation walkthrough
- Hybrid crypto and quantum-threat learning flows
- Signature-size benchmarking visualization
- Simulated bank crypto-policy switching and key rotation
- Discovery findings and CBOM-oriented inventory view
- Governed AI remediation workflow

The browser PQC experiences are conceptual simulations. Real ML-KEM and ML-DSA execution belongs in a Node.js 24 provider service and should never expose private key material to the UI.

## Quality checks

```bash
npm test
npm run test:coverage
npm run build
npm run test:e2e
```

## Project structure

```text
src/components/ Shared laboratory presentation components
src/domain/     Framework-independent cryptographic rules and provider seams
src/features/   Feature-owned laboratory UI and interaction state
src/test/       Shared browser-like test setup
src/App.tsx     Routed application shell and remaining MVP labs
src/data.ts     Typed synthetic catalogue and estate records
e2e/            Playwright desktop and mobile smoke tests
docs/           Architecture, testing, and security decisions
```

Read [Architecture](docs/ARCHITECTURE.md), [Testing](docs/TESTING.md), and [Security](docs/SECURITY.md) before adding a real cryptographic provider.
