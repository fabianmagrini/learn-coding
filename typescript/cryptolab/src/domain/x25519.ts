import { toHex } from "./encoding";
import { deriveHkdf } from "./hkdf";

export function deriveX25519(privateKey: CryptoKey, publicKey: CryptoKey) {
  return crypto.subtle.deriveBits(
    { name: "X25519", public: publicKey },
    privateKey,
    256,
  );
}

/** Run a local, unauthenticated exchange between two synthetic participants. */
export async function runX25519Example() {
  const generate = () =>
    crypto.subtle.generateKey("X25519", false, ["deriveBits"]);
  const [alice, bob, nextAlice] = await Promise.all([
    generate(),
    generate(),
    generate(),
  ]);
  const [alicePublic, bobPublic, aliceMaterial, bobMaterial, nextMaterial] =
    await Promise.all([
      crypto.subtle.exportKey("raw", alice.publicKey),
      crypto.subtle.exportKey("raw", bob.publicKey),
      deriveX25519(alice.privateKey, bob.publicKey),
      deriveX25519(bob.privateKey, alice.publicKey),
      deriveX25519(nextAlice.privateKey, bob.publicKey),
    ]);
  const encoder = new TextEncoder();
  const info = encoder.encode(
    `cryptolab/x25519/demo/v1:${toHex(new Uint8Array(alicePublic))}:${toHex(new Uint8Array(bobPublic))}`,
  );
  const [aliceKey, bobKey] = await Promise.all(
    [aliceMaterial, bobMaterial].map((material) =>
      deriveHkdf(new Uint8Array(material), new Uint8Array(), info, 256),
    ),
  );
  const matches = (left: ArrayBuffer, right: ArrayBuffer) => {
    const rightBytes = new Uint8Array(right);
    return new Uint8Array(left).every(
      (value, index) => value === rightBytes[index],
    );
  };
  return {
    alicePublicHex: toHex(new Uint8Array(alicePublic)),
    bobPublicHex: toHex(new Uint8Array(bobPublic)),
    sharedBytes: aliceMaterial.byteLength,
    sharedMatches: matches(aliceMaterial, bobMaterial),
    derivedMatches: matches(aliceKey, bobKey),
    freshMaterialDiffers: !matches(aliceMaterial, nextMaterial),
  };
}
