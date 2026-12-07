export async function runMlDsa44() {
  const { ml_dsa44 } = await import("@noble/post-quantum/ml-dsa.js");
  const { publicKey, secretKey } = ml_dsa44.keygen();
  const encoder = new TextEncoder();
  const message = encoder.encode("Approve sample request");
  try {
    const signature = ml_dsa44.sign(message, secretKey);
    return {
      publicKeyBytes: publicKey.byteLength,
      signatureBytes: signature.byteLength,
      verified: ml_dsa44.verify(signature, message, publicKey),
      editedRejected: !ml_dsa44.verify(
        signature,
        encoder.encode("Approve sample request!"),
        publicKey,
      ),
    };
  } finally {
    secretKey.fill(0);
  }
}
