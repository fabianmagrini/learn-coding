import { useState } from "react";
import { ExperimentLesson } from "../../components/ExperimentLesson";
import { mlDsa44Lesson, mlDsa65Lesson } from "../../learning/mlDsa44Lesson";
import { runMlDsa } from "./mlDsaExperiment";

async function inspectSignature(parameter: "44" | "65") {
  const result = await runMlDsa(parameter);
  return {
    artifacts: [
      `${result.publicKeyBytes} bytes`,
      `${result.signatureBytes} bytes`,
    ],
    observations: [
      result.verified
        ? "Original message: verified."
        : "Original message: rejected.",
    ],
    challenge: result.editedRejected
      ? "Edited message: rejected."
      : "Edited message: unexpectedly verified.",
  };
}

export function MlDsaLesson({ parameter }: { parameter: "44" | "65" }) {
  const [open, setOpen] = useState(false);
  const lesson = parameter === "44" ? mlDsa44Lesson : mlDsa65Lesson;
  const name = `ML-DSA-${parameter}`;
  return (
    <details
      className="panel"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>Open guided {name} lesson</summary>
      <div hidden={!open}>
        <ExperimentLesson
          lesson={lesson}
          experiment={() => inspectSignature(parameter)}
          runLabel={`Sign and verify with ${name}`}
          success="Signature checks completed."
          challengeLabel="Check the edited message"
          exportLabel={`Export ${name} progress`}
          providerLabel="Noble Post-Quantum in this browser"
          depthNotes={{
            engineering:
              "This educational JavaScript provider does not claim constant-time execution.",
          }}
        />
      </div>
    </details>
  );
}
