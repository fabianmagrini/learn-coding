import type { ReactNode } from "react";
import type {
  LessonActivity,
  LessonProgress,
  ProvenanceKind,
} from "../learning/schema";

export type Choice = readonly [id: string, label: string];

export function ChoiceActivity({
  name,
  prompt,
  choices,
  selected,
  onSelect,
  feedback,
}: Readonly<{
  name: string;
  prompt: string;
  choices: readonly Choice[];
  selected?: string;
  onSelect: (id: string) => void;
  feedback?: ReactNode;
}>) {
  return (
    <fieldset className="choice-group">
      <legend>{prompt}</legend>
      {choices.map(([id, label]) => (
        <label key={id}>
          <input
            type="radio"
            name={name}
            checked={selected === id}
            onChange={() => onSelect(id)}
          />{" "}
          {label}
        </label>
      ))}
      {selected && feedback}
    </fieldset>
  );
}

export function KnowledgeCheck({
  questions,
  progress,
  onAnswer,
}: Readonly<{
  questions: ReadonlyArray<{
    id: string;
    prompt: string;
    answer: string;
    choices: readonly Choice[];
    explanation: string;
  }>;
  progress: LessonProgress;
  onAnswer: (question: string, choice: string, answer: string) => void;
}>) {
  const correct = questions.filter(
    (question) => progress.knowledgeChecks[question.id]?.correct,
  ).length;
  return (
    <div className="lesson-stack">
      <p aria-live="polite">
        {correct} / {questions.length} correct
      </p>
      {questions.map((question, index) => {
        const response = progress.knowledgeChecks[question.id];
        return (
          <div className="knowledge-check" key={question.id}>
            <ChoiceActivity
              name={question.id}
              prompt={`${index + 1}. ${question.prompt}`}
              choices={question.choices}
              selected={response?.choiceId}
              onSelect={(choice) =>
                onAnswer(question.id, choice, question.answer)
              }
              feedback={
                response && (
                  <p className={response.correct ? "correct" : "incorrect"}>
                    {response.correct ? "Correct. " : "Not yet. "}
                    {question.explanation}
                  </p>
                )
              }
            />
          </div>
        );
      })}
    </div>
  );
}

export function ProvenanceLabel({ kind }: { kind: ProvenanceKind }) {
  return (
    <span className="provenance" aria-label={`Claim provenance: ${kind}`}>
      {kind}
    </span>
  );
}

type FailureClass = Extract<
  LessonActivity,
  { type: "challenge" }
>["failureClass"];

export function ChallengeActivity({
  instructions,
  actionLabel,
  onRun,
  waiting,
  options,
  outcome,
  resetGuidance,
}: Readonly<{
  instructions: string;
  actionLabel: string;
  onRun: () => void;
  waiting?: string;
  options?: {
    cases: readonly { id: string; title: string; kind: FailureClass }[];
    selected: string;
    onSelect: (id: string) => void;
  };
  outcome?: { text: string; kind?: FailureClass };
  resetGuidance?: string;
}>) {
  return (
    <div className="lesson-stack">
      <p className="lesson-lead">{instructions}</p>
      {options && (
        <div
          className="challenge-list"
          role="group"
          aria-label="Challenge scenarios"
        >
          {options.cases.map(({ id, title, kind }) => (
            <button
              key={id}
              className={options.selected === id ? "active" : ""}
              aria-pressed={options.selected === id}
              onClick={() => options.onSelect(id)}
            >
              <span>{kind}</span>
              <strong>{title}</strong>
            </button>
          ))}
        </div>
      )}
      <div>
        <button className="primary" disabled={Boolean(waiting)} onClick={onRun}>
          {actionLabel}
        </button>
      </div>
      {waiting && <p>{waiting}</p>}
      {outcome?.kind ? (
        <div className="feedback correct" role="status">
          <strong>{outcome.kind.toUpperCase()} FAILURE</strong>
          <p>{outcome.text}</p>
          {resetGuidance && (
            <p>
              <b>Reset:</b> {resetGuidance}
            </p>
          )}
        </div>
      ) : (
        <>
          {outcome && <p role="status">{outcome.text}</p>}
          {resetGuidance && <p>{resetGuidance}</p>}
        </>
      )}
    </div>
  );
}

export function GlossaryTerm({
  term,
  children,
}: Readonly<{ term: string; children: ReactNode }>) {
  return (
    <details className="glossary-term">
      <summary>{term}</summary>
      <div>{children}</div>
    </details>
  );
}

export function NextLesson({
  title,
  rationale,
}: Readonly<{ title: string; rationale: string }>) {
  return (
    <section aria-labelledby="next-lesson-title">
      <h3 id="next-lesson-title">Continue: {title}</h3>
      <p>{rationale}</p>
    </section>
  );
}
