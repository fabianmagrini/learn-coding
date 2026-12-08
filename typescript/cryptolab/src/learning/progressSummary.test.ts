import { expect, it } from "vitest";
import { createLessonProgress } from "./progress";
import { summarizeLessonSections } from "./progressSummary";

it("counts distinct, current section IDs and ignores obsolete IDs", () => {
  const lesson = {
    sections: [
      { id: "learn", title: "Learn", activities: [] },
      { id: "check", title: "Check", activities: [] },
    ],
  };
  const progress = createLessonProgress("example", "learn");
  const completedActivityIds = ["learn", "learn", "retired"];
  expect(
    summarizeLessonSections(lesson, { ...progress, completedActivityIds }),
  ).toEqual({
    completedSections: 1,
    totalSections: 2,
  });
  expect(summarizeLessonSections(lesson)).toEqual({
    completedSections: 0,
    totalSections: 2,
  });
});
