const encoder = new TextEncoder();

/** Compare two RSA schemes using independent, non-extractable private keys. */
export async function runRsaExample() {
  const subtle = crypto.subtle;
  const modulusLength = 2048;
  const params = {
    modulusLength,
    publicExponent: new Uint8Array([1, 0, 1]),
    hash: "SHA-256",
  };
  const [encryption, signing] = await Promise.all([
    subtle.generateKey({ ...params, name: "RSA-OAEP" }, false, [
      "encrypt",
      "decrypt",
    ]),
    subtle.generateKey({ ...params, name: "RSA-PSS" }, false, [
      "sign",
      "verify",
    ]),
  ]);
  const message = encoder.encode("Synthetic RSA sample");
  const pss = { name: "RSA-PSS", saltLength: 32 };
  const [ciphertext, signature] = await Promise.all([
    subtle.encrypt("RSA-OAEP", encryption.publicKey, message),
    subtle.sign(pss, signing.privateKey, message),
  ]);
  const [opened, verified, editedVerified] = await Promise.all([
    subtle.decrypt("RSA-OAEP", encryption.privateKey, ciphertext),
    subtle.verify(pss, signing.publicKey, signature, message),
    subtle.verify(
      pss,
      signing.publicKey,
      signature,
      encoder.encode("Synthetic RSA sample!"),
    ),
  ]);
  return {
    modulusLength,
    ciphertextBytes: ciphertext.byteLength,
    signatureBytes: signature.byteLength,
    recovered: new TextDecoder().decode(opened) === "Synthetic RSA sample",
    verified,
    editedRejected: !editedVerified,
  };
}
