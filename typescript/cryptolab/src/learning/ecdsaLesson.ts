import { lessonSchema } from "./schema";

export const ecdsaLesson = lessonSchema.parse({
  schemaVersion: 1,
  id: "ecdsa-p-256",
  title: "ECDSA P-256 digital signatures",
  summary:
    "Sign a synthetic message and check which message bytes the signature covers.",
  audience: ["Beginner developers"],
  prerequisites: [
    {
      id: "hashing",
      label: "SHA-256 foundations",
      refresherLessonId: "sha-256",
    },
  ],
  objectives: [
    {
      id: "keys",
      text: "Distinguish private signing from public verification.",
    },
    {
      id: "hashing",
      text: "Explain why verification hashes the exact message bytes.",
    },
    {
      id: "nonce",
      text: "Explain why ECDSA signing leaves nonce generation to the cryptographic provider.",
    },
  ],
  estimatedMinutes: 10,
  misconceptions: [
    "Signing encrypts a message.",
    "A public key identifies its owner without a trust check.",
    "The ECDSA nonce is a public field like the GCM nonce.",
  ],
  reviewedOn: "2026-12-07",
  references: [
    {
      id: "fips-186-5",
      title: "FIPS 186-5 §6",
      publisher: "NIST",
      url: "https://doi.org/10.6028/NIST.FIPS.186-5",
      accessedOn: "2026-12-07",
      primary: true,
    },
  ],
  claims: [
    {
      id: "roles",
      text: "ECDSA uses the private key and a per-message secret number to sign a message digest. Verification uses the corresponding public key.",
      provenance: "standard-defined",
      referenceIds: ["fips-186-5"],
    },
  ],
  sections: [
    {
      id: "learn",
      title: "Learn",
      activities: [
        {
          id: "signature",
          title: "Sign and verify",
          type: "learn",
          markdown:
            "Web Crypto hashes the message with SHA-256 as part of signing and verification. The private key stays with the signer. Anyone with the public key can check the signature, but identifying the signer requires a trusted link between that public key and an identity. The message remains readable.",
          claimIds: ["roles"],
        },
      ],
    },
    {
      id: "predict",
      title: "Predict",
      activities: [
        {
          id: "edit",
          title: "One-character edit",
          type: "predict",
          prompt:
            "What happens if you append an exclamation mark and keep the same signature and public key?",
          correctChoiceId: "reject",
          choices: [
            {
              id: "reject",
              label: "Verification fails",
              explanation:
                "The verifier hashes the edited bytes. The original signature was made for the original message.",
            },
            {
              id: "accept",
              label: "Verification still succeeds",
              explanation:
                "The signature covers exact bytes, including punctuation.",
            },
          ],
        },
      ],
    },
    {
      id: "run",
      title: "Run",
      activities: [
        {
          id: "sign",
          title: "Browser experiment",
          type: "run",
          experimentType: "signature",
          instructions:
            "Generate a fresh P-256 key pair. Sign “Approve sample request” with the private key and verify it using the public key.",
        },
      ],
    },
    {
      id: "inspect",
      title: "Inspect",
      activities: [
        {
          id: "evidence",
          title: "Signature evidence",
          type: "inspect",
          artifactLabels: ["Signature"],
          guidance:
            "The signature is displayed as hex. Verify it using the exact message and the intended signer's trusted public key.",
        },
      ],
    },
    {
      id: "challenge",
      title: "Challenge",
      activities: [
        {
          id: "modified-message",
          title: "Edited message",
          type: "challenge",
          failureClass: "protocol",
          instructions:
            "Compare the original result with verification of “Approve sample request!” using the same signature and public key.",
          resetGuidance: "Reset progress to clear the experiment.",
        },
      ],
    },
    {
      id: "check",
      title: "Check",
      activities: [
        {
          id: "verify-key",
          title: "Public verification",
          type: "check",
          prompt: "Which key should a verifier receive?",
          correctChoiceId: "public",
          choices: [
            {
              id: "public",
              label: "The trusted public key",
              explanation:
                "Verification uses a public key. Signing requires the private key.",
            },
            {
              id: "private",
              label: "The private signing key",
              explanation: "Sharing it gives the recipient signing capability.",
            },
          ],
        },
        {
          id: "nonce-rule",
          title: "Signing nonce safety",
          type: "check",
          prompt: "How should this application handle the ECDSA signing nonce?",
          correctChoiceId: "provider",
          choices: [
            {
              id: "provider",
              label: "Let the signing provider manage it internally",
              explanation:
                "The per-message secret must stay private. Reuse across distinct message digests can compromise the private key.",
            },
            {
              id: "reuse",
              label: "Reuse a fixed value for every message",
              explanation:
                "Nonce reuse across distinct message digests can compromise the signing key.",
            },
          ],
        },
      ],
    },
    {
      id: "continue",
      title: "Continue",
      activities: [
        {
          id: "next",
          title: "X25519",
          type: "continue",
          nextLessonId: "x25519",
          rationale:
            "Next, compare signing a message with agreeing on shared key material.",
        },
      ],
    },
  ],
});
