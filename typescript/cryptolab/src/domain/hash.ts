import { toHex } from "./encoding";

export interface DigestProvider {
  digest(algorithm: string, data: BufferSource): Promise<ArrayBuffer>;
}

/**
 * Hashes user-provided text through an injected Web Crypto-compatible provider.
 * Injection keeps the domain operation deterministic and independently testable.
 */
export async function sha256Text(
  message: string,
  provider: DigestProvider = crypto.subtle,
): Promise<string> {
  const encoded = new TextEncoder().encode(message);
  const digest = await provider.digest("SHA-256", encoded);
  return toHex(new Uint8Array(digest));
}
