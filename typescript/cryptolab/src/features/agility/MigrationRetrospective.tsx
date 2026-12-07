import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";

const followUps = [
  {
    id: "inventory",
    label: "Verify service inventory coverage",
    owner: "Service owners",
    check:
      "Before the next policy change, verify capability records for every in-scope service.",
  },
  {
    id: "reads",
    label: "Add historical reads to the compatibility gate",
    owner: "Test owners",
    check:
      "Before the next pilot, require passing reads for historical and newly written fixtures.",
  },
  {
    id: "recovery",
    label: "Rehearse policy-compliant recovery",
    owner: "Operations",
    check:
      "Before expanding the pilot, verify recovery restores recent reads without relaxing policy.",
  },
] as const;

const sections = [
  [
    "Context",
    "A hypothetical advisory affected the agreement algorithm used by two services after their first migration.",
  ],
  [
    "Decision",
    "Pilot the policy-compliant replacement in the affected cohort. Require passing compatibility checks and an approved recovery configuration before expanding.",
  ],
  [
    "Alternatives",
    "The older adapter violates revised policy. An immediate estate-wide cutover increases exposure to compatibility failures.",
  ],
  [
    "Consequences",
    "The limited pilot reduces rollout scope. Teams must retain historical read capability and support the recovery configuration.",
  ],
] as const;

export function MigrationRetrospective({
  evidence,
}: {
  evidence: readonly string[];
}) {
  const [selected, setSelected] = useState<string>(followUps[0].id);
  const followUp = followUps.find(({ id }) => id === selected) ?? followUps[0];
  const next = `Owner: ${followUp.owner}. Revisit: ${followUp.check}`;
  const markdown = [
    "# Second Crypto Storm migration decision",
    "Status: Proposed for the simulated service",
    ...sections.map(([title, text]) => `## ${title}\n\n${text}`),
    `## Evidence\n\n${evidence.map((item) => `- ${item}`).join("\n")}`,
    `## Retrospective follow-up\n\n${followUp.label}.\n\n${next}`,
  ].join("\n\n");

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="migration-retrospective"
    >
      <h3 id="migration-retrospective">
        Architecture decision and migration retrospective
      </h3>
      <p>
        <ProvenanceLabel kind="hypothetical" /> This proposed record summarizes
        your simulated decisions. Choose a follow-up with an owner and a
        concrete check.
      </p>
      {sections.map(([title, text]) => (
        <div key={title}>
          <h4>{title}</h4>
          <p>{text}</p>
        </div>
      ))}
      <div>
        <h4>Evidence</h4>
        <ul>
          {evidence.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <label>
        Retrospective follow-up{" "}
        <select
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
        >
          {followUps.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <p role="status">{next}</p>
      <div>
        <a
          download="crypto-storm-migration-decision.md"
          href={`data:text/markdown;charset=utf-8,${encodeURIComponent(markdown)}`}
        >
          Download decision record
        </a>
      </div>
    </section>
  );
}
