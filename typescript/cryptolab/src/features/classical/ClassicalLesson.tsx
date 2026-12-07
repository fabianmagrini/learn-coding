import { useState } from "react";
import { Link } from "react-router-dom";
import { LessonShell } from "../../components/LessonShell";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";
import { useLessonProgress } from "../../components/useLessonProgress";
import { depthLevels, type Lesson } from "../../learning/schema";

export type ExperimentEvidence = {
  artifacts: readonly string[];
  observations: readonly string[];
  challenge: string;
};

export function ClassicalLesson({
  lesson,
  experiment,
  runLabel,
  success,
  challengeLabel,
  depthNotes,
  nextRoute,
  exportLabel,
}: {
  lesson: Lesson;
  experiment: () => Promise<ExperimentEvidence>;
  runLabel: string;
  success: string;
  challengeLabel: string;
  depthNotes: Partial<Record<(typeof depthLevels)[number], string>>;
  nextRoute?: string;
  exportLabel: string;
}) {
  const { progress, update, reset, progressJson, storageAvailable } =
    useLessonProgress(lesson);
  const [depth, setDepth] = useState<(typeof depthLevels)[number]>("quick");
  const [result, setResult] = useState<ExperimentEvidence>();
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
      setResult(await experiment());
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
                      {lesson.references
                        .filter(({ id }) => claim.referenceIds.includes(id))
                        .map(({ id, title, url }) => (
                          <span key={id}>
                            <a href={url}>{title}</a>{" "}
                          </span>
                        ))}
                    </p>
                  ))}
                {depthNotes[depth] && <p>{depthNotes[depth]}</p>}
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
                  {runLabel}
                </button>
                <p role="status">
                  {result
                    ? success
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
                      {result.artifacts.map((value, index) => (
                        <div key={activity.artifactLabels[index]}>
                          <dt>{activity.artifactLabels[index]}</dt>
                          <dd>
                            <code>{value}</code>
                          </dd>
                        </div>
                      ))}
                    </dl>
                    {result.observations.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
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
                  {challengeLabel}
                </button>
                {!result && <p>Run the experiment first.</p>}
                {challenged && result && (
                  <p role="status">{result.challenge}</p>
                )}
                <p>{activity.resetGuidance}</p>
              </div>
            );
          case "continue":
            return (
              <div key={activity.id}>
                <p>{activity.rationale}</p>
                <p>
                  {nextRoute ? (
                    <Link to={nextRoute}>{activity.title}</Link>
                  ) : (
                    activity.title
                  )}
                </p>
                <a
                  download={`${lesson.id}-progress.json`}
                  href={`data:application/json;charset=utf-8,${encodeURIComponent(progressJson)}`}
                >
                  {exportLabel}
                </a>
              </div>
            );
        }
      })}
    </LessonShell>
  );
}
