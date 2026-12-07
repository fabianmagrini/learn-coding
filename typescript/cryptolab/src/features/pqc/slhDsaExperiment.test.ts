import { expect, it } from "vitest";
import { slh_dsa_sha2_128f } from "@noble/post-quantum/slh-dsa.js";
import { runSlhDsa } from "./slhDsaExperiment";

it("matches NIST ACVP-Server v1.1.0.38 SLH-DSA-SHA2-128f keyGen tcId 21", () => {
  const seed = Uint8Array.from(
    Buffer.from(
      "AED6F6F5C5408BBFFA1136BC9049A701" +
        "4D4CE0711E176A0C8A023508A692C207" +
        "74D98D5000AF53B98F36389A1292BED3",
      "hex",
    ),
  );
  const { publicKey, secretKey } = slh_dsa_sha2_128f.keygen(seed);
  secretKey.fill(0);
  expect(Buffer.from(publicKey).toString("hex")).toBe(
    "74d98d5000af53b98f36389a1292bed3f4a650c56c426fcfdb88e3355459440c",
  );
});

it("returns public lengths and rejects edited bytes", async () => {
  expect(await runSlhDsa()).toEqual({
    publicKeyBytes: 32,
    signatureBytes: 17088,
    verified: true,
    editedRejected: true,
  });
});
