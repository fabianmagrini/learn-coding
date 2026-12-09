import { useId } from "react";
import { Link } from "react-router-dom";
import { resolveLessonRoute } from "../domain/algorithmCatalogue";
import type { Lesson } from "../learning/schema";

type Activity = Lesson["sections"][number]["activities"][number];
type Reference = Lesson["references"][number];

export function LessonReferenceLink({ reference }: { reference: Reference }) {
  return <a href={reference.url}>{reference.title}</a>;
}

export function LessonRecommendations({
  lesson,
  activity,
}: {
  lesson: Lesson;
  activity: Extract<Activity, { type: "continue" }>;
}) {
  const heading = useId();
  const next = resolveLessonRoute(activity.nextLessonId);
  const related = lesson.prerequisites.flatMap((item) => {
    const to =
      item.refresherLessonId && resolveLessonRoute(item.refresherLessonId);
    return to ? [{ ...item, to }] : [];
  });

  return (
    <div className="lesson-stack">
      <section className="references" aria-labelledby={heading}>
        <h3 id={heading}>Recommended next lesson</h3>
        {next ? (
          <Link to={next}>{activity.title}</Link>
        ) : (
          <p>{activity.title}</p>
        )}
        <p>{activity.rationale}</p>
        {related.length > 0 && (
          <>
            <h4>Related concepts</h4>
            <ul>
              {related.map(({ id, label, to }) => (
                <li key={id}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
      <section className="references" aria-labelledby={`${heading}-references`}>
        <h3 id={`${heading}-references`}>Primary references</h3>
        <ul>
          {lesson.references.map((reference) => (
            <li key={reference.id}>
              {reference.publisher}
              <LessonReferenceLink reference={reference} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
