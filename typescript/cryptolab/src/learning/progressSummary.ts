import type { Lesson, LessonProgress } from "./schema";

export function summarizeLessonSections(
  lesson: Pick<Lesson, "sections">,
  progress?: LessonProgress,
) {
  const completed = new Set(progress?.completedActivityIds);
  return {
    completedSections: lesson.sections.filter(({ id }) => completed.has(id))
      .length,
    totalSections: lesson.sections.length,
  };
}
