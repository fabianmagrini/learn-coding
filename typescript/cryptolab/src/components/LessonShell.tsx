import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useId, type ReactNode } from "react";
import { depthLevels, type Lesson } from "../learning/schema";

type LessonShellProps = Readonly<{
  lesson: Lesson;
  anchorId?: string;
  sectionIndex: number;
  completedSectionIds: readonly string[];
  depth: (typeof depthLevels)[number];
  onDepthChange: (depth: LessonShellProps["depth"]) => void;
  onNavigate: (index: number) => void;
  onComplete: () => void;
  onReset: () => void;
  children: ReactNode;
}>;

export function LessonShell({
  lesson,
  anchorId,
  sectionIndex,
  completedSectionIds,
  depth,
  onDepthChange,
  onNavigate,
  onComplete,
  onReset,
  children,
}: LessonShellProps) {
  const section = lesson.sections[sectionIndex];
  const titleId = useId();
  const sectionTitleId = useId();
  const percent = Math.round(
    (completedSectionIds.length / lesson.sections.length) * 100,
  );

  return (
    <section className="lesson" id={anchorId} aria-labelledby={titleId}>
      <header className="lesson-hero">
        <div>
          <span className="eyebrow">
            GUIDED LESSON · {lesson.estimatedMinutes} MIN
          </span>
          <h2 id={titleId}>{lesson.title}</h2>
          <p>{lesson.summary}</p>
        </div>
        <button className="ghost" onClick={onReset}>
          <RotateCcw size={15} /> Reset progress
        </button>
      </header>
      <div
        className="lesson-progress"
        aria-label={`${percent}% lesson complete`}
      >
        <div>
          <span style={{ width: `${percent}%` }} />
        </div>
        <strong>{percent}% complete</strong>
      </div>
      <nav className="lesson-sections" aria-label="Lesson sections">
        {lesson.sections.map((item, index) => (
          <button
            key={item.id}
            className={index === sectionIndex ? "active" : ""}
            aria-current={index === sectionIndex ? "step" : undefined}
            onClick={() => onNavigate(index)}
          >
            <span>
              {completedSectionIds.includes(item.id) ? "✓" : index + 1}
            </span>
            {item.title}
          </button>
        ))}
      </nav>
      <div className="lesson-depth" aria-label="Explanation depth">
        <span>Depth</span>
        {depthLevels.map((item) => (
          <button
            key={item}
            className={depth === item ? "active" : ""}
            aria-pressed={depth === item}
            onClick={() => onDepthChange(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <article
        className="lesson-content panel"
        aria-labelledby={sectionTitleId}
      >
        <span className="eyebrow">
          SECTION {sectionIndex + 1} OF {lesson.sections.length}
        </span>
        <h2 id={sectionTitleId}>{section.title}</h2>
        {children}
      </article>
      <div className="lesson-navigation">
        <button
          className="ghost"
          disabled={sectionIndex === 0}
          onClick={() => onNavigate(sectionIndex - 1)}
        >
          <ArrowLeft size={15} /> Previous
        </button>
        <button
          className="primary"
          disabled={
            sectionIndex === lesson.sections.length - 1 &&
            completedSectionIds.includes(section.id)
          }
          onClick={onComplete}
        >
          {sectionIndex === lesson.sections.length - 1
            ? "Mark lesson section complete"
            : "Mark complete & continue"}{" "}
          <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}
