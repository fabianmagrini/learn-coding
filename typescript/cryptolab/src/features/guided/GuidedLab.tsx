import { LabShell } from "../../components/LabUi";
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

import { DraftEvidenceReview } from "./DraftEvidenceReview";
import { DeterministicLookup } from "./DeterministicLookup";
import { WeakenedCipherInvestigation } from "./WeakenedCipherInvestigation";
import { CbomRiskReview } from "./CbomRiskReview";
import { VerifyTlsProposal } from "./VerifyTlsProposal";
import { UntrustedSourceReview } from "./UntrustedSourceReview";
import { AgentLimitationsCheck } from "./AgentLimitationsCheck";

const description: Record<string, string> = {
  hybrid: "Combine classical and post-quantum assumptions during migration.",
  threat: "Explore how measurement and interference shape quantum algorithms.",
  ai: "Check AI-generated claims against evidence before acting on them.",
};

export function GuidedLab({ id }: { id: string }) {
  const lab = labs.find((candidate) => candidate.id === id);
  const lesson = description[id];
  if (!lab || !lesson) return null;

  return (
    <LabShell
      no={lab.number}
      title={lab.name}
      sub={lesson}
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
        <>
          <DraftEvidenceReview />
          <DeterministicLookup />
          <WeakenedCipherInvestigation />
          <CbomRiskReview />
          <VerifyTlsProposal />
          <UntrustedSourceReview />
          <AgentLimitationsCheck />
        </>
      )}
    </LabShell>
  );
}
