import { lessonSchema } from "./schema";

export const rsaLesson = lessonSchema.parse({
  schemaVersion: 1,
  id: "rsa",
  title: "RSA encryption and signatures",
  summary:
    "Compare RSA-OAEP encryption and RSA-PSS signatures with separate key pairs.",
  audience: ["Beginner developers"],
  prerequisites: [
    {
      id: "signatures",
      label: "Public-key signatures",
      refresherLessonId: "ecdsa-p-256",
    },
  ],
  objectives: [
    {
      id: "arithmetic",
      text: "Relate modular exponentiation to the RSA primitive.",
    },
    {
      id: "schemes",
      text: "Distinguish OAEP encryption from PSS signing and explain the role of encoding.",
    },
    {
      id: "sizes",
      text: "Relate modulus size to output length and explain RSA’s quantum exposure.",
    },
  ],
  estimatedMinutes: 12,
  misconceptions: [
    "A signature is encryption with a private key.",
    "A 2048-bit modulus implies 2048 bits of security.",
  ],
  reviewedOn: "2026-12-07",
  references: [
    {
      id: "rfc-8017",
      title: "RFC 8017 §§5, 7.1, and 8.1",
      publisher: "IETF",
      url: "https://www.rfc-editor.org/rfc/rfc8017.html",
      primary: true,
      accessedOn: "2026-12-07",
    },
    {
      id: "rfc-9958",
      title: "RFC 9958 — Post-Quantum Cryptography for Engineers",
      publisher: "IETF",
      url: "https://www.rfc-editor.org/info/rfc9958/",
      primary: true,
      accessedOn: "2026-12-07",
    },
  ],
  claims: [
    {
      id: "roles",
      text: "RSA-OAEP uses the recipient’s public key to encrypt. RSA-PSS uses the signer’s private key to sign. Each scheme uses its own encoding rules.",
      provenance: "standard-defined",
      referenceIds: ["rfc-8017"],
    },
    {
      id: "quantum-risk",
      text: "Factoring the modulus would undermine both schemes. Shor’s algorithm could do this on a sufficiently capable quantum computer.",
      provenance: "derived",
      referenceIds: ["rfc-9958"],
    },
  ],
  sections: [
    {
      id: "learn",
      title: "Learn",
      activities: [
        {
          id: "primitive",
          title: "One primitive, two schemes",
          type: "learn",
          markdown:
            "RSA uses modular exponentiation: raising a number to a power and taking the remainder modulo its modulus. OAEP encodes a message with randomness for encryption. PSS encodes a message hash with a salt for signing. Use separate key pairs.",
          claimIds: ["roles", "quantum-risk"],
        },
      ],
    },
    {
      id: "predict",
      title: "Predict",
      activities: [
        {
          id: "key-roles",
          title: "Choose the right key",
          type: "predict",
          prompt: "Which keys encrypt a message for Bob and sign it as Alice?",
          correctChoiceId: "recipient-public",
          choices: [
            {
              id: "recipient-public",
              label:
                "Bob’s public encryption key and Alice’s private signing key",
              explanation:
                "Only Bob's private decryption key opens the ciphertext. Alice’s trusted public signing key verifies the signature.",
            },
            {
              id: "sender-public",
              label: "Alice’s public key for both operations",
              explanation:
                "The recipient’s public key is used for encryption. Creating a signature requires the signer’s private key.",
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
          id: "rsa-demo",
          title: "Browser experiment",
          type: "run",
          experimentType: "rsa",
          instructions:
            "Generate separate 2048-bit RSA key pairs in Web Crypto. Encrypt and decrypt the sample with OAEP, then sign and verify the sample with PSS. Both schemes use SHA-256 in this demo.",
        },
      ],
    },
    {
      id: "inspect",
      title: "Inspect",
      activities: [
        {
          id: "modulus-size",
          title: "Output sizes",
          type: "inspect",
          artifactLabels: [
            "RSA modulus size",
            "OAEP ciphertext length",
            "PSS signature length",
          ],
          guidance:
            "Each complete output is the length of the modulus in bytes for this example. Equal output lengths do not make ciphertext and signatures interchangeable. Modulus length is not a security strength estimate.",
        },
      ],
    },
    {
      id: "challenge",
      title: "Challenge",
      activities: [
        {
          id: "edited",
          title: "Verify edited text",
          type: "challenge",
          failureClass: "protocol",
          instructions:
            "Try verifying the original PSS signature after appending punctuation to the message.",
          resetGuidance: "Reset progress to clear the run.",
        },
      ],
    },
    {
      id: "check",
      title: "Check",
      activities: [
        {
          id: "purpose",
          title: "Scheme purpose",
          type: "check",
          prompt:
            "Which operation keeps the sample confidential for its recipient?",
          correctChoiceId: "oaep",
          choices: [
            {
              id: "oaep",
              label: "Encrypt it with RSA-OAEP",
              explanation:
                "Recovering the plaintext requires the recipient’s decryption key.",
            },
            {
              id: "pss",
              label: "Sign it with RSA-PSS",
              explanation:
                "Signature verification checks authenticity and integrity. The original message stays readable.",
            },
          ],
        },
        {
          id: "quantum",
          title: "Quantum exposure",
          type: "check",
          prompt:
            "What would a sufficiently capable quantum computer running Shor’s algorithm threaten?",
          correctChoiceId: "both",
          choices: [
            {
              id: "both",
              label: "Both RSA encryption and RSA signatures",
              explanation:
                "Factoring the public modulus would undermine the private keys used by both schemes.",
            },
            {
              id: "encryption-only",
              label: "RSA encryption only",
              explanation:
                "PSS still relies on RSA. Its encoding does not remove the underlying factoring risk.",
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
            "Compare RSA’s public-key operations with a post-quantum key establishment mechanism.",
        },
      ],
    },
  ],
});
