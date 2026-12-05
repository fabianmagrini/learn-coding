import { AlertTriangle, ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { AlgorithmStrip, LabShell } from "../../components/LabUi";
import {
  advanceKemStep,
  getKemStep,
  ML_KEM_768_STEP_COUNT,
} from "../../domain/kem";

const algorithms = [
  "ML-KEM-512",
  "ML-KEM-768",
  "ML-KEM-1024",
  "ML-DSA-44",
  "ML-DSA-65",
  "ML-DSA-87",
  "SLH-DSA",
];

const telemetry = [
  ["Public key", "1,184 B"],
  ["Ciphertext", "1,088 B"],
  ["Shared secret", "32 B"],
  ["Security category", "NIST 3"],
];

export function PqcLab() {
  const [step, setStep] = useState(0);
  const currentStep = getKemStep(step);

  return (
    <LabShell
      no="02"
      title="Post-quantum cryptography"
      sub="See how standardized quantum-resistant primitives establish trust."
      tag="FIPS 203 · 204 · 205"
    >
      <div className="kem-grid">
        <section className="panel kem">
          <div className="panel-head">
            <div>
              <span className="eyebrow">ML-KEM-768</span>
              <h2>Key encapsulation mechanism</h2>
            </div>
            <span className="step-count">
              Step {step} of {ML_KEM_768_STEP_COUNT}
            </span>
          </div>
          <div className="channel">
            <div className="person">
              <span>A</span>
              <strong>Alice</strong>
              <small>Key owner</small>
            </div>
            <div className="channel-line">
              <div className={`packet p-${step}`}>
                {currentStep?.packetLabel ?? "Ready"}
              </div>
            </div>
            <div className="person bob">
              <span>B</span>
              <strong>Bob</strong>
              <small>Initiator</small>
            </div>
          </div>
          <div className="step-copy">
            {currentStep ? (
              <>
                <h3>{currentStep.title}</h3>
                <p>{currentStep.description}</p>
              </>
            ) : (
              <>
                <h3>Alice and Bob need a shared secret.</h3>
                <p>Follow the four-step flow across an untrusted channel.</p>
              </>
            )}
          </div>
          <div className="experiment-actions">
            <button className="ghost" onClick={() => setStep(0)}>
              <RotateCcw size={15} /> Reset
            </button>
            <button
              className="primary"
              onClick={() => setStep(advanceKemStep)}
              disabled={step === ML_KEM_768_STEP_COUNT}
            >
              {step === 0
                ? "Generate keys"
                : step === ML_KEM_768_STEP_COUNT
                  ? "Complete"
                  : "Next step"}{" "}
              <ArrowRight size={15} />
            </button>
          </div>
        </section>
        <section className="panel telemetry">
          <span className="eyebrow">Experiment telemetry</span>
          <h3>ML-KEM-768</h3>
          {telemetry.map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
          <div className="notice">
            <AlertTriangle size={16} />
            <p>
              Conceptual browser simulation. Execute real ML-KEM operations in
              the server provider.
            </p>
          </div>
        </section>
      </div>
      <AlgorithmStrip active="ML-KEM-768" items={algorithms} />
    </LabShell>
  );
}
