import { toHex } from "./encoding";

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export type AesGcmResult = Readonly<{
  ciphertextHex: string;
  decryptedText: string;
  ivHex: string;
}>;

/** Performs a complete authenticated-encryption round trip using a fresh key and IV. */
export async function aesGcmRoundTrip(message: string): Promise<AesGcmResult> {
  const key = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoder.encode(message),
  );
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    ciphertext,
  );
  return {
    ciphertextHex: toHex(new Uint8Array(ciphertext)),
    decryptedText: decoder.decode(plaintext),
    ivHex: toHex(iv),
  };
}

export type SignatureResult = Readonly<{
  signatureHex: string;
  verified: boolean;
  tamperedMessageRejected: boolean;
}>;

/** Compare authenticated decryption with independently modified synthetic inputs. */
export async function runAesGcmExample() {
  const subtle = crypto.subtle;
  const key = await subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const additionalData = encoder.encode("demo/v1");
  const params = { name: "AES-GCM", iv, additionalData, tagLength: 128 };
  const message = "Synthetic message";
  const sealed = new Uint8Array(
    await subtle.encrypt(params, key, encoder.encode(message)),
  );
  const opened = await subtle.decrypt(params, key, sealed);
  async function rejected(
    data: Uint8Array<ArrayBuffer>,
    aad: Uint8Array<ArrayBuffer>,
  ) {
    try {
      await subtle.decrypt({ ...params, additionalData: aad }, key, data);
      return false;
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== "OperationError")
        throw error;
      return true;
    }
  }
  const alteredCiphertext = sealed.slice();
  alteredCiphertext[0] ^= 1;
  const alteredTag = sealed.slice();
  alteredTag[alteredTag.length - 1] ^= 1;
  const [ciphertextRejected, tagRejected, aadRejected] = await Promise.all([
    rejected(alteredCiphertext, additionalData),
    rejected(alteredTag, additionalData),
    rejected(sealed, encoder.encode("demo/v2")),
  ]);
  return {
    nonce: toHex(iv),
    ciphertext: toHex(sealed.slice(0, -16)),
    tag: toHex(sealed.slice(-16)),
    aad: decoder.decode(additionalData),
    restored: decoder.decode(opened) === message,
    ciphertextRejected,
    tagRejected,
    aadRejected,
  };
}

/** Signs with ephemeral P-256 keys, verifies the message, then proves a modified message fails. */
export async function ecdsaSignAndVerify(
  message: string,
): Promise<SignatureResult> {
  const keys = await crypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign", "verify"],
  );
  const algorithm = { name: "ECDSA", hash: "SHA-256" } as const;
  const signature = await crypto.subtle.sign(
    algorithm,
    keys.privateKey,
    encoder.encode(message),
  );
  const verified = await crypto.subtle.verify(
    algorithm,
    keys.publicKey,
    signature,
    encoder.encode(message),
  );
  const tamperedMessageRejected = !(await crypto.subtle.verify(
    algorithm,
    keys.publicKey,
    signature,
    encoder.encode(`${message}!`),
  ));
  return {
    signatureHex: toHex(new Uint8Array(signature)),
    verified,
    tamperedMessageRejected,
  };
}
