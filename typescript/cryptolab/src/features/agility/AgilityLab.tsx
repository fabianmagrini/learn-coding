import { ArrowRight, Check, LockKeyhole, RefreshCw } from "lucide-react";
import { useState } from "react";
import { LabShell, Pill } from "../../components/LabUi";
import { compatibilityFor, cryptoPolicies } from "../../domain/policies";
import { ProviderTutorial } from "./ProviderTutorial";
import { KeyRotation } from "./KeyRotation";
import { FormatMigration } from "./FormatMigration";
import { RecordDowngrade } from "./RecordDowngrade";
import { ServiceCompatibility } from "./ServiceCompatibility";
import { MigrationRecovery } from "./MigrationRecovery";
import { CryptoStorm } from "./CryptoStorm";

const services = ["Customer API", "Payment Gateway", "Document Service"];

export function AgilityLab() {
  const [active, setActive] = useState(1);
  const [rotated, setRotated] = useState(false);
  const policy = cryptoPolicies[active];

  return (
    <LabShell
      no="06"
      title="Crypto-agility"
      sub="Change cryptographic policy without rewriting business logic."
      tag="SIMULATED BANK"
    >
      <div className="policy-grid">
        <section>
          <span className="eyebrow">Active policy profile</span>
          <h2>Choose a migration posture</h2>
          <div className="profiles">
            {cryptoPolicies.map((candidate, index) => (
              <button
                key={candidate.id}
                className={active === index ? "active" : ""}
                onClick={() => {
                  setActive(index);
                  setRotated(false);
                }}
              >
                <span className="radio">{active === index && <i />}</span>
                <span>
                  <strong>{candidate.name}</strong>
                  <small>
                    {candidate.keyEstablishment} · {candidate.signature}
                  </small>
                </span>
                <Pill
                  tone={index === 0 ? "blue" : index === 1 ? "green" : "amber"}
                >
                  {candidate.status}
                </Pill>
              </button>
            ))}
          </div>
        </section>
        <section className="panel policy-detail">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Policy CRY-POL-00{active + 1}</span>
              <h2>{policy.name}</h2>
            </div>
            <LockKeyhole />
          </div>
          <div className="policy-pair">
            <span>
              KEY ESTABLISHMENT<strong>{policy.keyEstablishment}</strong>
            </span>
            <ArrowRight />
            <span>
              SIGNATURES<strong>{policy.signature}</strong>
            </span>
          </div>
          <div className="compat">
            <span>Compatibility checks</span>
            {services.map((service, index) => {
              const result = compatibilityFor(policy.id, index);
              return (
                <div key={service}>
                  <span>{service}</span>
                  <Pill tone={result === "Update required" ? "amber" : "green"}>
                    {result}
                  </Pill>
                </div>
              );
            })}
          </div>
          <button className="primary wide" onClick={() => setRotated(true)}>
            {rotated ? <Check size={15} /> : <RefreshCw size={15} />}{" "}
            {rotated ? "Keys rotated" : "Apply policy & rotate keys"}
          </button>
        </section>
      </div>
      <ProviderTutorial policy={policy} />
      <KeyRotation />
      <FormatMigration />
      <RecordDowngrade />
      <ServiceCompatibility key={policy.id} policy={policy} />
      <MigrationRecovery />
      <CryptoStorm />
    </LabShell>
  );
}
