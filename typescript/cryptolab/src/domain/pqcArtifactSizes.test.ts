import { expect, it } from "vitest";
import { mlKemParameters } from "./kemParameters";
import { artifactBudget, signatureArtifactSizes } from "./pqcArtifactSizes";

it("counts the selected public artifacts and only excludes a verification key already held by the peer", () => {
  const kem = mlKemParameters[1];
  const signer = signatureArtifactSizes[1];
  expect(artifactBudget(kem, signer, true)).toEqual({
    establishment: 2272,
    authentication: 5261,
    total: 7533,
  });
  expect(artifactBudget(kem, signer, false)).toEqual({
    establishment: 2272,
    authentication: 3309,
    total: 5581,
  });
  expect(artifactBudget(kem, signatureArtifactSizes[3], true).total).toBe(
    19392,
  );
});
