import { filterLearningEntries } from "./learningSearch";

type Entry = {
  name: string;
  lessonId: string;
  family: "Classical" | "Post-quantum";
  purpose: string;
  href: string;
};

const catalogue: readonly Entry[] = [
  {
    name: "SHA-256",
    lessonId: "sha-256",
    family: "Classical",
    purpose: "Hashing and message digests",
    href: "/labs/classical#sha-256-lesson",
  },
  {
    name: "HMAC-SHA-256",
    lessonId: "hmac-sha-256",
    family: "Classical",
    purpose: "Message authentication with a shared key",
    href: "/labs/classical#hmac-lesson",
  },
  {
    name: "HKDF",
    lessonId: "hkdf-sha-256",
    family: "Classical",
    purpose: "Key derivation with salt and context",
    href: "/labs/classical#hkdf-lesson",
  },
  {
    name: "AES-256-GCM",
    lessonId: "aes-256-gcm",
    family: "Classical",
    purpose: "Authenticated encryption",
    href: "/labs/classical#aes-gcm-lesson",
  },
  {
    name: "ECDSA P-256",
    lessonId: "ecdsa-p-256",
    family: "Classical",
    purpose: "Digital signatures",
    href: "/labs/classical#ecdsa-lesson",
  },
  {
    name: "X25519",
    lessonId: "x25519",
    family: "Classical",
    purpose: "Key agreement",
    href: "/labs/classical#x25519",
  },
  {
    name: "RSA-2048",
    lessonId: "rsa",
    family: "Classical",
    purpose: "OAEP encryption and PSS signatures",
    href: "/labs/classical#rsa-lesson",
  },
  {
    name: "ML-KEM-768",
    lessonId: "ml-kem-768",
    family: "Post-quantum",
    purpose: "Key encapsulation and shared key establishment",
    href: "/labs/pqc#ml-kem-lesson",
  },
  {
    name: "ML-DSA-44",
    lessonId: "ml-dsa-44",
    family: "Post-quantum",
    purpose: "Lattice-based digital signatures",
    href: "/labs/pqc#ml-dsa-44",
  },
  {
    name: "ML-DSA-65",
    lessonId: "ml-dsa-65",
    family: "Post-quantum",
    purpose: "Lattice-based digital signatures",
    href: "/labs/pqc#ml-dsa-65",
  },
  {
    name: "ML-DSA-87",
    lessonId: "ml-dsa-87",
    family: "Post-quantum",
    purpose: "Lattice-based digital signatures",
    href: "/labs/pqc#ml-dsa-87",
  },
  {
    name: "SLH-DSA-SHA2-128f",
    lessonId: "slh-dsa-sha2-128f",
    family: "Post-quantum",
    purpose: "Stateless hash-based digital signatures",
    href: "/labs/pqc#slh-dsa-lesson",
  },
];

export function searchAlgorithms(query: string) {
  return filterLearningEntries(
    catalogue,
    query,
    ({ name, family, purpose }) => `${name} ${family} ${purpose}`,
  );
}

const conceptRoutes: ReadonlyMap<string, string> = new Map([
  ["classical-foundations", "/labs/classical"],
  ["threat-foundations", "/labs/threat"],
  ["hybrid-key-establishment", "/labs/hybrid#hybrid-refreshers"],
  ["lattice-intuition", "/labs/pqc#lattice-intuition"],
]);

export function resolveLessonRoute(lessonId: string): string | undefined {
  return (
    catalogue.find((entry) => entry.lessonId === lessonId)?.href ??
    conceptRoutes.get(lessonId)
  );
}
