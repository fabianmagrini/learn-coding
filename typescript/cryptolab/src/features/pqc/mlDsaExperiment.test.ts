import { expect, it } from "vitest";
import { ml_dsa44, ml_dsa65, ml_dsa87 } from "@noble/post-quantum/ml-dsa.js";
import { createHash } from "node:crypto";
import { runMlDsa } from "./mlDsaExperiment";

it("matches the public key from NIST ACVP-Server v1.1.0.38 ML-DSA-87 keyGen tcId 51", () => {
  const seed = Uint8Array.from(
    Buffer.from(
      "5AC4D695186486C11D21F0300DBDA6F38B8D1FA07A254549B64422D44B1AAC42",
      "hex",
    ),
  );
  const { publicKey, secretKey } = ml_dsa87.keygen(seed);
  secretKey.fill(0);
  expect(createHash("sha256").update(publicKey).digest("hex")).toBe(
    "f3181985231f1541993e4a5e676636e76ca97a2d551bff73d832e9ed80217b31",
  );
});

it("runs ML-DSA-87 and returns public lengths and verification outcomes", async () => {
  expect(await runMlDsa("87")).toEqual({
    publicKeyBytes: 2592,
    signatureBytes: 4627,
    verified: true,
    editedRejected: true,
  });
});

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
  expect(await runMlDsa("44")).toEqual({
    publicKeyBytes: 1312,
    signatureBytes: 2420,
    verified: true,
    editedRejected: true,
  });
});

it("matches the public key from NIST ACVP-Server v1.1.0.38 ML-DSA-65 keyGen tcId 26", () => {
  const seed = Uint8Array.from(
    Buffer.from(
      "8AB6448BF58F897D528A8DE9F8E59329AC929A9CDE7EDF3E27E01BC9EF128A67",
      "hex",
    ),
  );
  const { publicKey, secretKey } = ml_dsa65.keygen(seed);
  secretKey.fill(0);
  expect(createHash("sha256").update(publicKey).digest("hex")).toBe(
    "b0cc1d6464e1528a478108d4be94be4aca4c7ae69d9595b1e6b752713442022a",
  );
});

it("runs ML-DSA-65 and returns only lengths and verification outcomes", async () => {
  expect(await runMlDsa("65")).toEqual({
    publicKeyBytes: 1952,
    signatureBytes: 3309,
    verified: true,
    editedRejected: true,
  });
});
