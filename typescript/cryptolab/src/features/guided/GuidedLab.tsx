import { Check, Play } from "lucide-react";
import { useState } from "react";
import { ConceptCard, LabShell } from "../../components/LabUi";
import { labs } from "../../data";
import { HybridRefreshers } from "./HybridRefreshers";
import { HybridCombiner } from "./HybridCombiner";
import { TranscriptBinding } from "./TranscriptBinding";
import { HybridAuthentication } from "./HybridAuthentication";
import { DowngradePrevention } from "./DowngradePrevention";
import { HybridCompatibility } from "./HybridCompatibility";
import { HybridTlsWalkthrough } from "./HybridTlsWalkthrough";
import { HandshakeSize } from "./HandshakeSize";
import { HybridMigration } from "./HybridMigration";
import { QuantumPrimer } from "./QuantumPrimer";
import { ShorDemonstration } from "./ShorDemonstration";
import { GroverDemonstration } from "./GroverDemonstration";
import { QuantumImpactComparison } from "./QuantumImpactComparison";
import { HarvestTimeline } from "./HarvestTimeline";
import { MoscaCalculator } from "./MoscaCalculator";
import { DataLifetimeRisk } from "./DataLifetimeRisk";
import { SimulationLimits } from "./SimulationLimits";
import { AlgorithmAdvisory } from "./AlgorithmAdvisory";

const content: Record<string, [string, string, string[]]> = {
  hybrid: [
    "Hybrid key establishment",
    "Combine classical and post-quantum assumptions during migration.",
    ["X25519 ephemeral share", "ML-KEM-768 ciphertext", "HKDF combined secret"],
  ],
  threat: [
    "Quantum computing primer",
    "Explore how measurement and interference shape quantum algorithms.",
    [],
  ],
  ai: [
    "AI cryptanalysis & remediation",
    "Use governed agents to investigate, propose, and verify changes.",
    [
      "Evidence-backed findings",
      "Deterministic crypto tools",
      "Human-approved patches",
    ],
  ],
};

export function GuidedLab({ id }: { id: string }) {
  const lab = labs.find((candidate) => candidate.id === id);
  const lesson = content[id];
  const [active, setActive] = useState(0);
  if (!lab || !lesson) return null;

  return (
    <LabShell
      no={lab.number}
      title={lab.name}
      sub={lesson[1]}
      tag="INTERACTIVE MODEL"
    >
      {id === "hybrid" ? (
        <>
          <HybridRefreshers />
          <HybridCombiner />
          <TranscriptBinding />
          <HybridAuthentication />
          <DowngradePrevention />
          <HybridCompatibility />
          <HybridTlsWalkthrough />
          <HandshakeSize />
          <HybridMigration />
        </>
      ) : id === "threat" ? (
        <>
          <QuantumPrimer />
          <ShorDemonstration />
          <GroverDemonstration />
          <QuantumImpactComparison />
          <HarvestTimeline />
          <MoscaCalculator />
          <DataLifetimeRisk />
          <SimulationLimits />
          <AlgorithmAdvisory />
        </>
      ) : (
        <div className="generic-grid">
          <section className="panel">
            <span className="eyebrow">Guided experiment</span>
            <h2>{lesson[0]}</h2>
            <div className="step-list">
              {lesson[2].map((step, index) => (
                <button
                  key={step}
                  className={index <= active ? "done" : ""}
                  onClick={() => setActive(index)}
                >
                  <span>{index < active ? <Check /> : index + 1}</span>
                  <div>
                    <strong>{step}</strong>
                    <small>
                      {index <= active ? "Evidence available" : "Waiting"}
                    </small>
                  </div>
                </button>
              ))}
            </div>
            <button
              className="primary"
              onClick={() => setActive(Math.min(2, active + 1))}
            >
              <Play size={15} /> Run next stage
            </button>
          </section>
          <ConceptCard
            title="Learning boundary"
            text="This lab uses synthetic data and deliberately constrained demonstrations. It does not claim production cryptography has been broken."
            items={[
              "Reproducible evidence",
              "Explicit assumptions",
              "Safe educational scope",
            ]}
          />
        </div>
      )}
    </LabShell>
  );
}
