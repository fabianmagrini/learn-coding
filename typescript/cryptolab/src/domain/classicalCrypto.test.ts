import { describe, expect, it } from "vitest";
import { aesGcmRoundTrip, ecdsaSignAndVerify } from "./classicalCrypto";

describe("classical Web Crypto experiments", () => {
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
