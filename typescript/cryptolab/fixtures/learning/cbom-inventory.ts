import type { CbomAsset } from "../../src/domain/cbom";

export const cbomInventory = [
  {
    id: "algorithm-record-aead",
    name: "AES-256-GCM",
    kind: "algorithm",
    family: "AES",
    variant: "256",
    mode: "gcm",
    evidence:
      "Synthetic source example, source-scan.js.txt line 7 (algorithm literal).",
  },
  {
    id: "certificate-portal-leaf",
    name: "Portal leaf certificate",
    kind: "certificate",
    issuer: "CN=Example Faculty CA",
    expiresAt: "2027-05-01T00:00:00Z",
    evidence:
      "Synthetic portal.example.test leaf observation (certificate metadata).",
  },
  {
    id: "protocol-portal-tls",
    name: "Portal TLS 1.3",
    kind: "protocol",
    protocol: "tls",
    version: "1.3",
    evidence: "Synthetic portal.example.test handshake (negotiated version).",
  },
  {
    id: "material-record-key",
    name: "Vault encryption key reference",
    kind: "related-crypto-material",
    materialType: "secret-key",
    bits: 256,
    evidence: "Fictional vault inventory record (metadata only).",
  },
] as const satisfies readonly CbomAsset[];
