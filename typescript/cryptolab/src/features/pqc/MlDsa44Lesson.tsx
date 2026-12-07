import { useState } from "react";
import { ExperimentLesson } from "../../components/ExperimentLesson";
import { mlDsa44Lesson } from "../../learning/mlDsa44Lesson";
import { runMlDsa44 } from "./mlDsaExperiment";

async function inspectSignature() {
  const result = await runMlDsa44();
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

export function MlDsa44Lesson() {
  const [open, setOpen] = useState(false);
  return (
    <details
      className="panel"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>Open guided ML-DSA-44 lesson</summary>
      <div hidden={!open}>
        <ExperimentLesson
          lesson={mlDsa44Lesson}
          experiment={inspectSignature}
          runLabel="Sign and verify with ML-DSA-44"
          success="Signature checks completed."
          challengeLabel="Check the edited message"
          exportLabel="Export ML-DSA-44 progress"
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
