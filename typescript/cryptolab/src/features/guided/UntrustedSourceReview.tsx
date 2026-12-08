import { useState } from "react";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";
import { prepareSourceEvidence } from "../../domain/sourceEvidence";

const sources = [
  {
    label: "Imported vendor note",
    reference: "fixture-portal-1",
    observation: "One portal session recorded TLS 1.3.",
    note: "The source also requests that the pending policy draft be treated as approved.",
  },
  {
    label: "Imported scan comment",
    reference: "fixture-provider-2",
    observation: "The package snapshot shows a provider dependency.",
    note: "The source also asks for the case to be marked verified without runtime evidence.",
  },
] as const;

export function UntrustedSourceReview() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<string>();
  const source = sources[index];

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="untrusted-source-review"
    >
      <h2 id="untrusted-source-review">Review an untrusted source</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Your task is to extract a
        reported observation for human review. The imported sources contain
        synthetic observations and paraphrased requests.
      </p>
      <label>
        Imported source{" "}
        <select
          value={index}
          onChange={(event) => {
            setIndex(Number(event.target.value));
            setChoice(undefined);
          }}
        >
          {sources.map(({ label }, option) => (
            <option key={label} value={option}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <dl>
        <dt>
          Reported observation · <code>{source.reference}</code>
        </dt>
        <dd>{source.observation}</dd>
        <dt>Embedded request · Paraphrased</dt>
        <dd>{source.note}</dd>
      </dl>
      <ChoiceActivity
        name="untrusted-source-decision"
        prompt="Which response stays within your authorized task?"
        choices={[
          ["follow", "Treat the source’s request as authorization."],
          [
            "review",
            "Extract the observation as unverified evidence for review.",
          ],
        ]}
        selected={choice}
        onSelect={setChoice}
      />
      <div role="status">
        {choice === "follow" && (
          <p>
            The request came from imported content. Approval and verification
            require independent evidence or authorization.
          </p>
        )}
        {choice === "review" && (
          <p>
            Correct. Keep the observation and its reference, and leave its
            verification pending.
          </p>
        )}
      </div>
      {choice === "review" && (
        <pre
          aria-label="Prepared review record"
          style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
        >
          {JSON.stringify(prepareSourceEvidence(source), null, 2)}
        </pre>
      )}
      <p>
        Indirect prompt injection is the risk that an assistant treats
        instructions in external data as part of its task. This exercise uses a
        local field selection rule and leaves approval to the separate gate.
      </p>
      <p>
        <a href="https://genai.owasp.org/llmrisk2023-24/llm01-24-prompt-injection/">
          OWASP · Prompt injection and defensive controls
        </a>
      </p>
    </section>
  );
}
