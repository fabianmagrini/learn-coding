import { expect, it } from "vitest";
import {
  countCorrectAnswers,
  recordKnowledgeAnswer,
  type CheckQuestion,
} from "./knowledgeCheck";

const question: CheckQuestion = {
  id: "check-purpose",
  type: "check",
  depth: "quick",
  title: "Purpose",
  prompt: "Which answer fits?",
  correctChoiceId: "right",
  choices: [
    { id: "right", label: "Right", explanation: "Matches." },
    { id: "wrong", label: "Wrong", explanation: "Differs." },
  ],
};

it("records attempts and ignores undefined choices without changing saved answers", () => {
  const initial = {};
  expect(recordKnowledgeAnswer(initial, question, "unlisted")).toBe(initial);
  const first = recordKnowledgeAnswer(initial, question, "wrong");
  const second = recordKnowledgeAnswer(first, question, "right");
  expect(first[question.id]).toEqual({
    choiceId: "wrong",
    correct: false,
    attempts: 1,
  });
  expect(second[question.id]).toEqual({
    choiceId: "right",
    correct: true,
    attempts: 2,
  });
  expect(countCorrectAnswers([question], initial)).toBe(0);
  expect(countCorrectAnswers([question], first)).toBe(0);
  expect(countCorrectAnswers([question], second)).toBe(1);
});
