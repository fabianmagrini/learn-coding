import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { recordedTrafficTimeline } from "../../domain/confidentialityTimeline";

export function HarvestTimeline() {
  const [confidentialForYears, setConfidentialForYears] = useState(12);
  const [capabilityYear, setCapabilityYear] = useState(8);
  const { events, yearsStillSensitive } = recordedTrafficTimeline(
    confidentialForYears,
    capabilityYear,
  );

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="harvest-timeline"
    >
      <h2 id="harvest-timeline">Harvest now, decrypt later</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> An observer kept a copy of an
        encrypted session protected by vulnerable key establishment. Assume the
        selected future capability could recover that session’s key.
      </p>
      <p>
        The copy is recorded in year 0. The service upgrades new sessions in
        year 3. The earlier copy retains its original protection. Predict
        whether its contents will still require confidentiality when the
        hypothetical capability arrives.
      </p>
      <label>
        Confidentiality required for{" "}
        <select
          value={confidentialForYears}
          onChange={(event) =>
            setConfidentialForYears(Number(event.target.value))
          }
        >
          <option value={5}>5 years</option>
          <option value={8}>8 years</option>
          <option value={12}>12 years</option>
        </select>
      </label>
      <label>
        Hypothetical capability arrives in{" "}
        <select
          value={capabilityYear}
          onChange={(event) => setCapabilityYear(Number(event.target.value))}
        >
          <option value={6}>Year 6</option>
          <option value={8}>Year 8</option>
          <option value={14}>Year 14</option>
        </select>
      </label>
      <table className="hybrid-compatibility-table">
        <caption>Scenario timeline from the day of capture</caption>
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Event</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.id}>
              <td>{event.year}</td>
              <td>{event.label}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p role="status">
        <ProvenanceLabel kind="derived" />{" "}
        {yearsStillSensitive > 0
          ? `The captured data still requires confidentiality for ${yearsStillSensitive} ${yearsStillSensitive === 1 ? "year" : "years"} after capability arrives.`
          : "The modeled confidentiality requirement has ended by the time capability arrives."}
      </p>
      <p>
        The requirement ends at the chosen year boundary. The dates are sample
        inputs for exploring timing. This comparison concerns one prior session.
      </p>
      <p>
        <a href="https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography">
          NIST · Harvest now, decrypt later
        </a>
      </p>
    </section>
  );
}
