import { lessonSchema } from "./schema";

export const sha256Lesson = lessonSchema.parse({
  schemaVersion: 1,
  id: "sha-256",
  title: "SHA-256 foundations",
  summary: "Compare digests and distinguish hashing from encryption.",
  audience: ["Beginner developers"],
  prerequisites: [],
  objectives: [
    {
      id: "compare",
      text: "Compare the digests of identical and edited inputs.",
    },
    {
      id: "explain",
      text: "Explain preimage resistance and why hashing differs from encryption.",
    },
  ],
  estimatedMinutes: 10,
  misconceptions: [
    "A digest is encrypted text.",
    "An edit must change exactly half the output bits.",
  ],
  reviewedOn: "2026-12-07",
  references: [
    {
      id: "fips-180-4",
      title: "Secure Hash Standard (FIPS 180-4)",
      publisher: "NIST",
      url: "https://csrc.nist.gov/pubs/fips/180-4/upd1/final",
      accessedOn: "2026-12-07",
      primary: true,
    },
  ],
  claims: [
    {
      id: "size",
      text: "SHA-256 produces a 256-bit digest.",
      provenance: "standard-defined",
      referenceIds: ["fips-180-4"],
    },
  ],
  sections: [
    {
      id: "learn",
      title: "Learn",
      activities: [
        {
          id: "digest",
          title: "Digest",
          type: "learn",
          markdown:
            "A digest is a fixed-length summary of input bytes. Hashing the same bytes again gives the same digest. Preimage resistance means that finding an input for a given digest should be computationally infeasible.",
          claimIds: ["size"],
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
          prompt: "What do you expect after changing abc to abd?",
          correctChoiceId: "many",
          choices: [
            {
              id: "many",
              label: "Many output bits change",
              explanation:
                "Small input edits typically spread across the digest. The exact count varies.",
            },
            {
              id: "one",
              label: "Only one output bit changes",
              explanation:
                "The changed input does not map directly to a single digest bit.",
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
          id: "hash",
          title: "Browser experiment",
          type: "run",
          experimentType: "sha-256",
          instructions: "Hash abc twice and abd once using browser Web Crypto.",
        },
      ],
    },
    {
      id: "inspect",
      title: "Inspect",
      activities: [
        {
          id: "compare-digests",
          title: "Digest comparison",
          type: "inspect",
          artifactLabels: ["Original digest", "Edited digest"],
          guidance:
            "Compare the outputs. The changed-bit count describes this pair of inputs.",
        },
      ],
    },
    {
      id: "challenge",
      title: "Challenge",
      activities: [
        {
          id: "exact-half",
          title: "Is half a rule?",
          type: "challenge",
          failureClass: "mathematical",
          instructions:
            "Check whether this one-character edit changed exactly 128 output bits.",
          resetGuidance: "Reset progress to clear the browser experiment.",
        },
      ],
    },
    {
      id: "check",
      title: "Check",
      activities: [
        {
          id: "decrypt",
          title: "Hashing and encryption",
          type: "check",
          prompt:
            "Can you decrypt a SHA-256 digest to recover the original message?",
          correctChoiceId: "no",
          choices: [
            {
              id: "no",
              label: "No, SHA-256 has no decryption operation",
              explanation:
                "Encryption is designed to be reversible with the appropriate key. A hash maps inputs to digests.",
            },
            {
              id: "yes",
              label: "Yes, with the correct key",
              explanation:
                "SHA-256 has no encryption key or decryption operation.",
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
          title: "ML-KEM-768",
          type: "continue",
          nextLessonId: "ml-kem-768",
          rationale:
            "Compare a digest with the outputs of a key-establishment experiment.",
        },
      ],
    },
  ],
});
