import { expect, it } from "vitest";
import { runRsaExample } from "./rsa";

it("measures 2048-bit RSA scheme outputs and rejects an edited signed message", async () => {
  expect(await runRsaExample()).toEqual({
    modulusLength: 2048,
    ciphertextBytes: 256,
    signatureBytes: 256,
    recovered: true,
    verified: true,
    editedRejected: true,
  });
});
