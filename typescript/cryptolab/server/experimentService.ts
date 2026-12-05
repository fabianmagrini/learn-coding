import { randomUUID } from "node:crypto";
import { performance } from "node:perf_hooks";
import type {
  AeadProvider,
  ExperimentRepository,
  ExperimentResult,
  KemProvider,
  PublicArtifact,
  SignatureProvider,
} from "./domain.js";
const hex = (v: Uint8Array, max = 64) =>
  Buffer.from(v).toString("hex").slice(0, max);
export class ExperimentService {
  constructor(
    private readonly repo: ExperimentRepository,
    private readonly aead: AeadProvider,
    private readonly signature: SignatureProvider,
    private readonly kem: KemProvider,
  ) {}
  list() {
    return this.repo.list();
  }
  get(id: string) {
    return this.repo.findById(id);
  }
  async runAead(message: string) {
    const start = performance.now(),
      r = await this.aead.run(Buffer.from(message));
    return this.record(
      "aead",
      "AES-256-GCM",
      this.aead.id,
      start,
      [
        a("Key handle", r.keyHandle),
        a("IV", hex(r.iv), r.iv.length),
        a("Ciphertext", hex(r.ciphertext), r.ciphertext.length),
      ],
      [
        {
          label: "Plaintext recovered",
          passed: Buffer.from(r.decrypted).toString() === message,
        },
        { label: "Tampered ciphertext rejected", passed: r.tamperRejected },
      ],
    );
  }
  async runSignature(message: string) {
    const start = performance.now(),
      r = await this.signature.run(Buffer.from(message));
    return this.record(
      "signature",
      "ECDSA-P256-SHA256",
      this.signature.id,
      start,
      [
        a("Key handle", r.keyHandle),
        a("Public key", hex(r.publicKey), r.publicKey.length),
        a("Signature", hex(r.signature), r.signature.length),
      ],
      [
        { label: "Signature verified", passed: r.verified },
        { label: "Modified message rejected", passed: r.tamperRejected },
      ],
    );
  }
  async runKem() {
    const start = performance.now(),
      r = await this.kem.run();
    return this.record(
      "kem",
      "ML-KEM-768",
      this.kem.id,
      start,
      [
        a("Key handle", r.keyHandle),
        a("Public key", hex(r.publicKey), r.publicKey.length),
        a("Ciphertext", hex(r.ciphertext), r.ciphertext.length),
        a("Shared secret", "redacted", r.sharedSecretBytes),
      ],
      [
        { label: "Shared secrets match", passed: r.secretsMatch },
        {
          label: "Modified ciphertext yields different key material",
          passed: r.tamperedSecretsDiffer,
        },
      ],
    );
  }
  private record(
    type: ExperimentResult["type"],
    algorithm: string,
    provider: string,
    start: number,
    artifacts: PublicArtifact[],
    assertions: ExperimentResult["assertions"],
  ) {
    const result: ExperimentResult = {
      id: randomUUID(),
      type,
      algorithm,
      provider,
      status: assertions.every((x) => x.passed) ? "passed" : "failed",
      durationMs: Number((performance.now() - start).toFixed(3)),
      artifacts,
      assertions,
      createdAt: new Date().toISOString(),
    };
    this.repo.save(result);
    return result;
  }
}
function a(label: string, value: string, byteLength?: number): PublicArtifact {
  return { label, value, ...(byteLength === undefined ? {} : { byteLength }) };
}
