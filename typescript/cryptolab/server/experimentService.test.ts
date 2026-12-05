// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import type {
  AeadProvider,
  ExperimentRepository,
  ExperimentResult,
  KemProvider,
  SignatureProvider,
} from "./domain";
import { ExperimentService } from "./experimentService";

describe("ExperimentService", () => {
  it("persists a failed result when provider assertions do not hold", async () => {
    const saved: ExperimentResult[] = [];
    const repository: ExperimentRepository = {
      save: (result) => saved.push(result),
      findById: vi.fn(),
      list: vi.fn(() => []),
    };
    const failingAead: AeadProvider = {
      id: "deliberately-failing-test-provider",
      run: vi.fn(async () => ({
        keyHandle: "key_test",
        iv: new Uint8Array(12),
        ciphertext: new Uint8Array(16),
        decrypted: new TextEncoder().encode("wrong plaintext"),
        tamperRejected: false,
      })),
    };

    const service = new ExperimentService(
      repository,
      failingAead,
      {} as SignatureProvider,
      {} as KemProvider,
    );

    const result = await service.runAead("expected plaintext");

    expect(result.status).toBe("failed");
    expect(result.assertions).toEqual([
      { label: "Plaintext recovered", passed: false },
      { label: "Tampered ciphertext rejected", passed: false },
    ]);
    expect(saved).toEqual([result]);
  });
});
