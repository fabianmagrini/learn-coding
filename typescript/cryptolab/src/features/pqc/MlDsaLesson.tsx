import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ExperimentLesson } from "../../components/ExperimentLesson";
import {
  mlDsa44Lesson,
  mlDsa65Lesson,
  mlDsa87Lesson,
} from "../../learning/mlDsa44Lesson";
import { runMlDsa, type MlDsaParameter } from "./mlDsaExperiment";

const lessons = {
  "44": mlDsa44Lesson,
  "65": mlDsa65Lesson,
  "87": mlDsa87Lesson,
};

async function inspectSignature(parameter: MlDsaParameter) {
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

export function MlDsaLesson({ parameter }: { parameter: MlDsaParameter }) {
  const anchor = `ml-dsa-${parameter}`;
  const { hash } = useLocation();
  const linked = hash === `#${anchor}`;
  const [open, setOpen] = useState(linked);
  const lesson = lessons[parameter];
  const name = `ML-DSA-${parameter}`;
  return (
    <details
      className="panel"
      id={anchor}
      open={linked || undefined}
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
