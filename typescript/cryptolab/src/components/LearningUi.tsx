import type { ReactNode } from "react";
import type {
  LessonActivity,
  LessonProgress,
  ProvenanceKind,
} from "../learning/schema";

import {
  countCorrectAnswers,
  recordKnowledgeAnswer,
  type CheckQuestion,
  type KnowledgeAnswers,
} from "../learning/knowledgeCheck";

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
  answers,
  onChange,
  showScore = true,
}: Readonly<{
  questions: readonly CheckQuestion[];
  answers: KnowledgeAnswers;
  onChange: (answers: KnowledgeAnswers) => void;
  showScore?: boolean;
}>) {
  return (
    <div className="lesson-stack">
      {showScore && (
        <p aria-live="polite">
          {countCorrectAnswers(questions, answers)} / {questions.length} correct
        </p>
      )}
      {questions.map((question, index) => {
        const selected = answers[question.id]?.choiceId;
        const choice = question.choices.find(({ id }) => id === selected);
        const correct = selected === question.correctChoiceId;
        return (
          <div className="knowledge-check" key={question.id}>
            <ChoiceActivity
              name={question.id}
              prompt={
                showScore ? `${index + 1}. ${question.prompt}` : question.prompt
              }
              choices={question.choices.map(({ id, label }) => [id, label])}
              selected={selected}
              onSelect={(choiceId) =>
                onChange(recordKnowledgeAnswer(answers, question, choiceId))
              }
              feedback={
                choice && (
                  <p
                    role="status"
                    className={correct ? "correct" : "incorrect"}
                  >
                    {correct ? "Correct. " : "Try again. "}
                    {choice.explanation}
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
