import { useEffect, useState } from "react";
import { searchAlgorithms } from "../../domain/algorithmCatalogue";
import { aesGcmLesson } from "../../learning/aesGcmLesson";
import { ecdsaLesson } from "../../learning/ecdsaLesson";
import { hkdfLesson } from "../../learning/hkdfLesson";
import { hmacLesson } from "../../learning/hmacLesson";
import {
  mlDsa44Lesson,
  mlDsa65Lesson,
  mlDsa87Lesson,
} from "../../learning/mlDsa44Lesson";
import { mlKemLesson } from "../../learning/mlKemLesson";
import { createLessonProgressStore } from "../../learning/progress";
import { summarizeLessonSections } from "../../learning/progressSummary";
import { rsaLesson } from "../../learning/rsaLesson";
import { sha256Lesson } from "../../learning/sha256Lesson";
import { slhDsaLesson } from "../../learning/slhDsaLesson";
import { x25519Lesson } from "../../learning/x25519Lesson";

const lessons = [
  sha256Lesson,
  hmacLesson,
  hkdfLesson,
  aesGcmLesson,
  ecdsaLesson,
  x25519Lesson,
  rsaLesson,
  mlKemLesson,
  mlDsa44Lesson,
  mlDsa65Lesson,
  mlDsa87Lesson,
  slhDsaLesson,
];
const links = new Map(
  searchAlgorithms("").map(({ lessonId, href }) => [lessonId, href]),
);
const store = createLessonProgressStore({
  getItem: (key) => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value),
  removeItem: (key) => window.localStorage.removeItem(key),
});

function readRows() {
  return lessons.flatMap((lesson) => {
    const progress = store.load(lesson.id);
    return progress
      ? [{ lesson, ...summarizeLessonSections(lesson, progress) }]
      : [];
  });
}

export function LessonProgressSummary() {
  const [rows, setRows] = useState(readRows);
  useEffect(() => {
    const refresh = () => setRows(readRows());
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  const completed = rows.filter(
    ({ completedSections, totalSections }) =>
      completedSections === totalSections,
  ).length;

  return (
    <section aria-labelledby="guided-lesson-progress">
      <h3 id="guided-lesson-progress">Guided lesson progress</h3>
      <p>
        {completed} of {lessons.length} guided lessons complete.
      </p>
      {rows.length ? (
        <ul>
          {rows.map(({ lesson, completedSections, totalSections }) => (
            <li key={lesson.id}>
              <a href={links.get(lesson.id)}>Open {lesson.title}</a> ·{" "}
              {completedSections} of {totalSections} sections complete ·{" "}
              {lesson.estimatedMinutes} min total
            </li>
          ))}
        </ul>
      ) : (
        <p>Start a guided lesson to see saved progress here.</p>
      )}
    </section>
  );
}
