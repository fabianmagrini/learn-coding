import { useState } from "react";
import { Link } from "react-router-dom";
import { LessonShell } from "../../components/LessonShell";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";
import { useLessonProgress } from "../../components/useLessonProgress";
import { sha256Text } from "../../domain/hash";
import { sha256Lesson as lesson } from "../../learning/sha256Lesson";
import { depthLevels } from "../../learning/schema";

async function compareDigests() {
  const [original, repeated, edited] = await Promise.all(
    ["abc", "abc", "abd"].map((message) => sha256Text(message)),
  );
  const changedBits = Array.from(original).reduce((count, digit, index) => {
    const xor = parseInt(digit, 16) ^ parseInt(edited[index], 16);
    return count + xor.toString(2).replaceAll("0", "").length;
  }, 0);
  return { original, edited, matches: original === repeated, changedBits };
}

export function Sha256Lesson() {
  const { progress, update, reset, progressJson, storageAvailable } =
    useLessonProgress(lesson);
  const [depth, setDepth] = useState<(typeof depthLevels)[number]>("quick");
  const [result, setResult] =
    useState<Awaited<ReturnType<typeof compareDigests>>>();
  const [status, setStatus] = useState<"ready" | "running" | "failed">("ready");
  const [challenged, setChallenged] = useState(false);
  const index = Math.max(
    0,
    lesson.sections.findIndex(({ id }) => id === progress.currentSectionId),
  );

  async function run() {
    setStatus("running");
    setResult(undefined);
    setChallenged(false);
    try {
      setResult(await compareDigests());
      setStatus("ready");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <LessonShell
      lesson={lesson}
      sectionIndex={index}
      completedSectionIds={progress.completedActivityIds}
      depth={depth}
      onDepthChange={setDepth}
      onNavigate={(next) =>
        update({ currentSectionId: lesson.sections[next].id })
      }
      onComplete={() =>
        update({
          currentSectionId: (
            lesson.sections[index + 1] ?? lesson.sections[index]
          ).id,
          completedActivityIds: [
            ...new Set([
              ...progress.completedActivityIds,
              lesson.sections[index].id,
            ]),
          ],
        })
      }
      onReset={() => {
        reset();
        setResult(undefined);
        setChallenged(false);
        setStatus("ready");
        setDepth("quick");
      }}
    >
      {!storageAvailable && (
        <p role="status">
          Browser storage is unavailable. Progress may be lost on reload.
        </p>
      )}
      {lesson.sections[index].activities.map((activity) => {
        switch (activity.type) {
          case "learn":
            return (
              <div key={activity.id}>
                <p>{activity.markdown}</p>
                <ul>
                  {lesson.objectives.map(({ id, text }) => (
                    <li key={id}>{text}</li>
                  ))}
                </ul>
                {lesson.claims
                  .filter(({ id }) => activity.claimIds.includes(id))
                  .map((claim) => (
                    <p key={claim.id}>
                      {claim.text} <ProvenanceLabel kind={claim.provenance} />{" "}
                      <a href={lesson.references[0].url}>
                        {lesson.references[0].title}
                      </a>
                    </p>
                  ))}
                {depth === "engineering" && (
                  <p>
                    Matching digests require matching input bytes. These samples
                    are encoded as UTF-8.
                  </p>
                )}
                {depth === "mathematical" && (
                  <p>
                    A 256-bit output has 2 to the power of 256 possible values.
                    Multiple inputs can map to the same digest.
                  </p>
                )}
                {depth === "enterprise" && (
                  <p>
                    When verifying a download, obtain the expected digest
                    through a trusted channel.
                  </p>
                )}
              </div>
            );
          case "predict":
          case "check": {
            const prediction = activity.type === "predict";
            const response = progress.knowledgeChecks[activity.id];
            const selected = prediction
              ? progress.predictions[activity.id]
              : response?.choiceId;
            return (
              <ChoiceActivity
                key={activity.id}
                name={activity.id}
                prompt={activity.prompt}
                choices={activity.choices.map(({ id, label }) => [id, label])}
                selected={selected}
                onSelect={(choiceId) =>
                  prediction
                    ? update({
                        predictions: {
                          ...progress.predictions,
                          [activity.id]: choiceId,
                        },
                      })
                    : update({
                        knowledgeChecks: {
                          ...progress.knowledgeChecks,
                          [activity.id]: {
                            choiceId,
                            correct: choiceId === activity.correctChoiceId,
                            attempts: (response?.attempts ?? 0) + 1,
                          },
                        },
                      })
                }
                feedback={
                  <p role="status">
                    {selected === activity.correctChoiceId
                      ? "Correct. "
                      : "Try again. "}
                    {
                      activity.choices.find(({ id }) => id === selected)
                        ?.explanation
                    }
                  </p>
                }
              />
            );
          }
          case "run":
            return (
              <div key={activity.id}>
                <p>{activity.instructions}</p>
                <button
                  className="primary"
                  disabled={status === "running"}
                  onClick={run}
                >
                  Run SHA-256 comparison
                </button>
                <p role="status">
                  {result
                    ? "Three digests generated."
                    : status === "failed"
                      ? "Web Crypto failed. Try again."
                      : status === "running"
                        ? "Running…"
                        : ""}
                </p>
              </div>
            );
          case "inspect":
            return (
              <div key={activity.id}>
                <p>{activity.guidance}</p>
                {result ? (
                  <>
                    <ProvenanceLabel kind="measured" />{" "}
                    <p>Browser Web Crypto on this device</p>
                    <dl style={{ overflowWrap: "anywhere" }}>
                      <dt>{activity.artifactLabels[0]}</dt>
                      <dd>
                        <code>{result.original}</code>
                      </dd>
                      <dt>{activity.artifactLabels[1]}</dt>
                      <dd>
                        <code>{result.edited}</code>
                      </dd>
                    </dl>
                    <p>
                      {result.matches
                        ? "Repeated input produced the same digest."
                        : "Repeated input produced a different digest."}
                    </p>
                    <p>{result.changedBits} of 256 bits changed.</p>
                  </>
                ) : (
                  <p>Run the experiment to generate results in this session.</p>
                )}
              </div>
            );
          case "challenge":
            return (
              <div key={activity.id}>
                <p>{activity.instructions}</p>
                <button
                  className="ghost"
                  disabled={!result}
                  onClick={() => setChallenged(true)}
                >
                  Check the changed-bit count
                </button>
                {!result && <p>Run the experiment first.</p>}
                {challenged && result && (
                  <p role="status">
                    This edit changed {result.changedBits} bits. An edit can
                    change more or fewer than half the bits.
                  </p>
                )}
                <p>{activity.resetGuidance}</p>
              </div>
            );
          case "continue":
            return (
              <div key={activity.id}>
                <p>{activity.rationale}</p>
                <p>
                  <Link to="/labs/pqc">{activity.title}</Link>
                </p>
                <a
                  download="sha-256-progress.json"
                  href={`data:application/json;charset=utf-8,${encodeURIComponent(progressJson)}`}
                >
                  Export SHA-256 progress
                </a>
              </div>
            );
        }
      })}
    </LessonShell>
  );
}
