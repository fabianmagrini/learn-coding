import {
  createCipheriv,
  createDecipheriv,
  generateKeyPairSync,
  randomBytes,
  sign,
  verify,
} from "node:crypto";
import type { AeadProvider, SignatureProvider } from "../domain.js";
import { KeyVault } from "../keyVault.js";
export class NodeCryptoProvider {
  readonly id = "node:crypto";
  constructor(private readonly vault: KeyVault) {}
  async runAead(message: Uint8Array) {
    const key = randomBytes(32),
      iv = randomBytes(12);
    const cipher = createCipheriv("aes-256-gcm", key, iv);
    const encrypted = Buffer.concat([cipher.update(message), cipher.final()]);
    const tag = cipher.getAuthTag();
    const ciphertext = Buffer.concat([encrypted, tag]);
    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]);
    let tamperRejected = false;
    try {
      const damaged = Buffer.from(encrypted);
      damaged[0] ^= 1;
      const check = createDecipheriv("aes-256-gcm", key, iv);
      check.setAuthTag(tag);
      check.update(damaged);
      check.final();
    } catch {
      tamperRejected = true;
    }
    return {
      keyHandle: this.vault.store(key),
      iv,
      ciphertext,
      decrypted,
      tamperRejected,
    };
  }
  async runSignature(message: Uint8Array) {
    const { privateKey, publicKey } = generateKeyPairSync("ec", {
      namedCurve: "prime256v1",
    });
    const signature = sign("sha256", message, privateKey);
    const verified = verify("sha256", message, publicKey, signature);
    const changed = Buffer.concat([message, Buffer.from("!")]);
    const tamperRejected = !verify("sha256", changed, publicKey, signature);
    const exported = publicKey.export({ type: "spki", format: "der" });
    return {
      keyHandle: this.vault.store(privateKey),
      publicKey: exported,
      signature,
      verified,
      tamperRejected,
    };
  }
}
export class NodeAeadProvider implements AeadProvider {
  readonly id = "node:crypto";
  constructor(private readonly p: NodeCryptoProvider) {}
  run(m: Uint8Array) {
    return this.p.runAead(m);
  }
}
export class NodeSignatureProvider implements SignatureProvider {
  readonly id = "node:crypto";
  constructor(private readonly p: NodeCryptoProvider) {}
  run(m: Uint8Array) {
    return this.p.runSignature(m);
  }
}
