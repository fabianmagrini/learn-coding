// @vitest-environment node
import { describe, expect, it } from "vitest";
import { KeyVault } from "../keyVault";
import { NobleMlKemProvider } from "./nobleKemProvider";
import { NodeCryptoProvider } from "./nodeProvider";
describe("cryptographic provider contracts", () => {
  it("authenticates AES-GCM and rejects tampering", async () => {
    const vault = new KeyVault(),
      provider = new NodeCryptoProvider(vault);
    const r = await provider.runAead(Buffer.from("hello"));
    expect(Buffer.from(r.decrypted).toString()).toBe("hello");
    expect(r.tamperRejected).toBe(true);
    expect(vault.resolve(r.keyHandle)).toBeDefined();
  });
  it("verifies ECDSA and rejects a modified message", async () => {
    const r = await new NodeCryptoProvider(new KeyVault()).runSignature(
      Buffer.from("approve"),
    );
    expect(r.verified).toBe(true);
    expect(r.tamperRejected).toBe(true);
  });
  it("establishes matching ML-KEM-768 secrets without returning the secret", async () => {
    const r = await new NobleMlKemProvider(new KeyVault()).run();
    expect(r.secretsMatch).toBe(true);
    expect(r.sharedSecretBytes).toBe(32);
    expect(r.publicKey).toHaveLength(1184);
    expect(r.ciphertext).toHaveLength(1088);
    expect(r.tamperedSecretsDiffer).toBe(true);
    expect(r).not.toHaveProperty("sharedSecret");
  });
});
