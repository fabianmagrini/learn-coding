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

### Browser benchmarking

Use the [benchmark interpretation guide](learning/BENCHMARK-INTERPRETATION.md) to compare runs, practice with a worked example, and report results with their conditions.

Read the evidence labels before comparing numbers. **Measured** identifies elapsed times observed by Browser Web Crypto timing runs. **Derived** identifies calculations, including timing statistics, throughput rates, and byte totals. **Standard-defined** identifies the fixed signature lengths taken from the linked specifications. **Illustrative** identifies workload and protocol inputs chosen for practice. A derived protocol total changes with the assumed inputs. A new timing run produces new elapsed measurements while fixed signature lengths stay the same.

The protocol budget comparison separates a TLS artifact subtotal from a signed JWT’s encoding and HTTP Authorization value. Certificate sizes, signatures, and HTTP limits are sample inputs. Use actual certificate chains, token profiles, and deployment limits when sizing a rollout.

The workload size comparison uses FIPS artifact lengths and synthetic counts. It scales public keys and ciphertext by exchange count and signatures by both exchange count and signatures per exchange. Its subtotals cover raw artifacts and omit certificate and protocol overhead.

Each successful run displays its provider, algorithm, timer, UTC start timestamp, browser-reported user agent and logical processor count, and page visibility at the start and end. Browser-reported values may be reduced. Visibility samples describe the endpoints of the run. Results and metadata stay in page memory and clear on reload.

The timing summary reports the median, P75, and P95 in milliseconds per batch. The median averages the two central values for an even sample count. Each percentile uses the observed value at rank `ceil(p × sample count)` in ascending order. For eight samples P75 is the sixth value and P95 is the maximum. Treat these as summaries of this run rather than estimates of production tail latency.

In **Benchmarking → Repeat a SHA-256 benchmark**, run the same fixed workload twice. Each run hashes a 256 KiB zero-filled buffer, discards three untimed warm-up operations, and records eight batch durations. Each batch awaits eight Web Crypto calls sequentially. Input allocation stays outside the timed interval. Compare local samples under similar conditions. Browser scheduling and timer resolution affect elapsed time. The signature chart contains fixed artifact sizes and stays independent of timing runs.

In **Benchmarking → Compare digest throughput**, predict which scheduling mode will finish faster. Each mode warms up with three untimed calls and measures 64 local SHA-256 digests of the same 256 KiB zero-filled input. The sequential run comes first. The concurrent run submits groups of four and waits for each group to finish before submitting the next. Both time the full workload, including API and scheduling overhead. The page prevents overlap with its other timing benchmark.

Throughput divides the completed count by the timed duration in seconds. If the clock does not advance, the rate is unavailable. The result captures the browser-reported user agent and stays in page memory. In-flight requests show what the page submitted. The browser controls actual parallel execution. Repeat under similar conditions and consider run order and device load when comparing rates. Per-request latency requires separate timing for each request.

### ML-KEM-768 interoperability exercise

From the CryptoLab directory on macOS or Linux, run `npm run test:interop` with OpenSSL 3.5 or newer on your PATH. OpenSSL generates the receiving key pair. The script checks the public key container before extracting its raw payload. Noble encapsulates to that public key and OpenSSL decapsulates the resulting ciphertext. The check compares the shared material internally and reports only provider names, byte lengths, and the match result.

The exercise verifies one direction of exchange with the locally installed implementations. It handles a fresh educational key pair and keeps private and shared bytes in process memory. Only public ciphertext is written to a temporary directory. The command runs separately from the standard suite because OpenSSL support depends on the host. [OpenSSL pkeyutl](https://docs.openssl.org/3.5/man1/openssl-pkeyutl/) · [RFC 9935 public-key encoding](https://www.rfc-editor.org/rfc/rfc9935.html#section-4)

Results contain an identifier, algorithm, provider, status, measured duration, timestamp, public artifacts, and assertions. Key handles are random identifiers for temporary in-process entries. Shared secrets appear only as `redacted` with their byte length.

Large public keys, ciphertexts, and signatures are truncated in JSON while their exact raw byte lengths are retained. The development vault expires keys after five minutes and loses every entry when the process exits. A persisted expired handle cannot recover a key. A production system would replace this vault with a managed KMS or HSM.
