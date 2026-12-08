import { execFileSync } from "node:child_process";
import { timingSafeEqual } from "node:crypto";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";

const openssl = (args, input) =>
  execFileSync("openssl", args, {
    input,
    stdio: ["pipe", "pipe", "pipe"],
    timeout: 10000,
  });

function run() {
  // RFC 9935's ML-KEM-768 SPKI has an absent parameters field and a
  // byte-aligned BIT STRING of exactly 1184 bytes.
  const spkiPrefix = Buffer.from(
    "308204b2300b0609608648016503040402038204a100",
    "hex",
  );
  const version = openssl(["version"]).toString().trim();
  const scratch = mkdtempSync(join(tmpdir(), "cryptolab-interop-"));
  let privateKey;
  let expected;
  let recovered;
  try {
    privateKey = openssl(["genpkey", "-algorithm", "ML-KEM-768"]);
    const encodedKey = openssl(
      ["pkey", "-pubout", "-outform", "DER"],
      privateKey,
    );
    const publicKey = encodedKey.subarray(spkiPrefix.length);
    if (
      !encodedKey.subarray(0, spkiPrefix.length).equals(spkiPrefix) ||
      publicKey.length !== 1184
    ) {
      throw new Error("Unexpected ML-KEM-768 SubjectPublicKeyInfo encoding");
    }
    const { cipherText, sharedSecret } = ml_kem768.encapsulate(publicKey);
    expected = sharedSecret;
    const ciphertextPath = join(scratch, "public-ciphertext.bin");
    writeFileSync(ciphertextPath, cipherText);
    recovered = openssl(
      ["pkeyutl", "-decap", "-inkey", "/dev/stdin", "-in", ciphertextPath],
      privateKey,
    );
    if (
      cipherText.length !== 1088 ||
      expected.length !== 32 ||
      recovered.length !== expected.length ||
      !timingSafeEqual(expected, recovered)
    ) {
      throw new Error("ML-KEM-768 output lengths or shared material differed");
    }
    process.stdout.write(
      JSON.stringify(
        {
          algorithm: "ML-KEM-768",
          encapsulator: "@noble/post-quantum",
          decapsulator: version,
          publicKeyBytes: publicKey.length,
          ciphertextBytes: cipherText.length,
          sharedSecretBytes: expected.length,
          sharedMaterialMatches: true,
        },
        null,
        2,
      ) + "\n",
    );
  } finally {
    privateKey?.fill(0);
    expected?.fill(0);
    recovered?.fill(0);
    rmSync(scratch, { recursive: true, force: true });
  }
}

try {
  run();
} catch (error) {
  // Child process errors can retain raw stdout from the provider.
  const detail =
    error instanceof Error && !("stdout" in error)
      ? error.message
      : "An OpenSSL operation failed. Check that OpenSSL 3.5 or newer is on PATH.";
  process.stderr.write(`Interoperability check failed. ${detail}\n`);
  process.exitCode = 1;
}
