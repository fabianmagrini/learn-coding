import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { cryptoPolicies, type CryptoPolicy } from "../../domain/policies";
import {
  testServiceCompatibility,
  type ServiceContract,
} from "../../domain/serviceCompatibility";

const fullCapabilities = {
  agreements: cryptoPolicies.map(({ keyEstablishment }) => keyEstablishment),
  signatures: [...new Set(cryptoPolicies.map(({ signature }) => signature))],
  canReadHistorical: true,
};

export function ServiceCompatibility({ policy }: { policy: CryptoPolicy }) {
  const [updated, setUpdated] = useState(false);
  const [report, setReport] =
    useState<ReturnType<typeof testServiceCompatibility>>();

  function runChecks() {
    const services: ServiceContract[] = [
      { name: "Customer API", ...fullCapabilities },
      {
        name: "Payment Gateway",
        ...fullCapabilities,
        signatures: updated ? fullCapabilities.signatures : ["ECDSA"],
      },
      { name: "Document Service", ...fullCapabilities },
    ];
    setReport(testServiceCompatibility(policy, services));
  }

  return (
    <section
      className="panel lesson-stack"
      aria-labelledby="service-compatibility"
    >
      <h2 id="service-compatibility">
        Test service compatibility before rollout
      </h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> Run contract checks for the{" "}
        {policy.name} profile. The synthetic services need to support the
        proposed key establishment and signature algorithms and still read
        historical records.
      </p>
      <label>
        <input
          type="checkbox"
          checked={updated}
          onChange={(event) => {
            setUpdated(event.target.checked);
            setReport(undefined);
          }}
        />{" "}
        Include the Payment Gateway verification update
      </label>
      <div>
        <button className="primary" onClick={runChecks}>
          Run service compatibility tests
        </button>
      </div>
      {report && (
        <>
          <p role="status">
            {report.ready
              ? "Compatibility gate passed in this model."
              : "Rollout blocked: resolve failed checks and run again."}
          </p>
          <table className="hybrid-compatibility-table">
            <caption>Simulated service contract results</caption>
            <thead>
              <tr>
                <th scope="col">Service</th>
                <th scope="col">Key establishment</th>
                <th scope="col">Signature verification</th>
                <th scope="col">Historical record read</th>
              </tr>
            </thead>
            <tbody>
              {report.results.map(({ service, checks }) => (
                <tr key={service}>
                  <th scope="row">{service}</th>
                  {checks.map(({ name, passed }) => (
                    <td key={name}>{passed ? "Pass" : "Fail"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      <p>
        Try the PQC experiment profile. The gateway needs ML-DSA-65 verification
        support. Apply the simulated adapter update and rerun the checks before
        relying on the new result. This exercise evaluates fixture capabilities
        and does not contact services or authorize deployment.
      </p>
    </section>
  );
}
