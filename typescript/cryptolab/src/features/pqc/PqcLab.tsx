import { Check, Clock, Play, Server, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { LessonShell } from "../../components/LessonShell";
import { Pill } from "../../components/LabUi";
import { getKemStep, ML_KEM_768_STEP_COUNT } from "../../domain/kem";
import { mlKemLesson } from "../../learning/mlKemLesson";
import {
  createLessonProgress,
  LESSON_PROGRESS_KEY,
  readLessonProgress,
  serializeLessonProgress,
} from "../../learning/progress";
import type { LessonProgress } from "../../learning/schema";

type Result = Readonly<{
  id: string;
  algorithm: string;
  provider: string;
  status: "passed" | "failed";
  durationMs: number;
  artifacts: ReadonlyArray<{
    label: string;
    value: string;
    byteLength?: number;
  }>;
  assertions: ReadonlyArray<{ label: string; passed: boolean }>;
}>;

const challenges = [
  {
    id: "modified-ciphertext",
    title: "Modify the ciphertext",
    kind: "mathematical",
    result:
      "Implicit rejection derives unrelated key material instead of accepting the original secret.",
  },
  {
    id: "wrong-private-key",
    title: "Use the wrong private key",
    kind: "mathematical",
    result:
      "A different decapsulation key cannot reproduce the encapsulated shared secret.",
  },
  {
    id: "random-ciphertext",
    title: "Supply random ciphertext bytes",
    kind: "mathematical",
    result:
      "Well-sized random input does not establish the sender’s shared secret.",
  },
  {
    id: "encrypt-message",
    title: "Put application data in the ciphertext",
    kind: "protocol",
    result:
      "ML-KEM ciphertext is an encapsulation artifact, not an application-message container.",
  },
  {
    id: "assume-identity",
    title: "Assume the public key identifies Alice",
    kind: "policy",
    result:
      "The surrounding protocol must authenticate ownership of the public key.",
  },
] as const;

const questions = [
  {
    id: "public-artifact",
    prompt: "Which artifact is safe to send publicly?",
    answer: "ciphertext",
    choices: [
      ["ciphertext", "ML-KEM ciphertext"],
      ["private-key", "Private decapsulation key"],
    ],
    explanation:
      "The ciphertext and encapsulation key are public; the private key remains protected.",
  },
  {
    id: "kem-purpose",
    prompt: "What does ML-KEM establish?",
    answer: "key-material",
    choices: [
      ["key-material", "Shared key material"],
      ["message", "An encrypted application message"],
    ],
    explanation:
      "A KEM establishes key material for use by other cryptographic mechanisms.",
  },
  {
    id: "authentication",
    prompt: "Does a matching shared secret authenticate the peer?",
    answer: "no",
    choices: [
      ["no", "No, authentication is separate"],
      ["yes", "Yes, identity is proven"],
    ],
    explanation:
      "The protocol must authenticate public keys and bind identities to the exchange.",
  },
  {
    id: "timing",
    prompt: "What does the displayed duration represent?",
    answer: "local",
    choices: [
      ["local", "One local provider measurement"],
      ["universal", "Universal ML-KEM performance"],
    ],
    explanation:
      "Provider, hardware, runtime, load, and methodology affect performance.",
  },
  {
    id: "tamper",
    prompt: "What should the application do after implicit rejection?",
    answer: "fail-protocol",
    choices: [
      [
        "fail-protocol",
        "Treat confirmation or decryption failure as a protocol failure",
      ],
      ["trust-output", "Trust any derived bytes as the original secret"],
    ],
    explanation:
      "Protocols must confirm key possession or authenticate subsequent traffic; decapsulation output alone is not success.",
  },
] as const;

export function PqcLab() {
  const [progress, setProgress] = useState<LessonProgress>(
    () =>
      readLessonProgress(
        localStorage.getItem(LESSON_PROGRESS_KEY),
        mlKemLesson.id,
      ) ?? createLessonProgress(mlKemLesson.id, mlKemLesson.sections[0].id),
  );
  const [depth, setDepth] = useState<
    "quick" | "engineering" | "mathematical" | "enterprise"
  >("quick");
  const [kemStep, setKemStep] = useState(0);
  const [prerequisites, setPrerequisites] = useState<string[]>([]);
  const [prediction, setPrediction] = useState("");
  const [result, setResult] = useState<Result>();
  const [runStatus, setRunStatus] = useState<"idle" | "running" | "error">(
    "idle",
  );
  const [challengeId, setChallengeId] = useState(challenges[0].id);
  const [challengeRun, setChallengeRun] = useState(false);
  const [noise, setNoise] = useState(3);
  const sectionIndex = Math.max(
    0,
    mlKemLesson.sections.findIndex(
      (section) => section.id === progress.currentSectionId,
    ),
  );

  useEffect(
    () =>
      localStorage.setItem(
        LESSON_PROGRESS_KEY,
        serializeLessonProgress(progress),
      ),
    [progress],
  );

  function updateProgress(update: Partial<LessonProgress>) {
    setProgress((current) => ({
      ...current,
      ...update,
      updatedAt: new Date().toISOString(),
    }));
  }

  function navigate(index: number) {
    const target = mlKemLesson.sections[index];
    if (!target) return;
    const currentId = mlKemLesson.sections[sectionIndex].id;
    updateProgress({
      currentSectionId: target.id,
      completedActivityIds: [
        ...new Set([...progress.completedActivityIds, currentId]),
      ],
    });
  }

  function reset() {
    localStorage.removeItem(LESSON_PROGRESS_KEY);
    setProgress(
      createLessonProgress(mlKemLesson.id, mlKemLesson.sections[0].id),
    );
    setKemStep(0);
    setResult(undefined);
    setPrediction("");
    setChallengeRun(false);
  }

  async function runKem() {
    setRunStatus("running");
    setResult(undefined);
    try {
      const response = await fetch("/api/experiments/kem", { method: "POST" });
      if (!response.ok) throw new Error("Provider failed");
      setResult(await response.json());
      setRunStatus("idle");
    } catch {
      setRunStatus("error");
    }
  }

  function choosePrediction(choice: string) {
    setPrediction(choice);
    updateProgress({
      predictions: { ...progress.predictions, "predict-channel": choice },
    });
  }

  function answer(questionId: string, choiceId: string, answer: string) {
    const previous = progress.knowledgeChecks[questionId];
    updateProgress({
      knowledgeChecks: {
        ...progress.knowledgeChecks,
        [questionId]: {
          choiceId,
          correct: choiceId === answer,
          attempts: (previous?.attempts ?? 0) + 1,
        },
      },
    });
  }

  return (
    <LessonShell
      lesson={mlKemLesson}
      sectionIndex={sectionIndex}
      completedSectionIds={progress.completedActivityIds}
      depth={depth}
      onDepthChange={setDepth}
      onNavigate={navigate}
      onReset={reset}
    >
      {sectionIndex === 0 && (
        <LearnSection
          prerequisites={prerequisites}
          onToggle={(id) =>
            setPrerequisites((current) =>
              current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id],
            )
          }
          depth={depth}
          noise={noise}
          onNoise={setNoise}
        />
      )}
      {sectionIndex === 1 && (
        <PredictionSection
          choice={prediction || progress.predictions["predict-channel"] || ""}
          onChoose={choosePrediction}
        />
      )}
      {sectionIndex === 2 && (
        <RunSection
          step={kemStep}
          onStep={setKemStep}
          status={runStatus}
          onRun={runKem}
          result={result}
        />
      )}
      {sectionIndex === 3 && <InspectSection result={result} />}
      {sectionIndex === 4 && (
        <ChallengeSection
          selected={challengeId}
          onSelect={(id) => {
            setChallengeId(id as typeof challengeId);
            setChallengeRun(false);
          }}
          ran={challengeRun}
          onRun={() => setChallengeRun(true)}
        />
      )}
      {sectionIndex === 5 && (
        <CheckSection progress={progress} onAnswer={answer} />
      )}
      {sectionIndex === 6 && <ContinueSection progress={progress} />}
    </LessonShell>
  );
}

function LearnSection({
  prerequisites,
  onToggle,
  depth,
  noise,
  onNoise,
}: {
  prerequisites: string[];
  onToggle: (id: string) => void;
  depth: string;
  noise: number;
  onNoise: (value: number) => void;
}) {
  return (
    <div className="lesson-stack">
      <p className="lesson-lead">
        A KEM lets Alice publish an encapsulation key so Bob can create a
        ciphertext and matching shared key material. Only Alice’s protected
        decapsulation key can recover the same material.
      </p>
      <div className="lesson-grid">
        <section>
          <h3>Objectives</h3>
          <ul>
            {mlKemLesson.objectives.map((objective) => (
              <li key={objective.id}>{objective.text}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>Optional prerequisite check</h3>
          {mlKemLesson.prerequisites.map((item) => (
            <label className="lesson-check" key={item.id}>
              <input
                type="checkbox"
                checked={prerequisites.includes(item.id)}
                onChange={() => onToggle(item.id)}
              />{" "}
              {item.label}
            </label>
          ))}
          <p className="lesson-note">
            Skip this check if you are comfortable. Refreshers are available in
            the Classical Crypto and Threat labs.
          </p>
        </section>
      </div>
      <div className="boundary">
        <ShieldAlert />
        <div>
          <strong>Authentication boundary</strong>
          <p>
            ML-KEM establishes key material. It does not prove that a public key
            belongs to Alice; certificates, signatures, or another authenticated
            protocol must do that.
          </p>
        </div>
      </div>
      {(depth === "mathematical" || depth === "engineering") && (
        <section className="depth-panel">
          <Pill tone="blue">Illustrative model</Pill>
          <h3>Module-LWE intuition</h3>
          <p>
            Structured modular equations include small errors that make recovery
            difficult without the secret structure. This visualization omits
            compression, transforms, rejection rules, and security reductions.
          </p>
          <label>
            Illustrative noise: {noise}
            <input
              aria-label="Illustrative noise"
              type="range"
              min="1"
              max="8"
              value={noise}
              onChange={(event) => onNoise(Number(event.target.value))}
            />
          </label>
          <div
            className="noise-line"
            aria-label={`Illustrative noisy vector with level ${noise}`}
          >
            {[2, 5, 1, 7, 3].map((value, index) => (
              <span
                key={index}
                style={{
                  transform: `translateY(${((value * noise) % 9) - 4}px)`,
                }}
              />
            ))}
          </div>
        </section>
      )}
      {depth === "enterprise" && (
        <section className="depth-panel">
          <h3>Enterprise lens</h3>
          <p>
            Plan algorithm identifiers, versioned formats, hybrid deployment,
            key lifecycle, interoperability, downgrade resistance, and rollback
            before migration.
          </p>
        </section>
      )}
    </div>
  );
}

function PredictionSection({
  choice,
  onChoose,
}: {
  choice: string;
  onChoose: (choice: string) => void;
}) {
  return (
    <div className="lesson-stack">
      <p className="lesson-lead">
        Commit to a prediction before the result is revealed.
      </p>
      <fieldset className="choice-group">
        <legend>Which value can cross the untrusted channel?</legend>
        <label>
          <input
            type="radio"
            name="prediction"
            checked={choice === "ciphertext"}
            onChange={() => onChoose("ciphertext")}
          />{" "}
          ML-KEM ciphertext
        </label>
        <label>
          <input
            type="radio"
            name="prediction"
            checked={choice === "private-key"}
            onChange={() => onChoose("private-key")}
          />{" "}
          Private decapsulation key
        </label>
      </fieldset>
      {choice && (
        <div
          className={`feedback ${choice === "ciphertext" ? "correct" : "incorrect"}`}
          role="status"
        >
          <strong>
            {choice === "ciphertext"
              ? "Correct prediction"
              : "Revisit the trust boundary"}
          </strong>
          <p>
            {choice === "ciphertext"
              ? "The ciphertext and public encapsulation key may cross the channel; protected key material and shared-secret bytes do not."
              : "The private decapsulation key must remain protected. Only public artifacts cross the channel."}
          </p>
        </div>
      )}
      <div className="prediction-cards">
        <div>
          <span>PUBLIC</span>
          <strong>Encapsulation key</strong>
        </div>
        <div>
          <span>PUBLIC</span>
          <strong>Ciphertext</strong>
        </div>
        <div>
          <span>PROTECTED</span>
          <strong>Decapsulation key</strong>
        </div>
        <div>
          <span>REDACTED</span>
          <strong>Shared secret</strong>
        </div>
      </div>
    </div>
  );
}

function RunSection({
  step,
  onStep,
  status,
  onRun,
  result,
}: {
  step: number;
  onStep: (step: number) => void;
  status: string;
  onRun: () => void;
  result?: Result;
}) {
  const current = getKemStep(step);
  return (
    <div className="lesson-stack">
      <div className="kem-grid">
        <section className="kem-demo">
          <div className="channel">
            <div className="person">
              <span>A</span>
              <strong>Alice</strong>
              <small>Key owner</small>
            </div>
            <div className="channel-line">
              <div className={`packet p-${step}`}>
                {current?.packetLabel ?? "Ready"}
              </div>
            </div>
            <div className="person bob">
              <span>B</span>
              <strong>Bob</strong>
              <small>Initiator</small>
            </div>
          </div>
          <div className="step-copy">
            <h3>{current?.title ?? "Trace the KEM sequence"}</h3>
            <p>
              {current?.description ??
                "Advance through key generation, encapsulation, transfer, and decapsulation."}
            </p>
          </div>
          <div className="experiment-actions">
            <button
              className="ghost"
              disabled={step === 0}
              onClick={() => onStep(Math.max(0, step - 1))}
            >
              Back
            </button>
            <button
              className="primary"
              disabled={step === ML_KEM_768_STEP_COUNT}
              onClick={() => onStep(Math.min(ML_KEM_768_STEP_COUNT, step + 1))}
            >
              {step === 0 ? "Generate keys" : "Next step"}
            </button>
          </div>
        </section>
        <section className="telemetry">
          <h3>Standard-defined sizes</h3>
          <dl>
            <div>
              <dt>Public key</dt>
              <dd>1,184 B</dd>
            </div>
            <div>
              <dt>Ciphertext</dt>
              <dd>1,088 B</dd>
            </div>
            <div>
              <dt>Shared secret</dt>
              <dd>32 B</dd>
            </div>
          </dl>
          <Pill>FIPS 203</Pill>
        </section>
      </div>
      <section className="real-run">
        <div>
          <span className="eyebrow">REAL PROVIDER EXECUTION</span>
          <h3>Run ML-KEM-768</h3>
          <p>
            The server generates keys, encapsulates, decapsulates, compares
            secrets, and persists only public or redacted evidence.
          </p>
        </div>
        <button
          className="primary"
          disabled={status === "running"}
          onClick={onRun}
        >
          <Play size={15} />{" "}
          {status === "running" ? "Executing…" : "Run real ML-KEM-768"}
        </button>
      </section>
      {status === "error" && (
        <p className="feedback incorrect" role="alert">
          The educational provider is unavailable. Start the API and retry.
        </p>
      )}
      {result && (
        <p className="feedback correct" role="status">
          <Check size={15} /> Real execution passed. Continue to inspect
          experiment {result.id.slice(0, 8)}.
        </p>
      )}
    </div>
  );
}

function InspectSection({ result }: { result?: Result }) {
  const artifacts = result?.artifacts ?? [
    { label: "Key handle", value: "opaque provider reference" },
    {
      label: "Public key",
      value: "public, truncated in evidence",
      byteLength: 1184,
    },
    {
      label: "Ciphertext",
      value: "public, truncated in evidence",
      byteLength: 1088,
    },
    { label: "Shared secret", value: "redacted", byteLength: 32 },
  ];
  return (
    <div className="lesson-stack">
      <p className="lesson-lead">
        Evidence is designed to be useful without crossing the secret boundary.{" "}
        {result
          ? "These values came from your latest real run."
          : "Run the provider in the previous section to replace this standard-defined preview with measured evidence."}
      </p>
      <div className="inspector-meta">
        <span>
          <Server /> {result?.provider ?? "@noble/post-quantum"}
          <small>{result ? "measured" : "provider context"}</small>
        </span>
        <span>
          <Clock /> {result ? `${result.durationMs} ms` : "Run required"}
          <small>{result ? "local measurement" : "not universal"}</small>
        </span>
      </div>
      <div className="artifact-inspector">
        {artifacts.map((artifact) => (
          <details key={artifact.label}>
            <summary>
              <span>{artifact.label}</span>
              <strong>
                {artifact.byteLength?.toLocaleString() ?? "opaque"}
                {artifact.byteLength ? " B" : ""}
              </strong>
            </summary>
            <code>{artifact.value}</code>
            <p>
              {artifact.label === "Key handle"
                ? "An identifier for temporary provider-held key material; it is not the private key."
                : artifact.label === "Shared secret"
                  ? "Only the length is returned. Secret bytes never enter browser state or persistence."
                  : "This public artifact is truncated for display while its exact byte length is retained."}
            </p>
          </details>
        ))}
      </div>
      {result && (
        <div className="assertion-list">
          {result.assertions.map((assertion) => (
            <span
              key={assertion.label}
              className={assertion.passed ? "pass" : "fail"}
            >
              {assertion.passed ? "✓" : "×"} {assertion.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function ChallengeSection({
  selected,
  onSelect,
  ran,
  onRun,
}: {
  selected: string;
  onSelect: (id: string) => void;
  ran: boolean;
  onRun: () => void;
}) {
  const challenge = challenges.find((item) => item.id === selected)!;
  return (
    <div className="lesson-stack">
      <p className="lesson-lead">
        These challenges use synthetic artifacts and never reveal or persist key
        material.
      </p>
      <div className="challenge-list">
        {challenges.map((item) => (
          <button
            key={item.id}
            className={selected === item.id ? "active" : ""}
            onClick={() => onSelect(item.id)}
          >
            <span>{item.kind}</span>
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>
      <button className="primary" onClick={onRun}>
        <Play size={15} /> Run safe challenge
      </button>
      {ran && (
        <div className="feedback correct" role="status">
          <strong>{challenge.kind.toUpperCase()} FAILURE</strong>
          <p>{challenge.result}</p>
          <p>
            <b>Reset:</b> return to the original synthetic ciphertext and
            authenticated protocol state.
          </p>
        </div>
      )}
      <div className="boundary">
        <ShieldAlert />
        <div>
          <strong>Implicit rejection</strong>
          <p>
            Decapsulation may return pseudorandom key material for a modified,
            correctly sized ciphertext rather than throwing. The surrounding
            protocol must detect failure through authenticated confirmation or
            subsequent authenticated traffic.
          </p>
        </div>
      </div>
    </div>
  );
}

function CheckSection({
  progress,
  onAnswer,
}: {
  progress: LessonProgress;
  onAnswer: (question: string, choice: string, answer: string) => void;
}) {
  const correct = questions.filter(
    (question) => progress.knowledgeChecks[question.id]?.correct,
  ).length;
  return (
    <div className="lesson-stack">
      <p className="lesson-lead">
        Answer all five questions. Explanations remain visible and retries are
        encouraged.
      </p>
      <p>
        <Pill tone={correct === questions.length ? "green" : "blue"}>
          {correct} / {questions.length} correct
        </Pill>
      </p>
      {questions.map((question, index) => {
        const response = progress.knowledgeChecks[question.id];
        return (
          <fieldset className="knowledge-check" key={question.id}>
            <legend>
              {index + 1}. {question.prompt}
            </legend>
            {question.choices.map(([id, label]) => (
              <label key={id}>
                <input
                  type="radio"
                  name={question.id}
                  checked={response?.choiceId === id}
                  onChange={() => onAnswer(question.id, id, question.answer)}
                />{" "}
                {label}
              </label>
            ))}
            {response && (
              <p className={response.correct ? "correct" : "incorrect"}>
                {response.correct ? "Correct. " : "Not yet. "}
                {question.explanation}
              </p>
            )}
          </fieldset>
        );
      })}
    </div>
  );
}

function ContinueSection({ progress }: { progress: LessonProgress }) {
  const correct = questions.filter(
    (question) => progress.knowledgeChecks[question.id]?.correct,
  ).length;
  return (
    <div className="lesson-stack">
      <div className="completion">
        <Check />
        <h3>
          {correct === questions.length
            ? "Lesson knowledge check complete"
            : "Finish the knowledge check when ready"}
        </h3>
        <p>
          You can now distinguish public KEM artifacts from protected material,
          interpret safe provider evidence, and explain the authentication
          boundary.
        </p>
      </div>
      <div className="lesson-grid">
        <section>
          <h3>Engineering implications</h3>
          <ul>
            <li>
              Account for larger public keys and ciphertexts in protocols and
              limits.
            </li>
            <li>
              Version formats and negotiate algorithms without permitting
              downgrade.
            </li>
            <li>
              Use authenticated hybrid deployment where migration requirements
              demand it.
            </li>
            <li>
              Measure providers in the intended environment with repeatable
              methodology.
            </li>
          </ul>
        </section>
        <section>
          <h3>Continue</h3>
          <p>
            <strong>Next lesson: Hybrid key establishment</strong>
          </p>
          <p>
            Combine classical and post-quantum assumptions, bind the transcript,
            and preserve authentication during migration.
          </p>
        </section>
      </div>
      <section className="references">
        <h3>Primary references</h3>
        {mlKemLesson.references.map((reference) => (
          <a
            key={reference.id}
            href={reference.url}
            target="_blank"
            rel="noreferrer"
          >
            {reference.publisher}: {reference.title}
          </a>
        ))}
        <p className="lesson-note">
          Lesson completion is educational progress, not professional
          certification.
        </p>
      </section>
    </div>
  );
}
