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
