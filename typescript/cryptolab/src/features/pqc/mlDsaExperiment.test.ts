import { expect, it } from "vitest";
import { ml_dsa44 } from "@noble/post-quantum/ml-dsa.js";
import { createHash } from "node:crypto";
import { runMlDsa44 } from "./mlDsaExperiment";

it("matches the public key from NIST ACVP-Server v1.1.0.38 ML-DSA-44 keyGen tcId 1", () => {
  const seed = Uint8Array.from(
    Buffer.from(
      "4BE7A01A99A5E5BCFE3C06785D8E4EC664082227D86704E9E44862623A05C8B3",
      "hex",
    ),
  );
  const { publicKey, secretKey } = ml_dsa44.keygen(seed);
  secretKey.fill(0);
  expect(createHash("sha256").update(publicKey).digest("hex")).toBe(
    "a140495fe1cbeb25d30ecf194ee2823dde1b76bbcbdea8cac50c6365f6803060",
  );
});

it("returns public lengths and verifies the original message only", async () => {
  expect(await runMlDsa44()).toEqual({
    publicKeyBytes: 1312,
    signatureBytes: 2420,
    verified: true,
    editedRejected: true,
  });
});
