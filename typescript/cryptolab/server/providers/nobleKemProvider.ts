import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import { equalBytes } from "@noble/post-quantum/utils.js";
import type { KemProvider } from "../domain.js";
import { KeyVault } from "../keyVault.js";
export class NobleMlKemProvider implements KemProvider {
  readonly id = "@noble/post-quantum";
  constructor(private readonly vault: KeyVault) {}
  async run() {
    const { publicKey, secretKey } = ml_kem768.keygen();
    const { cipherText, sharedSecret } = ml_kem768.encapsulate(publicKey);
    const recovered = ml_kem768.decapsulate(cipherText, secretKey);
    const tamperedCiphertext = cipherText.slice();
    tamperedCiphertext[0] ^= 1;
    const tamperedSecret = ml_kem768.decapsulate(tamperedCiphertext, secretKey);
    return {
      keyHandle: this.vault.store(secretKey),
      publicKey,
      ciphertext: cipherText,
      sharedSecretBytes: sharedSecret.length,
      secretsMatch: equalBytes(sharedSecret, recovered),
      tamperedSecretsDiffer: !equalBytes(sharedSecret, tamperedSecret),
    };
  }
}
