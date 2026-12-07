import { mlKemParameters } from "./kemParameters";

export const categoryBenchmarks = [
  { category: 1, benchmark: "AES-128 key search" },
  { category: 2, benchmark: "Collision search on a 256-bit hash" },
  { category: 3, benchmark: "AES-192 key search" },
  { category: 4, benchmark: "Collision search on a 384-bit hash" },
  { category: 5, benchmark: "AES-256 key search" },
] as const;

export type PqcPurpose = "key establishment" | "signatures";

const sets = [
  ...mlKemParameters.map(({ name, category }) => ({
    name,
    category,
    purpose: "key establishment" as const,
  })),
  { name: "ML-DSA-44", category: 2, purpose: "signatures" },
  { name: "ML-DSA-65", category: 3, purpose: "signatures" },
  { name: "ML-DSA-87", category: 5, purpose: "signatures" },
  { name: "SLH-DSA 128 variants", category: 1, purpose: "signatures" },
  { name: "SLH-DSA 192 variants", category: 3, purpose: "signatures" },
  { name: "SLH-DSA 256 variants", category: 5, purpose: "signatures" },
] as const;

export function eligiblePqcSets(purpose: PqcPurpose, minimumCategory: number) {
  return sets.filter(
    (set) => set.purpose === purpose && set.category >= minimumCategory,
  );
}
