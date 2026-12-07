import { lessonSchema } from "./schema";

export const mlDsa44Lesson = lessonSchema.parse({
  schemaVersion: 1,
  id: "ml-dsa-44",
  title: "ML-DSA-44 digital signatures",
  summary:
    "Sign and verify a synthetic message with a post-quantum signature algorithm.",
  audience: ["Developers learning post-quantum cryptography"],
  prerequisites: [
    {
      id: "digital-signatures",
      label: "ECDSA P-256 signatures",
      refresherLessonId: "ecdsa-p-256",
    },
  ],
  objectives: [
    {
      id: "verify",
      text: "Identify the private signing key, public verification key, and signature.",
    },
    {
      id: "distinguish",
      text: "Distinguish a signature from shared-secret establishment.",
    },
  ],
  estimatedMinutes: 10,
  misconceptions: [
    "A signature encrypts the message.",
    "ML-DSA establishes shared secrets like ML-KEM.",
  ],
  reviewedOn: "2026-12-08",
  references: [
    {
      id: "fips-204",
      title: "NIST FIPS 204 §§4–5",
      publisher: "NIST",
      url: "https://doi.org/10.6028/NIST.FIPS.204",
      accessedOn: "2026-12-08",
      primary: true,
    },
  ],
  claims: [
    {
      id: "parameters",
      text: "ML-DSA-44 targets security category 2. Its public key is 1312 bytes and its signature is 2420 bytes.",
      provenance: "standard-defined",
      referenceIds: ["fips-204"],
    },
  ],
  sections: [
    {
      id: "learn",
      title: "Learn",
      activities: [
        {
          id: "sign",
          title: "Private signing, public verification",
          type: "learn",
          markdown:
            "Use a private key to sign a message. A verifier checks the signature with the corresponding public key and the exact message bytes. The verifier still needs a trusted association between that public key and the signer.",
          claimIds: ["parameters"],
        },
      ],
    },
    {
      id: "predict",
      title: "Predict",
      activities: [
        {
          id: "edit",
          title: "Edited message",
          type: "predict",
          prompt:
            "Does the original signature verify after the message changes?",
          correctChoiceId: "reject",
          choices: [
            {
              id: "reject",
              label: "The edited message fails verification",
              explanation: "The signature covers the original message bytes.",
            },
            {
              id: "accept",
              label: "The edited message still verifies",
              explanation:
                "Keeping the same signature and key does not make changed message bytes valid.",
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
          id: "browser-run",
          title: "Browser signing",
          type: "run",
          experimentType: "signature",
          instructions:
            "Generate a fresh key pair and sign “Approve sample request” with the local teaching provider.",
        },
      ],
    },
    {
      id: "inspect",
      title: "Inspect",
      activities: [
        {
          id: "evidence",
          title: "Public artifact lengths",
          type: "inspect",
          artifactLabels: ["Public key length", "Signature length"],
          guidance:
            "Compare the measured lengths with FIPS 204. The private signing key stays inside the experiment.",
        },
      ],
    },
    {
      id: "challenge",
      title: "Challenge",
      activities: [
        {
          id: "changed-bytes",
          title: "Verify changed bytes",
          type: "challenge",
          failureClass: "protocol",
          instructions:
            "Reveal the result of checking the original signature against the message with an exclamation mark appended.",
          resetGuidance: "Reset progress to discard the session evidence.",
        },
      ],
    },
    {
      id: "check",
      title: "Check",
      activities: [
        {
          id: "which-tool",
          title: "Choose the primitive",
          type: "check",
          prompt: "Which primitive establishes shared key material?",
          correctChoiceId: "kem",
          choices: [
            {
              id: "kem",
              label: "ML-KEM encapsulation",
              explanation:
                "ML-KEM establishes shared material. ML-DSA signs messages for public verification.",
            },
            {
              id: "dsa",
              label: "ML-DSA signature verification",
              explanation:
                "Verification checks whether a signature is valid. It does not output a shared secret.",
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
          title: "ML-DSA-65",
          type: "continue",
          nextLessonId: "ml-dsa-65",
          rationale:
            "Next, compare parameter categories and the size of public keys and signatures.",
        },
      ],
    },
  ],
});
