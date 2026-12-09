import { lessonSchema } from "./schema";

export const mlKemLesson = lessonSchema.parse({
  schemaVersion: 1,
  id: "ml-kem-768",
  title: "ML-KEM-768: establish a shared secret",
  summary:
    "Predict, execute, and inspect post-quantum key establishment without exposing secret material.",
  audience: [
    "Software engineers",
    "Security engineers",
    "Enterprise architects",
  ],
  prerequisites: [
    {
      id: "public-private-keys",
      label: "Public and private keys",
      refresherLessonId: "classical-foundations",
    },
    {
      id: "shared-secrets",
      label: "Shared secrets and symmetric encryption",
      refresherLessonId: "classical-foundations",
    },
    {
      id: "untrusted-channel",
      label: "Public communication over an untrusted channel",
      refresherLessonId: "threat-foundations",
    },
  ],
  objectives: [
    {
      id: "trace-flow",
      text: "Trace key generation, encapsulation, and decapsulation.",
    },
    {
      id: "classify-artifacts",
      text: "Separate public artifacts from protected key material.",
    },
    {
      id: "authentication-boundary",
      text: "Explain why a KEM does not authenticate its peer.",
    },
    {
      id: "inspect-evidence",
      text: "Interpret measured provider evidence without overgeneralizing it.",
    },
  ],
  estimatedMinutes: 35,
  misconceptions: [
    "A KEM encrypts arbitrary application messages.",
    "Matching shared secrets prove the identity of the peer.",
    "A single local timing predicts production performance.",
  ],
  references: [
    {
      id: "fips-203",
      title:
        "FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard",
      url: "https://csrc.nist.gov/pubs/fips/203/final",
      publisher: "NIST",
      section: "Sections 6–7",
      accessedOn: "2026-12-06",
      primary: true,
    },
    {
      id: "sp-800-227",
      title: "SP 800-227: Recommendations for Key-Encapsulation Mechanisms",
      url: "https://csrc.nist.gov/pubs/sp/800/227/final",
      publisher: "NIST",
      accessedOn: "2026-12-06",
      primary: true,
    },
    {
      id: "noble-pq",
      title: "Noble Post-Quantum provider documentation",
      url: "https://github.com/paulmillr/noble-post-quantum",
      publisher: "Noble Cryptography",
      accessedOn: "2026-12-06",
      primary: true,
    },
  ],
  claims: [
    {
      id: "artifact-sizes",
      text: "ML-KEM-768 uses a 1,184-byte encapsulation key, a 1,088-byte ciphertext, and a 32-byte shared secret.",
      provenance: "standard-defined",
      referenceIds: ["fips-203"],
    },
    {
      id: "kem-purpose",
      text: "A KEM establishes shared key material; it is not application-data encryption.",
      provenance: "standard-defined",
      referenceIds: ["fips-203", "sp-800-227"],
    },
    {
      id: "authentication",
      text: "Peer authentication must be supplied by the surrounding protocol.",
      provenance: "derived",
      referenceIds: ["sp-800-227"],
    },
    {
      id: "provider-timing",
      text: "The displayed duration is one local measurement from the educational Noble provider.",
      provenance: "measured",
      referenceIds: [],
      measurementContext:
        "@noble/post-quantum 0.7.1 on the local Node.js process",
    },
    {
      id: "lwe-model",
      text: "The adjustable-noise model is a simplified intuition aid, not an ML-KEM implementation or security proof.",
      provenance: "illustrative",
      referenceIds: [],
    },
  ],
  sections: [
    {
      id: "learn",
      title: "Learn",
      activities: [
        {
          id: "learn-kem",
          type: "learn",
          title: "Build the KEM mental model",
          markdown:
            "ML-KEM lets two parties derive matching key material over a public channel.",
          claimIds: ["kem-purpose", "artifact-sizes", "authentication"],
        },
      ],
    },
    {
      id: "predict",
      title: "Predict",
      activities: [
        {
          id: "predict-channel",
          type: "predict",
          title: "Predict channel artifacts",
          prompt: "Which value can cross the public channel?",
          choices: [
            {
              id: "ciphertext",
              label: "Ciphertext",
              explanation: "The ciphertext is a public encapsulation artifact.",
            },
            {
              id: "private-key",
              label: "Private key",
              explanation: "The private decapsulation key remains protected.",
            },
          ],
          correctChoiceId: "ciphertext",
        },
      ],
    },
    {
      id: "run",
      title: "Run",
      activities: [
        {
          id: "run-ml-kem",
          type: "run",
          title: "Execute real ML-KEM-768",
          experimentType: "kem",
          instructions:
            "Run the allowlisted server provider and retain only public or redacted evidence.",
        },
      ],
    },
    {
      id: "inspect",
      title: "Inspect",
      activities: [
        {
          id: "inspect-evidence",
          type: "inspect",
          title: "Inspect safe evidence",
          artifactLabels: [
            "Key handle",
            "Public key",
            "Ciphertext",
            "Shared secret",
          ],
          guidance:
            "Sizes and public values are visible; private keys and shared-secret bytes are not.",
        },
      ],
    },
    {
      id: "challenge",
      title: "Challenge",
      activities: [
        {
          id: "challenge-tamper",
          type: "challenge",
          title: "Explore safe failures",
          instructions:
            "Compare tampering, wrong-key, random-input, misuse, and authentication failures.",
          failureClass: "protocol",
          resetGuidance: "Reset to the untampered synthetic experiment.",
        },
      ],
    },
    {
      id: "check",
      title: "Check",
      activities: [
        {
          id: "public-artifact",
          type: "check",
          title: "Public artifacts",
          prompt: "Which artifact is safe to send publicly?",
          correctChoiceId: "ciphertext",
          choices: [
            {
              id: "ciphertext",
              label: "ML-KEM ciphertext",
              explanation: "The ciphertext and encapsulation key are public.",
            },
            {
              id: "private-key",
              label: "Private decapsulation key",
              explanation:
                "The decapsulation key remains with its owner. The ciphertext is public.",
            },
          ],
        },
        {
          id: "kem-purpose",
          type: "check",
          title: "KEM purpose",
          prompt: "What does ML-KEM establish?",
          correctChoiceId: "key-material",
          choices: [
            {
              id: "key-material",
              label: "Shared key material",
              explanation:
                "The parties use the shared material with other cryptographic mechanisms.",
            },
            {
              id: "message",
              label: "An encrypted application message",
              explanation:
                "The KEM ciphertext carries an encapsulation. Use a separate encryption mechanism for application data.",
            },
          ],
        },
        {
          id: "authentication",
          type: "check",
          title: "Authentication boundary",
          prompt: "Does a matching shared secret authenticate the peer?",
          correctChoiceId: "no",
          choices: [
            {
              id: "no",
              label: "No, authentication is separate",
              explanation:
                "The protocol must authenticate public keys and bind identities to the exchange.",
            },
            {
              id: "yes",
              label: "Yes, identity is proven",
              explanation:
                "Matching material establishes agreement. Peer identity requires the surrounding protocol’s authentication check.",
            },
          ],
        },
        {
          id: "timing",
          type: "check",
          title: "Timing evidence",
          prompt: "What does the displayed duration represent?",
          correctChoiceId: "local",
          choices: [
            {
              id: "local",
              label: "One local provider measurement",
              explanation:
                "Provider, hardware, runtime, workload, and methodology affect performance.",
            },
            {
              id: "universal",
              label: "Universal ML-KEM performance",
              explanation:
                "This run describes one provider in its local environment. Compare other configurations separately.",
            },
          ],
        },
        {
          id: "tamper",
          type: "check",
          title: "Implicit rejection",
          prompt: "What should the application do after implicit rejection?",
          correctChoiceId: "fail-protocol",
          choices: [
            {
              id: "fail-protocol",
              label:
                "Treat confirmation or decryption failure as a protocol failure",
              explanation:
                "The protocol detects failure through key confirmation or authenticated traffic.",
            },
            {
              id: "trust-output",
              label: "Trust any derived bytes as the original secret",
              explanation:
                "Decapsulation can produce different key material. The protocol must check confirmation or authenticated traffic.",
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
          id: "continue-hybrid",
          type: "continue",
          title: "Continue to hybrid migration",
          nextLessonId: "hybrid-key-establishment",
          rationale:
            "Hybrid protocols add migration and authentication context around key establishment.",
        },
      ],
    },
  ],
  reviewedOn: "2026-12-06",
});
