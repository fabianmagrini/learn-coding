import { lessonSchema } from "./schema";

export const x25519Lesson = lessonSchema.parse({
  schemaVersion: 1,
  id: "x25519",
  title: "X25519 key agreement",
  summary:
    "Agree on shared material using ephemeral keys and derive a separate session key.",
  audience: ["Beginner developers"],
  prerequisites: [
    {
      id: "kdf",
      label: "HKDF key derivation",
      refresherLessonId: "hkdf-sha-256",
    },
  ],
  objectives: [
    {
      id: "agree",
      text: "Explain how two parties derive matching material using their own private key and their peer’s public key.",
    },
    {
      id: "protocol",
      text: "Distinguish key agreement, key derivation, and peer authentication.",
    },
    {
      id: "ephemeral",
      text: "Describe the conditions under which ephemeral keys support forward secrecy.",
    },
  ],
  estimatedMinutes: 10,
  misconceptions: [
    "The shared secret crosses the network.",
    "Matching keys authenticate the peer.",
  ],
  reviewedOn: "2026-12-07",
  references: [
    {
      id: "rfc-7748",
      title: "RFC 7748 §6.1",
      publisher: "IETF",
      url: "https://www.rfc-editor.org/rfc/rfc7748.html#section-6.1",
      primary: true,
      accessedOn: "2026-12-07",
    },
  ],
  claims: [
    {
      id: "operation",
      text: "Each side combines its own private input with the peer’s public key to compute the same shared material. RFC 7748 describes deriving a symmetric key with a KDF that includes the shared material and both public keys.",
      provenance: "standard-defined",
      referenceIds: ["rfc-7748"],
    },
  ],
  sections: [
    {
      id: "learn",
      title: "Learn",
      activities: [
        {
          id: "agreement",
          title: "Public exchange, private computation",
          type: "learn",
          markdown:
            "Alice and Bob each create an ephemeral key pair. They exchange public keys and compute shared material locally. A protocol needs to authenticate the exchange separately and derive purpose-specific keys. When an authenticated protocol uses fresh ephemeral keys and discards their secrets, later compromise of a long-term authentication key need not expose earlier session keys.",
          claimIds: ["operation"],
        },
      ],
    },
    {
      id: "predict",
      title: "Predict",
      activities: [
        {
          id: "inputs",
          title: "Local computation",
          type: "predict",
          prompt: "What does Alice use to compute shared material?",
          correctChoiceId: "own-private",
          choices: [
            {
              id: "own-private",
              label: "Alice’s private key and Bob’s public key",
              explanation:
                "Bob computes the matching material with the opposite pairing.",
            },
            {
              id: "two-public",
              label: "Both public keys alone",
              explanation: "Each participant also needs their own private key.",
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
          id: "exchange",
          title: "Browser exchange",
          type: "run",
          experimentType: "x25519",
          instructions:
            "Generate two fresh X25519 key pairs in browser Web Crypto. Compute each side’s shared material, then apply HKDF with the same context and both public keys in Alice–Bob order.",
        },
      ],
    },
    {
      id: "inspect",
      title: "Inspect",
      activities: [
        {
          id: "public-evidence",
          title: "Public and protected outputs",
          type: "inspect",
          artifactLabels: [
            "Alice’s public key",
            "Bob’s public key",
            "Shared material length",
          ],
          guidance:
            "Only public keys, length, and equality checks are shown. Private keys, shared material, and derived key bytes stay inside the experiment.",
        },
      ],
    },
    {
      id: "challenge",
      title: "Challenge",
      activities: [
        {
          id: "fresh-keys",
          title: "Fresh ephemeral input",
          type: "challenge",
          failureClass: "protocol",
          instructions:
            "Compare the original material with the result after Alice uses a fresh key pair and Bob’s public key stays the same. A changed result demonstrates a new input, while forward secrecy depends on the full protocol and secret lifecycle.",
          resetGuidance: "Reset progress to clear the comparison.",
        },
      ],
    },
    {
      id: "check",
      title: "Check",
      activities: [
        {
          id: "identity",
          title: "Authentication",
          type: "check",
          prompt: "What can Alice infer from matching key material alone?",
          correctChoiceId: "agreement",
          choices: [
            {
              id: "agreement",
              label:
                "The computations agree; peer identity still needs verification",
              explanation:
                "Authenticate the public keys and transcript through an established protocol.",
            },
            {
              id: "identity-proven",
              label: "The other party is definitely Bob",
              explanation:
                "Key agreement alone cannot establish which identity supplied the public key.",
            },
          ],
        },
        {
          id: "purpose",
          title: "Key derivation",
          type: "check",
          prompt: "What should a protocol do with the raw agreement output?",
          correctChoiceId: "derive",
          choices: [
            {
              id: "derive",
              label: "Use the protocol’s KDF to derive purpose-specific keys",
              explanation:
                "The KDF can bind keys to context and separate different uses.",
            },
            {
              id: "reuse",
              label: "Use the raw output directly for every purpose",
              explanation:
                "Direct reuse omits context binding and key separation.",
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
            "Compare Diffie–Hellman agreement with encapsulation and decapsulation in ML-KEM.",
        },
      ],
    },
  ],
});
