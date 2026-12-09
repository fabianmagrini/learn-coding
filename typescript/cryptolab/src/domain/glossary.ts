import { filterLearningEntries } from "./learningSearch";

const glossary = [
  {
    term: "AEAD",
    expansion: "Authenticated encryption with associated data",
    definition:
      "Encrypts a message and checks its integrity. Associated data is authenticated while remaining readable.",
    href: "/labs/classical#aes-gcm-lesson",
  },
  {
    term: "CBOM",
    expansion: "Cryptography Bill of Materials",
    definition:
      "An inventory of cryptographic assets such as algorithms, protocols, certificates, and key metadata.",
    href: "/labs/discovery#cbom-inspector",
  },
  {
    term: "Digital signature",
    expansion: "",
    definition:
      "A value created with a signing key. The corresponding public key can verify the signature for a message.",
    href: "/labs/classical#ecdsa-lesson",
  },
  {
    term: "Digest",
    expansion: "Hash output",
    definition:
      "The output of a hash function for an input. SHA-256 returns a digest of fixed length.",
    href: "/labs/classical#sha-256-lesson",
  },
  {
    term: "HKDF",
    expansion: "HMAC-based key derivation function",
    definition:
      "A scheme that derives key material from input keying material, with an extract step followed by expansion.",
    href: "/labs/classical#hkdf-lesson",
  },
  {
    term: "KEM",
    expansion: "Key encapsulation mechanism",
    definition:
      "Uses a public key to create a ciphertext and shared key material. The recipient decapsulates that ciphertext with the corresponding private key.",
    href: "/labs/pqc#ml-kem-lesson",
  },
  {
    term: "Nonce",
    expansion: "",
    definition:
      "A value intended for one use within a specified context, such as an encryption invocation under a given key.",
    href: "/labs/classical#aes-gcm-lesson",
  },
  {
    term: "Public key",
    expansion: "",
    definition:
      "The shareable part of an asymmetric key pair. Its purpose depends on the construction, such as verifying a signature or encapsulating shared material.",
    href: "/labs/classical#ecdsa-lesson",
  },
  {
    term: "Shared secret",
    expansion: "",
    definition:
      "Secret material held by both parties, often used as input when deriving keys for a session.",
    href: "/labs/pqc#ml-kem-lesson",
  },
  {
    term: "Transcript binding",
    expansion: "",
    definition:
      "Tying a protocol result to the exchanged messages so a change to the covered transcript can change the derived keys or fail an authentication check.",
    href: "/labs/hybrid#transcript-binding",
  },
] as const;

export function searchGlossary(query: string) {
  return filterLearningEntries(
    glossary,
    query,
    ({ term, expansion, definition }) => `${term} ${expansion} ${definition}`,
  );
}

export type GlossaryTermName = (typeof glossary)[number]["term"];

export function getGlossaryTerm(term: GlossaryTermName) {
  return glossary.find((entry) => entry.term === term);
}
