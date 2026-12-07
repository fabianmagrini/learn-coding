import { lessonSchema } from "./schema";

export const aesGcmLesson = lessonSchema.parse({
  schemaVersion: 1,
  id: "aes-256-gcm",
  title: "AES-256-GCM authenticated encryption",
  summary:
    "Encrypt a message and test how authenticated decryption responds to changes.",
  audience: ["Beginner developers"],
  prerequisites: [
    {
      id: "hmac",
      label: "Message authentication",
      refresherLessonId: "hmac-sha-256",
    },
  ],
  objectives: [
    {
      id: "roles",
      text: "Explain the different roles of the nonce, ciphertext, tag, and associated data.",
    },
    {
      id: "tampering",
      text: "Observe decryption rejecting changes to ciphertext, tag, or associated data.",
    },
  ],
  estimatedMinutes: 10,
  misconceptions: [
    "Associated data is encrypted.",
    "A nonce can be reused with the same key.",
  ],
  reviewedOn: "2026-12-07",
  references: [
    {
      id: "sp-800-38d",
      title: "NIST SP 800-38D",
      publisher: "NIST",
      url: "https://doi.org/10.6028/NIST.SP.800-38D",
      primary: true,
      accessedOn: "2026-12-07",
    },
  ],
  claims: [
    {
      id: "aad",
      text: "GCM authenticates associated data without encrypting it. Each encryption under a given key requires a unique nonce.",
      provenance: "standard-defined",
      referenceIds: ["sp-800-38d"],
    },
  ],
  sections: [
    {
      id: "learn",
      title: "Learn",
      activities: [
        {
          id: "aead",
          title: "Confidentiality and integrity",
          type: "learn",
          markdown:
            "Authenticated encryption protects message confidentiality and checks integrity during decryption. The nonce is public and must be unique for each encryption under the same key. The tag is the value the receiver checks when authenticating ciphertext and associated data.",
          claimIds: ["aad"],
        },
      ],
    },
    {
      id: "predict",
      title: "Predict",
      activities: [
        {
          id: "header-change",
          title: "Change the public header",
          type: "predict",
          prompt: "What happens if only the associated data changes?",
          correctChoiceId: "reject",
          choices: [
            {
              id: "reject",
              label: "Authenticated decryption rejects it",
              explanation:
                "The tag binds the associated data as well as the ciphertext.",
            },
            {
              id: "accept",
              label: "Decryption still succeeds",
              explanation:
                "Associated data remains readable, but its exact bytes still affect verification.",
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
          id: "seal",
          title: "Browser experiment",
          type: "run",
          experimentType: "aead",
          instructions:
            "Use browser Web Crypto to encrypt a synthetic message with a fresh 256-bit key and 96-bit nonce. Then verify and decrypt the original.",
        },
      ],
    },
    {
      id: "inspect",
      title: "Inspect",
      activities: [
        {
          id: "fields",
          title: "Public artifacts",
          type: "inspect",
          artifactLabels: [
            "Nonce",
            "Ciphertext",
            "Authentication tag",
            "Associated data",
          ],
          guidance:
            "Web Crypto returns ciphertext and tag together. This view separates them so you can see where each fits. Associated data stays readable.",
        },
      ],
    },
    {
      id: "challenge",
      title: "Challenge",
      activities: [
        {
          id: "modify",
          title: "Change one field",
          type: "challenge",
          failureClass: "protocol",
          instructions:
            "Compare the original with attempts that independently change one ciphertext bit, one tag bit, or the associated data.",
          resetGuidance: "Reset progress to clear the experiment.",
        },
      ],
    },
    {
      id: "check",
      title: "Check",
      activities: [
        {
          id: "nonce",
          title: "Nonce lifecycle",
          type: "check",
          prompt:
            "Which nonce rule applies when encrypting multiple messages with the same key?",
          correctChoiceId: "unique",
          choices: [
            {
              id: "unique",
              label: "Use a unique nonce for each encryption",
              explanation:
                "Reusing a nonce under one key can undermine confidentiality and authentication.",
            },
            {
              id: "reuse",
              label: "Reuse the nonce as long as the plaintext changes",
              explanation:
                "Nonce uniqueness is required across encryptions with the same key.",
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
          title: "ECDSA P-256",
          type: "continue",
          nextLessonId: "ecdsa-p-256",
          rationale:
            "Next, explore how public-key signatures let others verify a message without a shared secret.",
        },
      ],
    },
  ],
});
