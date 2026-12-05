# CryptoLab

An interactive post-quantum cryptography and crypto-agility learning playground.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL printed by Vite.

## Included in this MVP

- Cryptographic estate command center and Crypto Storm scenario
- Real browser SHA-256 experiment through Web Crypto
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
```

## Project structure

```text
src/domain/     Framework-independent rules and provider seams
src/test/       Shared browser-like test setup
src/App.tsx     Application composition and lab interactions
src/data.ts     Typed synthetic catalogue and estate records
docs/           Architecture, testing, and security decisions
```

Read [Architecture](docs/ARCHITECTURE.md), [Testing](docs/TESTING.md), and [Security](docs/SECURITY.md) before adding a real cryptographic provider.
