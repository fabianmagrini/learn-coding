export type MlDsaParameter = "44" | "65" | "87";

export async function runMlDsa(parameter: MlDsaParameter) {
  const providers = await import("@noble/post-quantum/ml-dsa.js");
  const provider = providers[`ml_dsa${parameter}`];
  const { publicKey, secretKey } = provider.keygen();
  const encoder = new TextEncoder();
  const message = encoder.encode("Approve sample request");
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
