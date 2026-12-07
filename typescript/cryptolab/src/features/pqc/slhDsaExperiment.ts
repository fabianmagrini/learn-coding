export async function runSlhDsa() {
  const { slh_dsa_sha2_128f: provider } =
    await import("@noble/post-quantum/slh-dsa.js");
  const encoder = new TextEncoder();
  const message = encoder.encode("Approve sample request");
  const { secretKey, publicKey } = provider.keygen();
  try {
    const signature = provider.sign(message, secretKey);
    return {
      publicKeyBytes: publicKey.byteLength,
      signatureBytes: signature.byteLength,
      verified: provider.verify(signature, message, publicKey),
      editedRejected: !provider.verify(
        signature,
        encoder.encode("Approve sample request!"),
        publicKey,
      ),
    };
  } finally {
    secretKey.fill(0);
  }
}
