import { expect, it } from "vitest";
import { resolveLessonRoute } from "../domain/algorithmCatalogue";
import type { Lesson } from "./schema";

const modules = import.meta.glob<Record<string, Lesson>>("./*Lesson.ts", {
  eager: true,
});
const lessons = Object.values(modules).flatMap((module) =>
  Object.values(module),
);

it("discovers the shipped lesson definitions", () => {
  expect(lessons.length).toBeGreaterThan(0);
});

it.each(lessons)("resolves authored destinations for $id", (lesson) => {
  for (const section of lesson.sections) {
    for (const activity of section.activities) {
      if (activity.type === "continue") {
        expect(
          resolveLessonRoute(activity.nextLessonId),
          `${lesson.id} activity ${activity.id} links to ${activity.nextLessonId}`,
        ).toBeDefined();
      }
    }
  }

  for (const { id, refresherLessonId } of lesson.prerequisites) {
    if (refresherLessonId) {
      expect(
        resolveLessonRoute(refresherLessonId),
        `${lesson.id} prerequisite ${id} links to ${refresherLessonId}`,
      ).toBeDefined();
    }
  }
});
