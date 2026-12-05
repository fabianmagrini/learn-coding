import { describe, expect, it } from "vitest";
import { lessonProgressSchema, lessonSchema } from "./schema";

const validLesson = {
  schemaVersion: 1,
  id: "ml-kem-foundations",
  title: "Understanding ML-KEM",
  summary: "Learn how a KEM establishes shared key material.",
  audience: ["Software engineers"],
  prerequisites: [{ id: "public-keys", label: "Public and private keys" }],
  objectives: [{ id: "explain-kem", text: "Explain the purpose of a KEM." }],
  estimatedMinutes: 45,
  misconceptions: ["A KEM encrypts application messages."],
  references: [
    {
      id: "fips-203",
      title: "FIPS 203",
      url: "https://doi.org/10.6028/NIST.FIPS.203",
      publisher: "NIST",
      section: "7",
      accessedOn: "2026-12-06",
      primary: true,
    },
  ],
  claims: [
    {
      id: "ciphertext-size",
      text: "ML-KEM-768 ciphertexts contain 1,088 bytes.",
      provenance: "standard-defined",
      referenceIds: ["fips-203"],
    },
  ],
  sections: [
    {
      id: "learn-kem",
      title: "What is a KEM?",
      activities: [
        {
          id: "kem-explanation",
          type: "learn",
          title: "KEM purpose",
          markdown: "A KEM establishes shared key material.",
          claimIds: ["ciphertext-size"],
        },
        {
          id: "kem-prediction",
          type: "predict",
          title: "Predict the public artifact",
          prompt: "What can cross the channel?",
          choices: [
            {
              id: "ciphertext",
              label: "Ciphertext",
              explanation: "The ciphertext is public.",
            },
            {
              id: "secret-key",
              label: "Secret key",
              explanation: "The secret key stays private.",
            },
          ],
          correctChoiceId: "ciphertext",
        },
      ],
    },
  ],
  reviewedOn: "2026-12-06",
} as const;

describe("lesson schema", () => {
  it("accepts a referenced, structured lesson", () => {
    expect(lessonSchema.parse(validLesson).id).toBe("ml-kem-foundations");
  });

  it("rejects standard claims without a primary reference", () => {
    const invalid = structuredClone(validLesson) as any;
    invalid.claims[0].referenceIds = [];
    expect(() => lessonSchema.parse(invalid)).toThrow(/requires a reference/);
  });

  it("rejects standard claims that cite only a secondary reference", () => {
    const invalid = structuredClone(validLesson) as any;
    invalid.references[0].primary = false;
    expect(() => lessonSchema.parse(invalid)).toThrow(/primary reference/);
  });

  it("rejects measured claims without provider and environment context", () => {
    const invalid = structuredClone(validLesson) as any;
    invalid.claims[0] = {
      ...invalid.claims[0],
      provenance: "measured",
      referenceIds: [],
    };
    expect(() => lessonSchema.parse(invalid)).toThrow(
      /provider and environment/,
    );
  });

  it("rejects references and claims that are not declared", () => {
    const unknownReference = structuredClone(validLesson) as any;
    unknownReference.claims[0].referenceIds = ["missing-reference"];
    expect(() => lessonSchema.parse(unknownReference)).toThrow(
      /Unknown reference/,
    );

    const unknownClaim = structuredClone(validLesson) as any;
    unknownClaim.sections[0].activities[0].claimIds = ["missing-claim"];
    expect(() => lessonSchema.parse(unknownClaim)).toThrow(/Unknown claim/);
  });

  it("rejects a correct choice that is not offered", () => {
    const invalid = structuredClone(validLesson) as any;
    invalid.sections[0].activities[1].correctChoiceId = "missing";
    expect(() => lessonSchema.parse(invalid)).toThrow(/must exist/);
  });

  it("rejects duplicate content and activity IDs", () => {
    const duplicateContent = structuredClone(validLesson) as any;
    duplicateContent.objectives.push(duplicateContent.objectives[0]);
    expect(() => lessonSchema.parse(duplicateContent)).toThrow(/Duplicate ID/);

    const duplicateActivity = structuredClone(validLesson) as any;
    duplicateActivity.sections[0].activities[1].id = "kem-explanation";
    expect(() => lessonSchema.parse(duplicateActivity)).toThrow(/Activity IDs/);
  });

  it("validates versioned local progress without lesson content or artifacts", () => {
    expect(
      lessonProgressSchema.parse({
        schemaVersion: 1,
        lessonId: "ml-kem-foundations",
        currentSectionId: "learn-kem",
        completedActivityIds: [],
        predictions: {},
        knowledgeChecks: {},
        updatedAt: "2026-12-06T00:00:00.000Z",
      }),
    ).toBeDefined();
  });
});
