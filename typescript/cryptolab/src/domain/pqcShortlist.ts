import { mlKemParameters } from "./kemParameters";
import { signatureArtifactSizes } from "./pqcArtifactSizes";
import { eligiblePqcSets, type PqcPurpose } from "./pqcCategories";

export function shortlistPqc(
  purpose: PqcPurpose,
  minimumCategory: number,
  budget: number,
) {
  const eligible = eligiblePqcSets(purpose, minimumCategory);
  const artifacts =
    purpose === "key establishment"
      ? mlKemParameters.map(({ name, encapsulationKey, ciphertext }) => ({
          name,
          bytes: encapsulationKey + ciphertext,
        }))
      : signatureArtifactSizes.map(({ name, publicKey, signature }) => ({
          name,
          bytes: publicKey + signature,
        }));

  return artifacts
    .filter(
      ({ name, bytes }) =>
        bytes <= budget &&
        eligible.some(
          (set) =>
            set.name === name ||
            (name === "SLH-DSA-SHA2-128f" &&
              set.name === "SLH-DSA 128 variants"),
        ),
    )
    .map(({ name, bytes }) => ({ name, bytes }));
}
