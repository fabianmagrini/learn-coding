import { describe, expect, it, vi } from "vitest";
// @vitest-environment node

import {
  aesGcmRoundTrip,
  ecdsaSignAndVerify,
  runAesGcmExample,
} from "./classicalCrypto";

describe("classical Web Crypto experiments", () => {
  it("authenticates the original and rejects independently changed ciphertext, tag, and AAD", async () => {
    expect(await runAesGcmExample()).toEqual({
      nonce: expect.stringMatching(/^[a-f0-9]{24}$/),
      ciphertext: expect.stringMatching(/^[a-f0-9]{34}$/),
      tag: expect.stringMatching(/^[a-f0-9]{32}$/),
      aad: "demo/v1",
      restored: true,
      ciphertextRejected: true,
      tagRejected: true,
      aadRejected: true,
    });
  });

  it("reports unexpectedly accepted modifications", async () => {
    const decrypt = vi
      .spyOn(crypto.subtle, "decrypt")
      .mockResolvedValue(new ArrayBuffer(0));
    try {
      expect(await runAesGcmExample()).toMatchObject({
        restored: false,
        ciphertextRejected: false,
        tagRejected: false,
        aadRejected: false,
      });
    } finally {
      decrypt.mockRestore();
    }
  });

  it.each([
    new Error("provider unavailable"),
    new DOMException("key mismatch", "InvalidAccessError"),
  ])(
    "propagates unexpected provider failures during tamper checks",
    async (failure) => {
      const decrypt = vi
        .spyOn(crypto.subtle, "decrypt")
        .mockResolvedValueOnce(new ArrayBuffer(0))
        .mockRejectedValue(failure);
      try {
        await expect(runAesGcmExample()).rejects.toBe(failure);
      } finally {
        decrypt.mockRestore();
      }
    },
  );
  it("encrypts and decrypts with AES-256-GCM", async () => {
    const result = await aesGcmRoundTrip("classified message");
    expect(result.decryptedText).toBe("classified message");
    expect(result.ivHex).toHaveLength(24);
    expect(result.ciphertextHex.length).toBeGreaterThan(
      "classified message".length * 2,
    );
  });

  it("verifies an ECDSA signature and rejects a modified message", async () => {
    const result = await ecdsaSignAndVerify("approve payment");
    expect(result.verified).toBe(true);
    expect(result.tamperedMessageRejected).toBe(true);
    expect(result.signatureHex).toHaveLength(128);
  });
});
