import { lessonProgressSchema, type LessonProgress } from "./schema";

export const LESSON_PROGRESS_KEY = "cryptolab.lesson-progress.v1";
const PROGRESS_KEY_PREFIX = `${LESSON_PROGRESS_KEY}.`;

type ProgressStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export type LessonProgressStore = Readonly<{
  load: (lessonId: string) => LessonProgress | undefined;
  save: (progress: LessonProgress) => boolean;
  remove: (lessonId: string) => boolean;
  export: (lessonId: string) => string | undefined;
}>;

export function lessonProgressKey(lessonId: string) {
  return `${PROGRESS_KEY_PREFIX}${lessonId}`;
}

export function createLessonProgressStore(
  storage: ProgressStorage,
): LessonProgressStore {
  return {
    load(lessonId) {
      try {
        const current = readLessonProgress(
          storage.getItem(lessonProgressKey(lessonId)),
          lessonId,
        );
        if (current) return current;

        const legacy = readLessonProgress(
          storage.getItem(LESSON_PROGRESS_KEY),
          lessonId,
        );
        if (!legacy) return undefined;
        storage.setItem(
          lessonProgressKey(lessonId),
          serializeLessonProgress(legacy),
        );
        storage.removeItem(LESSON_PROGRESS_KEY);
        return legacy;
      } catch {
        return undefined;
      }
    },
    save(progress) {
      try {
        storage.setItem(
          lessonProgressKey(progress.lessonId),
          serializeLessonProgress(progress),
        );
        return true;
      } catch {
        return false;
      }
    },
    remove(lessonId) {
      try {
        storage.removeItem(lessonProgressKey(lessonId));
        return true;
      } catch {
        return false;
      }
    },
    export(lessonId) {
      const progress = this.load(lessonId);
      return progress ? serializeLessonProgress(progress) : undefined;
    },
  };
}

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
