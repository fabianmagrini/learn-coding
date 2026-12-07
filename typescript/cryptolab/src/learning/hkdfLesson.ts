import { lessonSchema } from "./schema";

export const hkdfLesson = lessonSchema.parse({
  schemaVersion: 1,
  id: "hkdf-sha-256",
  title: "HKDF key derivation",
  summary: "Explore how salt and context affect derived keys.",
  audience: ["Beginner developers"],
  prerequisites: [
    {
      id: "hmac",
      label: "HMAC shared-key authentication",
      refresherLessonId: "hmac-sha-256",
    },
  ],
  objectives: [
    { id: "steps", text: "Describe what Extract and Expand do." },
    {
      id: "context",
      text: "Separate derived keys by purpose using distinct context labels.",
    },
  ],
  estimatedMinutes: 10,
  misconceptions: [
    "Salt must be secret.",
    "HKDF makes weak passwords suitable as keys.",
  ],
  reviewedOn: "2026-12-07",
  references: [
    {
      id: "rfc-5869",
      title: "RFC 5869",
      publisher: "IETF",
      url: "https://www.rfc-editor.org/rfc/rfc5869",
      accessedOn: "2026-12-07",
      primary: true,
    },
  ],
  claims: [
    {
      id: "stages",
      text: "Extract uses HMAC with the salt to create a pseudorandom key. Expand uses that key and optional info to derive output of a requested length.",
      provenance: "standard-defined",
      referenceIds: ["rfc-5869"],
    },
  ],
  sections: [
    {
      id: "learn",
      title: "Learn",
      activities: [
        {
          id: "extract-expand",
          title: "Extract and Expand",
          type: "learn",
          markdown:
            "HKDF derives keys from input key material. Salt is a non-secret input to Extract. Expand uses info to bind output to a purpose or protocol context. HKDF does not add entropy to weak input and is not a password hashing function.",
          claimIds: ["stages"],
        },
      ],
    },
    {
      id: "predict",
      title: "Predict",
      activities: [
        {
          id: "predict-info",
          title: "Change the context",
          type: "predict",
          prompt: "What should happen when only the purpose label changes?",
          correctChoiceId: "different",
          choices: [
            {
              id: "different",
              label: "The derived outputs should differ",
              explanation:
                "Expand includes the purpose label in its computation.",
            },
            {
              id: "same",
              label: "The derived outputs should match",
              explanation:
                "The same input key material can yield different outputs for different contexts.",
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
          id: "derive",
          title: "Browser experiment",
          type: "run",
          experimentType: "hkdf",
          instructions:
            "Use Web Crypto to derive four 256-bit outputs from the same public fixture: a baseline, an exact repeat, a salt change, and a purpose change.",
        },
      ],
    },
    {
      id: "inspect",
      title: "Inspect",
      activities: [
        {
          id: "repeat",
          title: "Determinism",
          type: "inspect",
          artifactLabels: ["Requested output length"],
          guidance:
            "Check whether the baseline matches the repeat. Only comparisons and output length are shown.",
        },
      ],
    },
    {
      id: "challenge",
      title: "Challenge",
      activities: [
        {
          id: "compare",
          title: "Change one input at a time",
          type: "challenge",
          failureClass: "protocol",
          instructions:
            "Hold input key material constant. Compare the baseline first with a salt change and then with an info change from demo/encryption/v1 to demo/authentication/v1.",
          resetGuidance: "Reset progress to clear the comparison.",
        },
      ],
    },
    {
      id: "check",
      title: "Check",
      activities: [
        {
          id: "separation",
          title: "Domain separation",
          type: "check",
          prompt:
            "Which input should distinguish encryption from authentication in the same protocol?",
          correctChoiceId: "info",
          choices: [
            {
              id: "info",
              label: "Distinct info labels",
              explanation:
                "Specify the purpose in info so each use gets a separately derived output.",
            },
            {
              id: "none",
              label: "Reuse the same derived key for both",
              explanation: "Reusing a key defeats separation between purposes.",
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
          title: "AES-256-GCM",
          type: "continue",
          nextLessonId: "aes-256-gcm",
          rationale:
            "Next, use an encryption key to protect confidentiality and detect changes to a message.",
        },
      ],
    },
  ],
});
