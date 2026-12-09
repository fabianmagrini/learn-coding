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

export const mlDsa65Lesson = lessonSchema.parse({
  ...mlDsa44Lesson,
  id: "ml-dsa-65",
  title: "ML-DSA-65 digital signatures",
  summary:
    "Sign and verify with ML-DSA-65 and compare its public artifact costs with ML-DSA-44.",
  prerequisites: [
    {
      id: "ml-dsa",
      label: "ML-DSA-44 digital signatures",
      refresherLessonId: "ml-dsa-44",
    },
  ],
  objectives: [
    {
      id: "verify",
      text: "Verify the original message and reject edited bytes.",
    },
    {
      id: "compare",
      text: "Compare claimed security categories separately from byte lengths.",
    },
  ],
  claims: [
    {
      id: "parameters",
      text: "ML-DSA-65 targets category 3 with a 1952-byte public key and 3309-byte signature. ML-DSA-44 targets category 2 with a 1312-byte public key and 2420-byte signature.",
      provenance: "standard-defined",
      referenceIds: ["fips-204"],
    },
  ],
  sections: mlDsa44Lesson.sections.map((section) => {
    if (section.id === "check")
      return {
        ...section,
        activities: [
          {
            id: "category-and-size",
            title: "Separate policy from size",
            type: "check",
            prompt:
              "Which of these two parameter sets meets a category 3 minimum?",
            correctChoiceId: "dsa65",
            choices: [
              {
                id: "dsa65",
                label: "ML-DSA-65",
                explanation:
                  "FIPS 204 lists it in category 3. Its larger key and signature are separate size costs.",
              },
              {
                id: "dsa44",
                label: "ML-DSA-44",
                explanation:
                  "Its smaller artifacts may help a byte budget, but it targets category 2.",
              },
            ],
          },
        ],
      };
    if (section.id === "continue")
      return {
        ...section,
        activities: [
          {
            id: "next",
            title: "ML-DSA-87",
            type: "continue",
            nextLessonId: "ml-dsa-87",
            rationale:
              "Next, compare the category 5 parameter set and its artifact sizes.",
          },
        ],
      };
    return section;
  }),
});

export const mlDsa87Lesson = lessonSchema.parse({
  ...mlDsa65Lesson,
  id: "ml-dsa-87",
  title: "ML-DSA-87 digital signatures",
  summary:
    "Try ML-DSA-87 and compare the size cost of meeting a category 5 requirement.",
  prerequisites: [
    {
      id: "ml-dsa",
      label: "ML-DSA-65 digital signatures",
      refresherLessonId: "ml-dsa-65",
    },
  ],
  claims: [
    {
      id: "parameters",
      text: "ML-DSA-87 targets category 5 with a 2592-byte public key and 4627-byte signature. ML-DSA-65 targets category 3 (1952 and 3309 bytes), and ML-DSA-44 targets category 2 (1312 and 2420 bytes).",
      provenance: "standard-defined",
      referenceIds: ["fips-204"],
    },
  ],
  sections: mlDsa65Lesson.sections.map((section) => {
    if (section.id === "check")
      return {
        ...section,
        activities: [
          {
            id: "category-and-size",
            title: "Balance category and size",
            type: "check",
            prompt:
              "A policy requires category 5 and permits at most 4000 signature bytes. Which ML-DSA set meets both?",
            correctChoiceId: "none",
            choices: [
              {
                id: "none",
                label: "None of the three parameter sets",
                explanation:
                  "ML-DSA-87 meets category 5, but its 4627-byte signature exceeds the budget.",
              },
              {
                id: "dsa65",
                label: "ML-DSA-65",
                explanation:
                  "Its 3309-byte signature fits, but it targets category 3.",
              },
            ],
          },
        ],
      };
    if (section.id === "continue")
      return {
        ...section,
        activities: [
          {
            id: "next",
            title: "SLH-DSA",
            type: "continue",
            nextLessonId: "slh-dsa-sha2-128f",
            rationale:
              "Next, compare lattice-based signatures with a stateless hash-based scheme.",
          },
        ],
      };
    return section;
  }),
});
