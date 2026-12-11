import {
  ArrowRight,
  Check,
  FlaskConical,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Pill } from "../../components/LabUi";
import { labs } from "../../data";
import { LearningPaths } from "./LearningPaths";
import { AlgorithmCatalogue } from "./AlgorithmCatalogue";
import { CryptoGlossary } from "./CryptoGlossary";

type OverviewProps = Readonly<{ onNavigate: (id: string) => void }>;

function Metric({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta: string;
}) {
  return (
    <div className="metric">
      <div className="metric-top">
        <span>{label}</span>
        <span className="metric-arrow">↗</span>
      </div>
      <strong>{value}</strong>
      <small>{delta}</small>
    </div>
  );
}

export function Overview({ onNavigate }: OverviewProps) {
  const [storm, setStorm] = useState(false);
  return (
    <div className="page fade-in">
      <section className="hero">
        <div>
          <Pill>System operational</Pill>
          <h1>
            Cryptographic
            <br />
            <em>intelligence.</em>
          </h1>
          <p>
            Explore, measure, and migrate the algorithms protecting a simulated
            financial estate—from classical foundations to a post-quantum
            future.
          </p>
          <div className="hero-actions">
            <Link className="primary" to="/labs/classical#sha-256-lesson">
              <FlaskConical size={16} aria-hidden="true" /> Try your first
              experiment
            </Link>
            <button
              className="ghost"
              onClick={() => setStorm((active) => !active)}
            >
              <Zap size={16} />{" "}
              {storm ? "Close scenario" : "Launch crypto storm"}
            </button>
          </div>
          <p>
            About five minutes to predict and compare three SHA-256 digests.
          </p>
          <p className="hybrid-refresher-links">
            <a href="#algorithm-catalogue">Browse the algorithm catalogue</a>
            {" · "}
            <a href="#cryptography-glossary">Look up a glossary term</a>
            {" · "}
            <a href="#learning-dashboard">Open the learning dashboard</a>
          </p>
        </div>
        <div className="orbit" aria-label="Crypto-agility illustration">
          <div className="orbit-ring ring-a" />
          <div className="orbit-ring ring-b" />
          <div className="orbit-core">
            <ShieldCheck />
            <span>67%</span>
            <small>PQC READY</small>
          </div>
          {["RSA", "AES", "KEM", "DSA"].map((name, index) => (
            <span key={name} className={`orb orb-${index}`}>
              {name}
            </span>
          ))}
        </div>
      </section>
      {storm && (
        <section className="storm">
          <div>
            <Pill tone="red">Simulation active</Pill>
            <h3>Operation Crypto Storm</h3>
            <p>
              A fictional advisory has flagged RSA signatures. Discover
              exposure, propose a migration, and validate the estate.
            </p>
          </div>
          <div className="storm-steps">
            {["Advisory", "Discover", "Assess", "Migrate", "Validate"].map(
              (step, index) => (
                <div className={index < 2 ? "active" : ""} key={step}>
                  <span>{index < 2 ? <Check size={13} /> : index + 1}</span>
                  {step}
                </div>
              ),
            )}
          </div>
          <button className="primary" onClick={() => onNavigate("discovery")}>
            Investigate exposure <ArrowRight size={15} />
          </button>
        </section>
      )}
      <LearningPaths />
      <AlgorithmCatalogue />
      <CryptoGlossary />
      <div className="metrics">
        <Metric label="Algorithms" value="12" delta="7 classical · 5 PQC" />
        <Metric label="Experiments" value="24" delta="3 completed this week" />
        <Metric
          label="Vulnerable assets"
          value="8"
          delta="2 critical findings"
        />
        <Metric
          label="PQC readiness"
          value="67%"
          delta="↑ 12% since baseline"
        />
      </div>
      <div className="dashboard-grid">
        <section className="panel estate">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Cryptographic estate</span>
              <h2>Migration posture</h2>
            </div>
            <button className="icon-btn" aria-label="Estate options">
              <span>•••</span>
            </button>
          </div>
          <div className="estate-content">
            <div className="donut">
              <div>
                <strong>67%</strong>
                <span>ready</span>
              </div>
            </div>
            <div className="legend">
              <div>
                <i className="quantum" />
                <span>Quantum-resistant</span>
                <strong>67%</strong>
              </div>
              <div>
                <i className="migration" />
                <span>Migration required</span>
                <strong>25%</strong>
              </div>
              <div>
                <i className="unknown" />
                <span>Unknown</span>
                <strong>8%</strong>
              </div>
            </div>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Activity stream</span>
              <h2>Recent experiments</h2>
            </div>
            <button className="text-btn">
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="activity-list">
            {[
              ["ML-KEM-768", "Key establishment", "142 ms", "green"],
              ["ML-DSA-65", "Signature verification", "4.8 ms", "blue"],
              ["X25519 + ML-KEM", "Hybrid TLS migration", "Passed", "amber"],
            ].map(([algorithm, activity, result, tone], index) => (
              <button
                key={algorithm}
                onClick={() => onNavigate(index === 2 ? "hybrid" : "pqc")}
              >
                <span className={`activity-icon ${tone}`}>
                  <Terminal size={16} />
                </span>
                <span>
                  <strong>{algorithm}</strong>
                  <small>{activity}</small>
                </span>
                <span className="activity-result">
                  {result}
                  <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
      <section className="lab-launch">
        <div className="section-title">
          <div>
            <span className="eyebrow">Learning path</span>
            <h2>Enter a laboratory</h2>
          </div>
          <span>08 interconnected labs</span>
        </div>
        <div className="lab-cards">
          {labs.slice(1).map((lab) => (
            <button key={lab.id} onClick={() => onNavigate(lab.id)}>
              <span className="lab-no">LAB {lab.number}</span>
              <lab.icon size={24} />
              <h3>{lab.name}</h3>
              <p>{lab.kicker}</p>
              <ArrowRight size={15} />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
