# Testing strategy

CryptoLab uses Vitest, Testing Library, and jsdom.

## Test layers

- Domain unit tests cover encoding, hashing, bounded KEM transitions, policy compatibility, discovery queries, key expiry, and provider contracts.
- API integration tests execute AES-GCM, ECDSA, and ML-KEM-768 against in-memory SQLite and validate persistence, redaction, rejection, and retrieval.
- UI journey tests cover hashing, ML-KEM progression/reset, crypto-policy consequences, and CBOM filtering.
- `npm run build` supplies strict TypeScript and production-bundle verification.
- Playwright smoke tests cover deep links, real Web Crypto behavior, mobile navigation, and browser-console errors.

## Commands

```bash
npm test
npm run test:coverage
npm run build
npm run test:e2e
```

Coverage thresholds apply to `src/domain` and `server`: 85% lines/functions/statements and 80% branches. UI tests intentionally assert user-visible outcomes instead of component internals.

## Manual browser smoke test

Run this checklist before merging a change that affects layout or interaction:

1. Run `npm run dev` and open the URL printed by Vite.
2. At a desktop viewport (approximately 1440 × 900), confirm the command center, estate chart, activity list, and laboratory cards render without overlap.
3. Open the classical lab, change the message, generate a digest, and confirm the status becomes **Verified**.
4. Complete all four ML-KEM steps, confirm the final button is disabled, then reset the experiment.
5. Select the PQC policy, confirm the Payment Gateway requires an update, and rotate the keys.
6. Filter discovery findings by `sha-256` and confirm only the certificate-chain finding remains.
7. At a mobile viewport (approximately 390 × 844), open and close the navigation and confirm the laboratory content remains usable without horizontal page overflow.
8. Check the browser console for uncaught errors and React warnings.

Playwright runs desktop Chromium and an iPhone-sized Chromium context. It starts the API and web servers, executes API-backed ML-KEM, and revisits the persisted result. Install Chromium once with `npx playwright install chromium`. GitHub Actions uses the matching Playwright container and runs unit, coverage, API build, web build, and E2E checks.

## Adding a feature

Add tests in this order: domain rule, failure or boundary case, and one user-visible integration path. Cryptographic code should use published test vectors whenever real provider execution is added.
