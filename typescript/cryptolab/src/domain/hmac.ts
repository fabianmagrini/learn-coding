import { toHex } from "./encoding";

/** Runs RFC 4231 test case 1 and two verification controls with public fixtures. */
export async function runHmacExample() {
  const subtle = crypto.subtle;
  const encoder = new TextEncoder();
  const importKey = (byte: number) =>
    subtle.importKey(
      "raw",
      new Uint8Array(20).fill(byte),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign", "verify"],
    );
  const [key, otherKey] = await Promise.all([importKey(0x0b), importKey(0x0c)]);
  const message = encoder.encode("Hi There");
  const tag = await subtle.sign("HMAC", key, message);
  const [original, edited, wrongKey] = await Promise.all([
    subtle.verify("HMAC", key, tag, message),
    subtle.verify("HMAC", key, tag, encoder.encode("Hi there")),
    subtle.verify("HMAC", otherKey, tag, message),
  ]);
  return { tag: toHex(new Uint8Array(tag)), original, edited, wrongKey };
}
