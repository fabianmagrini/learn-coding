import { useState } from "react";
import "./TeamChallenge.css";

const prompts = [
  { label: "Proposed decision", hint: "What should happen to the pilot now?" },
  {
    label: "Supporting evidence",
    hint: "What did you observe, and what is still uncertain?",
  },
  {
    label: "Revisit condition",
    hint: "What observation would change your decision, and who will check?",
  },
];

export function TeamChallenge() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const complete = prompts.every(({ label }) => answers[label]?.trim());
  const record = [
    "Crypto Storm team decision",
    ...prompts.map(({ label }) => `${label}\n${answers[label]?.trim() ?? ""}`),
  ].join("\n\n");

  return (
    <section
      className="panel lesson-stack team-challenge"
      aria-labelledby="storm-team-challenge"
    >
      <h3 id="storm-team-challenge">Crypto Storm team challenge</h3>
      <p>
        New simulated evidence arrives during the limited pilot. Decide whether
        to continue at the current scope, pause new traffic while investigating,
        or use the approved recovery configuration.
      </p>
      <ul>
        <li>Connection checks pass for the clients included in the pilot.</li>
        <li>
          Two historical reads time out. The retry succeeds, and the cause is
          still unknown.
        </li>
        <li>
          A partner whose traffic is outside the pilot has yet to complete
          compatibility testing.
        </li>
      </ul>
      <p>
        Compare options as a group and record one decision. Use the fictional
        evidence. Your draft stays on this page until you download it or leave.
        Resetting Crypto Storm also clears it.
      </p>
      {prompts.map(({ label, hint }, index) => {
        const fieldId = `storm-team-answer-${index}`;
        const hintId = `${fieldId}-hint`;
        return (
          <div className="team-challenge-field" key={label}>
            <label htmlFor={fieldId}>
              <strong>{label}</strong>
            </label>
            <span id={hintId}>{hint}</span>
            <textarea
              id={fieldId}
              aria-describedby={hintId}
              value={answers[label] ?? ""}
              rows={3}
              maxLength={1000}
              onChange={(event) =>
                setAnswers({ ...answers, [label]: event.target.value })
              }
            />
          </div>
        );
      })}
      <div className="hybrid-refresher-links">
        {complete ? (
          <a
            download="crypto-storm-team-decision.txt"
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(record)}`}
          >
            Download team decision
          </a>
        ) : (
          <p>Complete all three fields to download the team decision.</p>
        )}
      </div>
    </section>
  );
}
