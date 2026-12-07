import { toHex } from "./encoding";
import { deriveHkdf } from "./hkdf";

/** Illustrative fixed-length composition over public fixtures. */
export async function compareHybridInputs() {
  const mlKem = new Uint8Array(32).fill(1);
  const x25519 = new Uint8Array(32).fill(2);
  const changed = new Uint8Array(32).fill(3);
  const context = new TextEncoder().encode("cryptolab/hybrid-combiner/demo/v1");
  const derive = async (first: Uint8Array, second: Uint8Array) => {
    const input = new Uint8Array(64);
    input.set(first, 0);
    input.set(second, 32);
    return toHex(
      new Uint8Array(await deriveHkdf(input, new Uint8Array(), context, 256)),
    );
  };
  const [baseline, repeat, changedMlKem, changedX25519, swapped] =
    await Promise.all([
      derive(mlKem, x25519),
      derive(mlKem, x25519),
      derive(changed, x25519),
      derive(mlKem, changed),
      derive(x25519, mlKem),
    ]);
  return {
    repeatMatches: baseline === repeat,
    mlKemChangesOutput: baseline !== changedMlKem,
    x25519ChangesOutput: baseline !== changedX25519,
    orderChangesOutput: baseline !== swapped,
  };
}
