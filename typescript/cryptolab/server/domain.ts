export type ExperimentType = "aead" | "signature" | "kem";
export type PublicArtifact = Readonly<{
  label: string;
  value: string;
  byteLength?: number;
}>;
export type ExperimentAssertion = Readonly<{ label: string; passed: boolean }>;
export type ExperimentResult = Readonly<{
  id: string;
  type: ExperimentType;
  algorithm: string;
  provider: string;
  status: "passed" | "failed";
  durationMs: number;
  artifacts: readonly PublicArtifact[];
  assertions: readonly ExperimentAssertion[];
  createdAt: string;
}>;
export interface AeadProvider {
  readonly id: string;
  run(message: Uint8Array): Promise<{
    keyHandle: string;
    iv: Uint8Array;
    ciphertext: Uint8Array;
    decrypted: Uint8Array;
    tamperRejected: boolean;
  }>;
}
export interface SignatureProvider {
  readonly id: string;
  run(message: Uint8Array): Promise<{
    keyHandle: string;
    publicKey: Uint8Array;
    signature: Uint8Array;
    verified: boolean;
    tamperRejected: boolean;
  }>;
}
export interface KemProvider {
  readonly id: string;
  run(): Promise<{
    keyHandle: string;
    publicKey: Uint8Array;
    ciphertext: Uint8Array;
    sharedSecretBytes: number;
    secretsMatch: boolean;
    tamperedSecretsDiffer: boolean;
  }>;
}
export interface ExperimentRepository {
  save(result: ExperimentResult): void;
  findById(id: string): ExperimentResult | undefined;
  list(limit?: number): ExperimentResult[];
}
