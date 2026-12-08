/** FIPS 204 Table 2 and FIPS 205 Table 2. */
export const signatureArtifactSizes = [
  { name: "ML-DSA-44", publicKey: 1312, signature: 2420 },
  { name: "ML-DSA-65", publicKey: 1952, signature: 3309 },
  { name: "ML-DSA-87", publicKey: 2592, signature: 4627 },
  { name: "SLH-DSA-SHA2-128f", publicKey: 32, signature: 17088 },
] as const;

export function artifactBudget(
  kem: { encapsulationKey: number; ciphertext: number },
  signer: { publicKey: number; signature: number },
  sendVerificationKey: boolean,
) {
  const establishment = kem.encapsulationKey + kem.ciphertext;
  const authentication =
    signer.signature + (sendVerificationKey ? signer.publicKey : 0);
  return {
    establishment,
    authentication,
    total: establishment + authentication,
  };
}
