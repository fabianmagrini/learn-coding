import { mlDsa44Lesson } from "./mlDsa44Lesson";
import { lessonSchema } from "./schema";

export const slhDsaLesson = lessonSchema.parse({
  ...mlDsa44Lesson,
  id: "slh-dsa-sha2-128f",
  title: "SLH-DSA hash-based signatures",
  summary:
    "Sign and verify using SLH-DSA-SHA2-128f and compare its size trade-offs with ML-DSA.",
  prerequisites: [
    {
      id: "signatures",
      label: "ML-DSA digital signatures",
      refresherLessonId: "ml-dsa-44",
    },
  ],
  objectives: [
    {
      id: "stateless",
      text: "Explain what stateless means for a hash-based signer.",
    },
    {
      id: "sizes",
      text: "Compare public-key and signature sizes separately from security categories.",
    },
  ],
  misconceptions: [
    "A small public key means a small signature.",
    "Stateless signing removes the need to protect keys.",
  ],
  references: [
    ...mlDsa44Lesson.references,
    {
      id: "fips-205",
      title: "NIST FIPS 205 §§3, 11 and Table 2",
      publisher: "NIST",
      url: "https://doi.org/10.6028/NIST.FIPS.205",
      accessedOn: "2026-12-08",
      primary: true,
    },
  ],
  claims: [
    {
      id: "parameters",
      text: "SLH-DSA-SHA2-128f targets category 1, with a 32-byte public key and 17088-byte signature.",
      provenance: "standard-defined",
      referenceIds: ["fips-205"],
    },
    {
      id: "comparison",
      text: "ML-DSA-44 targets category 2, with a 1312-byte public key and 2420-byte signature.",
      provenance: "standard-defined",
      referenceIds: ["fips-204"],
    },
  ],
  sections: mlDsa44Lesson.sections.map((section) => {
    if (section.id === "learn")
      return {
        ...section,
        activities: [
          {
            type: "learn",
            id: "stateless-signing",
            title: "Stateless hash-based signing",
            markdown:
              "SLH-DSA builds signatures from hash functions and trees, while ML-DSA uses module lattices. Stateless means the signer does not need to track a persistent per-signature index. The signing key still requires protection. Compare the two examples below to see how small public keys can coexist with large signatures.",
            claimIds: ["parameters", "comparison"],
          },
        ],
      };
    if (section.id === "inspect")
      return {
        ...section,
        activities: [
          {
            id: "evidence",
            title: "Public artifact lengths",
            type: "inspect",
            artifactLabels: ["Public key length", "Signature length"],
            guidance:
              "Compare the observed byte lengths with FIPS 205. The provider uses SLH-DSA-SHA2-128f.",
          },
        ],
      };
    if (section.id === "check")
      return {
        ...section,
        activities: [
          {
            id: "state",
            title: "Signing state",
            type: "check",
            prompt: "What does stateless mean here?",
            correctChoiceId: "no-index",
            choices: [
              {
                id: "no-index",
                label: "No persistent per-signature index",
                explanation:
                  "Signing does not need an externally managed counter. Private key protection still matters.",
              },
              {
                id: "no-key",
                label: "No private key needs protection",
                explanation:
                  "Anyone with the private key can sign, so it still needs protection.",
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
            title: "Lattice intuition",
            type: "continue",
            nextLessonId: "lattice-intuition",
            rationale:
              "Compare the underlying ideas in hash-based and lattice-based constructions.",
          },
        ],
      };
    return section;
  }),
});
