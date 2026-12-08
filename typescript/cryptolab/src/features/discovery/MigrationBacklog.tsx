import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  type MigrationFinding,
  planMigrationBacklog,
} from "../../domain/migrationBacklog";

const verified = [
  {
    service: "Document gateway",
    owner: "Gateway team",
    confidence: "confirmed",
    evidence:
      "Synthetic handshake evidence identifies vulnerable public-key key transport.",
    confidentialityYears: 10,
    migrationYears: 4,
    action:
      "Test an approved key-establishment replacement with partner clients.",
    exitCheck: "Partner compatibility checks pass with the approved policy.",
  },
  {
    service: "Archive exchange",
    owner: "Archive team",
    confidence: "confirmed",
    evidence:
      "Synthetic runtime evidence identifies classical elliptic-curve key agreement.",
    confidentialityYears: 7,
    migrationYears: 3,
    action:
      "Pilot the updated agreement mechanism in the archive transfer workflow.",
    exitCheck: "Transfer and recovery tests pass in the pilot.",
  },
] as const satisfies readonly MigrationFinding[];

const caseworkCandidate = {
  service: "Casework service",
  owner: "Casework team",
  confidence: "candidate",
  evidence:
    "The synthetic dependency snapshot shows a provider path. Runtime use is unresolved.",
  action: "Collect scoped runtime evidence of the agreement mechanism in use.",
  exitCheck:
    "Record whether the currently deployed service uses the affected mechanism.",
} as const satisfies MigrationFinding;

const caseworkConfirmed = {
  ...caseworkCandidate,
  confidence: "confirmed",
  evidence:
    "A synthetic follow-up observation confirms use of the affected key-establishment mechanism.",
  confidentialityYears: 12,
  migrationYears: 5,
  action: "Plan and test migration of the observed key-establishment path.",
  exitCheck:
    "Integration tests demonstrate the approved mechanism on the affected path.",
} as const satisfies MigrationFinding;

export function MigrationBacklog() {
  const [horizon, setHorizon] = useState(12);
  const [followUp, setFollowUp] = useState(false);
  const plan = planMigrationBacklog(
    [...verified, followUp ? caseworkConfirmed : caseworkCandidate],
    horizon,
  );

  return (
    <section
      className="panel lesson-stack"
      aria-labelledby="discovery-migration-backlog"
    >
      <h2 id="discovery-migration-backlog">Prioritize a migration backlog</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Rank confirmed findings by the
        smallest Mosca planning margin. Each margin subtracts confidentiality
        lifetime and migration lead time from the shared threat horizon. Put
        unresolved runtime claims on the verification list.
      </p>
      <label>
        Backlog threat horizon{" "}
        <select
          value={horizon}
          onChange={(event) => setHorizon(Number(event.target.value))}
        >
          <option value={10}>10 years</option>
          <option value={12}>12 years</option>
          <option value={14}>14 years</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={followUp}
          onChange={(event) => setFollowUp(event.target.checked)}
        />{" "}
        Apply synthetic runtime confirmation for Casework
      </label>
      <p role="status">
        {plan.migration.length} items ranked for migration.{" "}
        {plan.verification.length} require verification.
      </p>
      <section aria-labelledby="ranked-discovery-migration">
        <h3 id="ranked-discovery-migration">Ranked migration work</h3>
        <ol aria-label="Ranked migration items">
          {plan.migration.map((item) => (
            <li key={item.service}>
              <strong>{item.service}</strong> · {item.owner}. Margin:{" "}
              {item.marginYears} years ({item.confidentialityYears} years of
              confidentiality and {item.migrationYears} years to migrate).
              <p>
                {item.evidence} {item.action}
              </p>
              <p>
                <strong>Exit check.</strong> {item.exitCheck}
              </p>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="discovery-verification-work">
        <h3 id="discovery-verification-work">Verification work</h3>
        {plan.verification.length ? (
          <ul aria-label="Verification items">
            {plan.verification.map((item) => (
              <li key={item.service}>
                <strong>{item.service}</strong> · {item.owner}.
                <p>
                  {item.evidence} {item.action}
                </p>
                <p>
                  <strong>Exit check.</strong> {item.exitCheck}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No unresolved items in this scenario.</p>
        )}
      </section>
      <div>
        <a
          className="ghost"
          download="cryptolab-example-migration-backlog.json"
          href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(plan, null, 2))}`}
        >
          Download example backlog
        </a>
      </div>
    </section>
  );
}
