# Testing strategy

CryptoLab uses Vitest, Testing Library, and jsdom.

## Test layers

- Domain unit tests cover encoding, hashing, bounded KEM transitions, policy compatibility, and discovery queries.
- UI journey tests cover hashing, ML-KEM progression/reset, crypto-policy consequences, and CBOM filtering.
- `npm run build` supplies strict TypeScript and production-bundle verification.
- Browser smoke testing remains appropriate for responsive layout and visual regressions.

## Commands

```bash
npm test
npm run test:coverage
npm run build
```

Coverage thresholds apply to `src/domain`: 90% lines/functions/statements and 80% branches. UI tests intentionally assert user-visible outcomes instead of component internals.

## Adding a feature

Add tests in this order: domain rule, failure or boundary case, and one user-visible integration path. Cryptographic code should use published test vectors whenever real provider execution is added.
