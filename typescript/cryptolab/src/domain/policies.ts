export type PolicyId = "classical" | "hybrid" | "pqc";

export type CryptoPolicy = Readonly<{
  id: PolicyId;
  name: string;
  keyEstablishment: string;
  signature: string;
  status: string;
}>;

export const cryptoPolicies: readonly CryptoPolicy[] = [
  {
    id: "classical",
    name: "Classical",
    keyEstablishment: "X25519",
    signature: "ECDSA",
    status: "Stable",
  },
  {
    id: "hybrid",
    name: "Hybrid transition",
    keyEstablishment: "X25519 + ML-KEM-768",
    signature: "ECDSA",
    status: "Recommended",
  },
  {
    id: "pqc",
    name: "PQC experiment",
    keyEstablishment: "ML-KEM-768",
    signature: "ML-DSA-65",
    status: "Lab only",
  },
] as const;

export function compatibilityFor(
  policy: PolicyId,
  serviceIndex: number,
): "Compatible" | "Update required" {
  return policy === "pqc" && serviceIndex === 1
    ? "Update required"
    : "Compatible";
}
