import { lessonProgressSchema, type LessonProgress } from "./schema";

export const LESSON_PROGRESS_KEY = "cryptolab.lesson-progress.v1";

export function createLessonProgress(
  lessonId: string,
  firstSectionId: string,
  now = new Date(),
): LessonProgress {
  return {
    schemaVersion: 1,
    lessonId,
    currentSectionId: firstSectionId,
    completedActivityIds: [],
    predictions: {},
    knowledgeChecks: {},
    updatedAt: now.toISOString(),
  };
}

export function readLessonProgress(
  serialized: string | null,
  lessonId: string,
): LessonProgress | undefined {
  if (!serialized) return undefined;
  try {
    const parsed = lessonProgressSchema.safeParse(JSON.parse(serialized));
    return parsed.success && parsed.data.lessonId === lessonId
      ? parsed.data
      : undefined;
  } catch {
    return undefined;
  }
}

export function serializeLessonProgress(progress: LessonProgress): string {
  return JSON.stringify(lessonProgressSchema.parse(progress));
}
