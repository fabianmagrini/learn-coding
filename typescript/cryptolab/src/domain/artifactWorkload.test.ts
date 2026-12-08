import { expect, it } from "vitest";
import { compareArtifactWorkloads } from "./artifactWorkload";

it("scales only the signature contribution with additional signatures per exchange", () => {
  expect(compareArtifactWorkloads(1, 1)[1]).toMatchObject({
    keys: 3136,
    ciphertexts: 1088,
    signatures: 3309,
    total: 7533,
  });
  expect(compareArtifactWorkloads(10, 2)[1]).toMatchObject({
    keys: 31360,
    ciphertexts: 10880,
    signatures: 66180,
    total: 108420,
  });
});
