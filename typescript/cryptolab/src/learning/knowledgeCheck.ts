import type { LessonActivity, LessonProgress } from "./schema";

export type CheckQuestion = Extract<LessonActivity, { type: "check" }>;
export type KnowledgeAnswers = LessonProgress["knowledgeChecks"];

export function recordKnowledgeAnswer(
  answers: KnowledgeAnswers,
  question: CheckQuestion,
  choiceId: string,
): KnowledgeAnswers {
  if (!question.choices.some(({ id }) => id === choiceId)) return answers;
  return {
    ...answers,
    [question.id]: {
      choiceId,
      correct: choiceId === question.correctChoiceId,
      attempts: (answers[question.id]?.attempts ?? 0) + 1,
    },
  };
}

export function countCorrectAnswers(
  questions: readonly CheckQuestion[],
  answers: KnowledgeAnswers,
) {
  return questions.filter(
    (question) => answers[question.id]?.choiceId === question.correctChoiceId,
  ).length;
}
