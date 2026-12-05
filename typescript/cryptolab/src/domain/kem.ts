export const ML_KEM_768_STEP_COUNT = 4;

export type KemStep = Readonly<{
  title: string;
  description: string;
  packetLabel: string;
}>;

export const mlKem768Steps: readonly KemStep[] = [
  {
    title: "Alice generates an ML-KEM key pair",
    description:
      "The public key can travel freely. The private key remains an opaque handle.",
    packetLabel: "Public key",
  },
  {
    title: "Bob encapsulates a shared secret",
    description:
      "Bob uses Alice’s public key to produce a ciphertext and a 32-byte secret.",
    packetLabel: "Ciphertext",
  },
  {
    title: "Ciphertext crosses the channel",
    description:
      "An observer sees the 1,088-byte ciphertext, but cannot derive the secret.",
    packetLabel: "In transit",
  },
  {
    title: "Alice decapsulates the ciphertext",
    description: "Alice derives the same shared secret using her private key.",
    packetLabel: "Secret match ✓",
  },
] as const;

export function advanceKemStep(current: number): number {
  return Math.min(ML_KEM_768_STEP_COUNT, Math.max(0, current + 1));
}

export function getKemStep(step: number): KemStep | undefined {
  return step > 0 && step <= ML_KEM_768_STEP_COUNT
    ? mlKem768Steps[step - 1]
    : undefined;
}
