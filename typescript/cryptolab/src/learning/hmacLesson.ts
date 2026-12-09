import { lessonSchema } from "./schema";

export const hmacLesson = lessonSchema.parse({
  schemaVersion: 1,
  id: "hmac-sha-256",
  title: "HMAC shared-key authentication",
  summary:
    "Generate a tag and verify it against the original message, an edit, and a different key.",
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
      id: "verify",
      text: "Explain why a tag must verify against both the message and shared key.",
    },
    {
      id: "compare",
      text: "Choose between a MAC and a digital signature based on who must verify.",
    },
  ],
  estimatedMinutes: 10,
  misconceptions: [
    "A MAC encrypts the message.",
    "A valid MAC identifies a particular holder of a shared key.",
  ],
  reviewedOn: "2026-12-07",
  references: [
    {
      id: "rfc-4231",
      title: "RFC 4231 §4.2",
      publisher: "IETF",
      url: "https://www.rfc-editor.org/rfc/rfc4231#section-4.2",
      accessedOn: "2026-12-07",
      primary: true,
    },
  ],
  claims: [
    {
      id: "construction",
      text: "HMAC-SHA-256 uses SHA-256 as the hash function in HMAC.",
      provenance: "standard-defined",
      referenceIds: ["rfc-4231"],
    },
  ],
  sections: [
    {
      id: "learn",
      title: "Learn",
      activities: [
        {
          id: "tag",
          title: "Message authentication code",
          type: "learn",
          markdown:
            "HMAC computes a tag using the message bytes and a shared secret. Anyone holding the key can create and verify tags. Verification checks integrity and possession of the shared key. The message remains readable.",
          claimIds: ["construction"],
        },
      ],
    },
    {
      id: "predict",
      title: "Predict",
      activities: [
        {
          id: "changes",
          title: "Verification inputs",
          type: "predict",
          prompt:
            "What happens if you verify the original tag after changing either the message or the key?",
          correctChoiceId: "reject",
          choices: [
            {
              id: "reject",
              label: "Both changes should fail verification",
              explanation:
                "Verification depends on the exact message bytes and the shared key.",
            },
            {
              id: "accept",
              label: "The original tag will still verify",
              explanation:
                "The verifier checks the supplied tag against the supplied message and key.",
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
          id: "run-hmac",
          title: "Browser experiment",
          type: "run",
          experimentType: "hmac",
          instructions:
            "Generate a tag for “Hi There” using the public RFC 4231 fixture, then verify it with browser Web Crypto.",
        },
      ],
    },
    {
      id: "inspect",
      title: "Inspect",
      activities: [
        {
          id: "tag-evidence",
          title: "Verification evidence",
          type: "inspect",
          artifactLabels: ["Original HMAC-SHA-256 tag"],
          guidance:
            "The tag is displayed in hex. A verifier needs the exact bytes and the shared key.",
        },
      ],
    },
    {
      id: "challenge",
      title: "Challenge",
      activities: [
        {
          id: "verify-changes",
          title: "Message and key changes",
          type: "challenge",
          failureClass: "protocol",
          instructions:
            "Compare the original verification with the outcomes for “Hi there” and for a different key.",
          resetGuidance: "Reset progress to clear the experiment.",
        },
      ],
    },
    {
      id: "check",
      title: "Check",
      activities: [
        {
          id: "public",
          title: "Public verification",
          type: "check",
          prompt:
            "What lets a third party verify a message without gaining the ability to create valid tags or signatures?",
          correctChoiceId: "signature",
          choices: [
            {
              id: "mac",
              label: "HMAC with the shared key",
              explanation:
                "A third party who receives the shared key can also create valid tags.",
            },
            {
              id: "signature",
              label: "A digital signature and a trusted public key",
              explanation:
                "The public key can verify signatures. Creating them requires the private key.",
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
          title: "HKDF",
          type: "continue",
          nextLessonId: "hkdf-sha-256",
          rationale:
            "Next in the learning path: use HMAC as a building block for deriving keys in separate contexts.",
        },
      ],
    },
  ],
});
