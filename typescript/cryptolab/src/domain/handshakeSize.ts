const x25519Share = 32;
export const keySharePayloads = {
  classical: { client: x25519Share, server: x25519Share },
  hybrid: { client: 1184 + x25519Share, server: 1088 + x25519Share },
} as const;

export function compareHandshakePayloads(
  certificateBytes: number,
  signatureBytes: number,
) {
  const authBytes = certificateBytes + signatureBytes;
  const classical =
    keySharePayloads.classical.client +
    keySharePayloads.classical.server +
    authBytes;
  const hybrid =
    keySharePayloads.hybrid.client + keySharePayloads.hybrid.server + authBytes;
  return { classical, hybrid, added: hybrid - classical };
}
