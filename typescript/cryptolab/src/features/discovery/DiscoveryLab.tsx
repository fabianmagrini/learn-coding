import { Search } from "lucide-react";
import { useState } from "react";
import { LabShell, Pill } from "../../components/LabUi";
import { findings } from "../../data";
import { filterFindings } from "../../domain/discovery";
import { AssetTaxonomy } from "./AssetTaxonomy";
import { SourceScanWalkthrough } from "./SourceScanWalkthrough";
import { TlsDiscoveryWalkthrough } from "./TlsDiscoveryWalkthrough";
import { DependencyWalkthrough } from "./DependencyWalkthrough";
import { EvidenceConfidence } from "./EvidenceConfidence";
import { CbomInspector } from "./CbomInspector";
import { DependencyGraph } from "./DependencyGraph";
import { MigrationBacklog } from "./MigrationBacklog";

export function DiscoveryLab() {
  const [query, setQuery] = useState("");
  const filtered = filterFindings(findings, query);

  return (
    <LabShell
      no="07"
      title="Discovery & CBOM"
      sub="Find cryptographic dependencies before they become surprises."
      tag="4 REPOSITORIES SCANNED"
    >
      <div className="scan-summary">
        <div>
          <Pill tone="green">Scan complete</Pill>
          <h2>Cryptographic estate inventory</h2>
          <p>42 assets discovered across the simulated bank.</p>
        </div>
        <div className="scan-counts">
          <span>
            <strong>42</strong>Assets
          </span>
          <span>
            <strong>8</strong>Findings
          </span>
          <span>
            <strong>2</strong>Critical
          </span>
        </div>
      </div>
      <section className="panel findings">
        <div className="findings-toolbar">
          <div className="search">
            <Search size={15} />
            <input
              aria-label="Filter cryptographic assets"
              placeholder="Filter assets…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <a className="ghost" href="#cbom-inspector">
            Inspect CycloneDX
          </a>
        </div>
        <div className="table-head">
          <span>FINDING</span>
          <span>SERVICE</span>
          <span>SEVERITY</span>
          <span>MIGRATION</span>
        </div>
        {filtered.map((finding) => (
          <div className="finding-row" key={finding.id}>
            <span>
              <small>{finding.id}</small>
              <strong>{finding.title}</strong>
              <em>
                {finding.algo} → {finding.target}
              </em>
            </span>
            <span>{finding.service}</span>
            <span>
              <Pill
                tone={
                  finding.severity === "Critical"
                    ? "red"
                    : finding.severity === "High"
                      ? "amber"
                      : "blue"
                }
              >
                {finding.severity}
              </Pill>
            </span>
            <span>
              <i>
                <b style={{ width: `${finding.progress}%` }} />
              </i>
              <small>{finding.progress}%</small>
            </span>
          </div>
        ))}
      </section>
      <AssetTaxonomy />
      <SourceScanWalkthrough />
      <TlsDiscoveryWalkthrough />
      <DependencyWalkthrough />
      <EvidenceConfidence />
      <CbomInspector />
      <DependencyGraph />
      <MigrationBacklog />
    </LabShell>
  );
}
