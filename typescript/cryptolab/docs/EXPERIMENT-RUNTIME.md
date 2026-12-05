# Experiment runtime

The runtime executes allowlisted cryptographic operations and records reproducible public evidence. It is an educational service, not a remote key-management system.

## Development

```bash
npm ci
npm run dev
```

The API listens on `http://127.0.0.1:8787`; Vite proxies `/api`. Override storage with `CRYPTOLAB_DB=/absolute/path.sqlite` and the port with `API_PORT=8788`.

## Endpoints

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness check |
| `GET` | `/api/algorithms` | Allowlisted capabilities |
| `GET` | `/api/providers` | Available implementations |
| `GET` | `/api/experiments` | Twenty newest results |
| `GET` | `/api/experiments/:id` | One persisted result |
| `POST` | `/api/experiments/aead` | AES-256-GCM round trip and tamper check |
| `POST` | `/api/experiments/signature` | ECDSA P-256 sign, verify, and modification check |
| `POST` | `/api/experiments/kem` | ML-KEM-768 encapsulation and decapsulation |

AEAD and signature requests accept `{ "message": "synthetic text" }`. KEM accepts no request body. Creation returns HTTP 201 and an `ExperimentResult`.

## Evidence and key lifecycle

Results contain an identifier, algorithm, provider, status, measured duration, timestamp, public artifacts, and assertions. Key handles are random identifiers for temporary in-process entries. Shared secrets appear only as `redacted` with their byte length.

Large public keys, ciphertexts, and signatures are truncated in JSON while their exact raw byte lengths are retained. The development vault expires keys after five minutes and loses every entry when the process exits. A persisted expired handle cannot recover a key. A production system would replace this vault with a managed KMS or HSM.
