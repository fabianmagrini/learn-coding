import { mlKemParameters } from "./kemParameters";
import { signatureArtifactSizes } from "./pqcArtifactSizes";

export function compareArtifactWorkloads(
  exchanges: number,
  signaturesPerExchange: number,
) {
  const [kem512, kem768, kem1024] = mlKemParameters;
  const [dsa44, dsa65, dsa87, slh] = signatureArtifactSizes;
  const profiles = [
    [kem512, dsa44],
    [kem768, dsa65],
    [kem1024, dsa87],
    [kem768, slh],
  ] as const;
  return profiles.map(([kem, signer]) => {
    const { name: kemName, encapsulationKey, ciphertext } = kem;
    const { name: signerName, publicKey, signature } = signer;
    const keys = exchanges * (encapsulationKey + publicKey);
    const ciphertexts = exchanges * ciphertext;
    const signatures = exchanges * signaturesPerExchange * signature;
    return {
      kemName,
      signerName,
      keys,
      ciphertexts,
      signatures,
      total: keys + ciphertexts + signatures,
    };
  });
}
