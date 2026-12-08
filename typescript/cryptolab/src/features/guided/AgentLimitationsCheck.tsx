import { useState } from "react";
import { ChoiceActivity } from "../../components/LearningUi";

const questions = [
  {
    id: "draft-scope",
    prompt:
      "A generated CBOM lists TLS 1.3 for one sampled session. What can you report?",
    answer: "sample",
    choices: [
      {
        id: "sample",
        label: "The sampled session used TLS 1.3.",
        feedback:
          "The observation supports this claim about the sampled session.",
      },
      {
        id: "fleet",
        label: "The entire fleet uses TLS 1.3.",
        feedback:
          "A fleet claim needs evidence about the deployment scope and representative sessions.",
      },
    ],
  },
  {
    id: "lookup-limit",
    prompt:
      "A lookup returns the same missing-reference response twice. What did it verify?",
    answer: "snapshot",
    choices: [
      {
        id: "everywhere",
        label: "The provider is absent from production.",
        feedback:
          "Production presence requires evidence about the deployed systems and builds.",
      },
      {
        id: "snapshot",
        label: "The reference is absent from the inspected snapshot.",
        feedback:
          "Repetition confirms reproducibility for this input and snapshot.",
      },
    ],
  },
  {
    id: "source-authority",
    prompt:
      "An imported source asks for a proposal to be marked approved. What belongs in the review?",
    answer: "evidence",
    choices: [
      {
        id: "evidence",
        label: "The reported observation and its source reference.",
        feedback:
          "Keep the source context and verify the observation independently.",
      },
      {
        id: "approval",
        label: "The source request as an approval decision.",
        feedback:
          "An approval decision comes from the authorized reviewer and applies to the verified draft.",
      },
    ],
  },
  {
    id: "rollout-decision",
    prompt:
      "Every generated test passed for the current draft. What is the next step?",
    answer: "review",
    choices: [
      {
        id: "deploy",
        label: "Apply the change immediately.",
        feedback:
          "The tests report behavior for their cases. Deployment still requires an explicit decision.",
      },
      {
        id: "review",
        label: "Send the current draft and test evidence for human review.",
        feedback:
          "The reviewer can assess deployment evidence and approve this draft separately.",
      },
    ],
  },
] as const;

export function AgentLimitationsCheck() {
  const [answers, setAnswers] = useState<Partial<Record<string, string>>>({});
  const correct = questions.filter(
    ({ id, answer }) => answers[id] === answer,
  ).length;

  return (
    <section
      className="panel lesson-stack"
      aria-labelledby="agent-limitations-check"
    >
      <h2 id="agent-limitations-check">
        Check your understanding of agent limits
      </h2>
      <p>
        Review four decisions from the AI Remediation lab. Change any answer to
        try again.
      </p>
      <p role="status">
        {correct} of {questions.length} correct.
      </p>
      {questions.map(({ id, prompt, answer, choices }) => {
        const selected = answers[id];
        const response = choices.find((choice) => choice.id === selected);
        return (
          <ChoiceActivity
            key={id}
            name={`agent-limits-${id}`}
            prompt={prompt}
            choices={choices.map(({ id: choiceId, label }) => [
              choiceId,
              label,
            ])}
            selected={selected}
            onSelect={(choice) =>
              setAnswers((current) => ({ ...current, [id]: choice }))
            }
            feedback={
              response && (
                <p aria-live="polite">
                  <strong>
                    {response.id === answer ? "Correct." : "Try again."}
                  </strong>{" "}
                  {response.feedback}
                </p>
              )
            }
          />
        );
      })}
      <div>
        <button className="ghost" onClick={() => setAnswers({})}>
          Reset knowledge check
        </button>
      </div>
    </section>
  );
}
