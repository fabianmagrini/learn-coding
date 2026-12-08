type Entry = {
  name: string;
  family: "Classical" | "Post-quantum";
  purpose: string;
  href: string;
};

const catalogue: readonly Entry[] = [
  {
    name: "SHA-256",
    family: "Classical",
    purpose: "Hashing and message digests",
    href: "/labs/classical#sha-256-lesson",
  },
  {
    name: "HMAC-SHA-256",
    family: "Classical",
    purpose: "Message authentication with a shared key",
    href: "/labs/classical#hmac-lesson",
  },
  {
    name: "HKDF",
    family: "Classical",
    purpose: "Key derivation with salt and context",
    href: "/labs/classical#hkdf-lesson",
  },
  {
    name: "AES-256-GCM",
    family: "Classical",
    purpose: "Authenticated encryption",
    href: "/labs/classical#aes-gcm-lesson",
  },
  {
    name: "ECDSA P-256",
    family: "Classical",
    purpose: "Digital signatures",
    href: "/labs/classical#ecdsa-lesson",
  },
  {
    name: "X25519",
    family: "Classical",
    purpose: "Key agreement",
    href: "/labs/classical#x25519",
  },
  {
    name: "RSA-2048",
    family: "Classical",
    purpose: "OAEP encryption and PSS signatures",
    href: "/labs/classical#rsa-lesson",
  },
  {
    name: "ML-KEM-768",
    family: "Post-quantum",
    purpose: "Key encapsulation and shared key establishment",
    href: "/labs/pqc#ml-kem-lesson",
  },
  {
    name: "ML-DSA-44",
    family: "Post-quantum",
    purpose: "Lattice-based digital signatures",
    href: "/labs/pqc#ml-dsa-44",
  },
  {
    name: "ML-DSA-65",
    family: "Post-quantum",
    purpose: "Lattice-based digital signatures",
    href: "/labs/pqc#ml-dsa-65",
  },
  {
    name: "ML-DSA-87",
    family: "Post-quantum",
    purpose: "Lattice-based digital signatures",
    href: "/labs/pqc#ml-dsa-87",
  },
  {
    name: "SLH-DSA-SHA2-128f",
    family: "Post-quantum",
    purpose: "Stateless hash-based digital signatures",
    href: "/labs/pqc#slh-dsa-lesson",
  },
];

export function searchAlgorithms(query: string) {
  const terms = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return catalogue.filter(({ name, family, purpose }) => {
    const searchable = `${name} ${family} ${purpose}`.toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
}
