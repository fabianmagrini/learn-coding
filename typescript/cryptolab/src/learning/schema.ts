import { z } from "zod";

export const provenanceKinds = [
  "standard-defined",
  "measured",
  "derived",
  "illustrative",
  "hypothetical",
] as const;
export const depthLevels = [
  "quick",
  "engineering",
  "mathematical",
  "enterprise",
] as const;

const id = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a stable kebab-case ID");
const nonEmpty = z.string().trim().min(1);

export const referenceSchema = z.object({
  id,
  title: nonEmpty,
  url: z.url(),
  publisher: nonEmpty,
  section: z.string().trim().optional(),
  accessedOn: z.iso.date(),
  primary: z.boolean(),
});

export const claimSchema = z
  .object({
    id,
    text: nonEmpty,
    provenance: z.enum(provenanceKinds),
    referenceIds: z.array(id).default([]),
    measurementContext: z.string().trim().min(1).optional(),
  })
  .superRefine((claim, context) => {
    if (
      ["standard-defined", "derived"].includes(claim.provenance) &&
      claim.referenceIds.length === 0
    )
      context.addIssue({
        code: "custom",
        path: ["referenceIds"],
        message: "This provenance requires a reference",
      });
    if (claim.provenance === "measured" && !claim.measurementContext)
      context.addIssue({
        code: "custom",
        path: ["measurementContext"],
        message: "Measured claims require provider and environment context",
      });
  });

const choiceSchema = z.object({ id, label: nonEmpty, explanation: nonEmpty });
const baseActivity = z.object({
  id,
  title: nonEmpty,
  depth: z.enum(depthLevels).default("quick"),
});

export const activitySchema = z.discriminatedUnion("type", [
  baseActivity.extend({
    type: z.literal("learn"),
    markdown: nonEmpty,
    claimIds: z.array(id).default([]),
  }),
  baseActivity.extend({
    type: z.literal("predict"),
    prompt: nonEmpty,
    choices: z.array(choiceSchema).min(2),
    correctChoiceId: id,
  }),
  baseActivity.extend({
    type: z.literal("run"),
    experimentType: z.enum([
      "aead",
      "signature",
      "kem",
      "sha-256",
      "hmac",
      "hkdf",
      "x25519",
      "rsa",
    ]),
    instructions: nonEmpty,
  }),
  baseActivity.extend({
    type: z.literal("inspect"),
    artifactLabels: z.array(nonEmpty).min(1),
    guidance: nonEmpty,
  }),
  baseActivity.extend({
    type: z.literal("challenge"),
    instructions: nonEmpty,
    failureClass: z.enum(["mathematical", "protocol", "policy"]),
    resetGuidance: nonEmpty,
  }),
  baseActivity.extend({
    type: z.literal("check"),
    prompt: nonEmpty,
    choices: z.array(choiceSchema).min(2),
    correctChoiceId: id,
  }),
  baseActivity.extend({
    type: z.literal("continue"),
    nextLessonId: id,
    rationale: nonEmpty,
  }),
]);

export const lessonSchema = z
  .object({
    schemaVersion: z.literal(1),
    id,
    title: nonEmpty,
    summary: nonEmpty,
    audience: z.array(nonEmpty).min(1),
    prerequisites: z.array(
      z.object({ id, label: nonEmpty, refresherLessonId: id.optional() }),
    ),
    objectives: z.array(z.object({ id, text: nonEmpty })).min(1),
    estimatedMinutes: z.number().int().positive().max(480),
    misconceptions: z.array(nonEmpty),
    references: z.array(referenceSchema),
    claims: z.array(claimSchema),
    sections: z
      .array(
        z.object({
          id,
          title: nonEmpty,
          activities: z.array(activitySchema).min(1),
        }),
      )
      .min(1),
    reviewedOn: z.iso.date(),
  })
  .superRefine((lesson, context) => {
    unique(
      [lesson.references, lesson.claims, lesson.sections, lesson.objectives],
      context,
    );
    const references = new Map(
      lesson.references.map((reference) => [reference.id, reference]),
    );
    const claimIds = new Set(lesson.claims.map((claim) => claim.id));
    lesson.claims.forEach((claim, index) =>
      claim.referenceIds.forEach((referenceId) => {
        const reference = references.get(referenceId);
        if (!reference)
          context.addIssue({
            code: "custom",
            path: ["claims", index, "referenceIds"],
            message: `Unknown reference: ${referenceId}`,
          });
        else if (claim.provenance === "standard-defined" && !reference.primary)
          context.addIssue({
            code: "custom",
            path: ["claims", index, "referenceIds"],
            message: "Standard-defined claims require a primary reference",
          });
      }),
    );
    const activityIds = new Set<string>();
    lesson.sections.forEach((section, sectionIndex) =>
      section.activities.forEach((activity, activityIndex) => {
        const path = ["sections", sectionIndex, "activities", activityIndex];
        if (activityIds.has(activity.id))
          context.addIssue({
            code: "custom",
            path: [...path, "id"],
            message: "Activity IDs must be unique across the lesson",
          });
        activityIds.add(activity.id);

        if (activity.type === "learn") {
          activity.claimIds.forEach((claimId) => {
            if (!claimIds.has(claimId))
              context.addIssue({
                code: "custom",
                path: [...path, "claimIds"],
                message: `Unknown claim: ${claimId}`,
              });
          });
        }

        if (activity.type === "predict" || activity.type === "check") {
          unique([activity.choices], context);
          if (
            !activity.choices.some(
              (choice) => choice.id === activity.correctChoiceId,
            )
          )
            context.addIssue({
              code: "custom",
              path: [...path, "correctChoiceId"],
              message: "Correct choice must exist in choices",
            });
        }
      }),
    );
  });

function unique(
  groups: Array<Array<{ id: string }>>,
  context: z.RefinementCtx,
) {
  groups.forEach((group) => {
    const seen = new Set<string>();
    group.forEach((item) => {
      if (seen.has(item.id))
        context.addIssue({
          code: "custom",
          message: `Duplicate ID: ${item.id}`,
        });
      seen.add(item.id);
    });
  });
}

export const lessonProgressSchema = z.object({
  schemaVersion: z.literal(1),
  lessonId: id,
  currentSectionId: id,
  completedActivityIds: z.array(id),
  predictions: z.record(id, id),
  knowledgeChecks: z.record(
    id,
    z.object({
      choiceId: id,
      correct: z.boolean(),
      attempts: z.number().int().positive(),
    }),
  ),
  updatedAt: z.iso.datetime(),
});

export type Lesson = z.infer<typeof lessonSchema>;
export type LessonActivity = z.infer<typeof activitySchema>;
export type LessonProgress = z.infer<typeof lessonProgressSchema>;
export type ProvenanceKind = (typeof provenanceKinds)[number];
