import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ExperimentLesson } from "../../components/ExperimentLesson";
import { slhDsaLesson } from "../../learning/slhDsaLesson";
import { runSlhDsa } from "./slhDsaExperiment";
import { HashTreeIntuition } from "./HashTreeIntuition";

async function inspect() {
  const result = await runSlhDsa();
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

export function SlhDsaLesson() {
  const anchor = "slh-dsa-lesson";
  const { hash } = useLocation();
  const linked = hash === `#${anchor}`;
  const [open, setOpen] = useState(linked);
  return (
    <details
      className="panel"
      id={anchor}
      open={linked || undefined}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>Open guided SLH-DSA lesson</summary>
      <div hidden={!open}>
        <ExperimentLesson
          lesson={slhDsaLesson}
          experiment={inspect}
          runLabel="Sign and verify with SLH-DSA"
          success="Signature checks completed."
          challengeLabel="Check the edited message"
          exportLabel="Export SLH-DSA progress"
          providerLabel="Noble Post-Quantum in this browser"
          depthNotes={{
            engineering:
              "FIPS 205 uses s for smaller signatures and f for relatively faster signing. The exercise measures lengths only.",
          }}
        />
        <HashTreeIntuition />
      </div>
    </details>
  );
}
