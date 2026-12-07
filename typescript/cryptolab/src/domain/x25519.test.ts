import { expect, it } from "vitest";
import { deriveX25519, runX25519Example } from "./x25519";

it("matches the RFC 7748 section 6.1 agreement vector", async () => {
  const bytes = (hex: string) => Uint8Array.from(Buffer.from(hex, "hex"));
  // PKCS#8 wraps Alice’s published scalar using the X25519 OID.
  const alice = await crypto.subtle.importKey(
    "pkcs8",
    bytes(
      "302e020100300506032b656e0422042077076d0a7318a57d3c16c17251b26645df4c2f87ebc0992ab177fba51db92c2a",
    ),
    "X25519",
    false,
    ["deriveBits"],
  );
  const bob = await crypto.subtle.importKey(
    "raw",
    bytes("de9edb7d7b7dc1b4d35b61c2ece435373f8343c85b78674dadfc7e146f882b4f"),
    "X25519",
    false,
    [],
  );
  expect(new Uint8Array(await deriveX25519(alice, bob))).toEqual(
    bytes("4a5d9d5ba4ce2de1728e3bf480350f25e07e21c947d19e3376f09b3c1e161742"),
  );
});

it("returns public keys and agreement results without exposing secret bytes", async () => {
  expect(await runX25519Example()).toEqual({
    alicePublicHex: expect.stringMatching(/^[a-f0-9]{64}$/),
    bobPublicHex: expect.stringMatching(/^[a-f0-9]{64}$/),
    sharedBytes: 32,
    sharedMatches: true,
    derivedMatches: true,
    freshMaterialDiffers: true,
  });
});
