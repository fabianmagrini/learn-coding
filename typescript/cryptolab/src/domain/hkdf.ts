import { toHex } from "./encoding";

/** Derive bytes with platform HKDF. Callers keep derived material out of lesson evidence. */
export async function deriveHkdf(
  input: Uint8Array<ArrayBuffer>,
  salt: Uint8Array<ArrayBuffer>,
  info: Uint8Array<ArrayBuffer>,
  outputBits: number,
) {
  const subtle = crypto.subtle;
  const key = await subtle.importKey("raw", input, "HKDF", false, [
    "deriveBits",
  ]);
  return subtle.deriveBits(
    { name: "HKDF", hash: "SHA-256", salt, info },
    key,
    outputBits,
  );
}

export async function compareHkdfContexts() {
  const encoder = new TextEncoder();
  const input = new Uint8Array(22).fill(0x0b);
  const derive = async (salt: string, info: string) =>
    toHex(
      new Uint8Array(
        await deriveHkdf(
          input,
          encoder.encode(salt),
          encoder.encode(info),
          256,
        ),
      ),
    );
  const [original, repeat, differentSalt, differentInfo] = await Promise.all([
    derive("demo-salt-a", "demo/encryption/v1"),
    derive("demo-salt-a", "demo/encryption/v1"),
    derive("demo-salt-b", "demo/encryption/v1"),
    derive("demo-salt-a", "demo/authentication/v1"),
  ]);
  return {
    repeatMatches: original === repeat,
    saltChangesOutput: original !== differentSalt,
    infoChangesOutput: original !== differentInfo,
  };
}
