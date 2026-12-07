import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  assessHybridAuthentication,
  type AuthenticationEvidence,
} from "../../domain/hybridAuthentication";

const passed = {
  trustedIdentity: true,
  transcriptSignature: true,
  keyConfirmation: true,
} as const;
const scenarios = [
  { id: "all", label: "All checks pass", evidence: passed },
  {
    id: "identity",
    label: "Certificate identifies a different service",
    evidence: { ...passed, trustedIdentity: false },
  },
  {
    id: "signature",
    label: "Transcript signature fails",
    evidence: { ...passed, transcriptSignature: false },
  },
  {
    id: "confirmation",
    label: "Finished MAC fails",
    evidence: { ...passed, keyConfirmation: false },
  },
] satisfies ReadonlyArray<{
  id: string;
  label: string;
  evidence: AuthenticationEvidence;
}>;

const checks = [
  [
    "trustedIdentity",
    "Certificate and service identity",
    "Validate trust and check the certificate against the expected service identity.",
  ],
  [
    "transcriptSignature",
    "CertificateVerify signature",
    "Use the certificate’s public key to verify the signature over the handshake transcript at this stage.",
  ],
  [
    "keyConfirmation",
    "Finished MAC",
    "Verify that the peer can produce the expected MAC for the transcript using a key derived from the handshake secret.",
  ],
] as const;

export function HybridAuthentication() {
  const [scenario, setScenario] = useState(scenarios[0]);
  const [evaluated, setEvaluated] = useState(false);

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="hybrid-authentication"
    >
      <h2 id="hybrid-authentication">Authenticate the peer</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> A hybrid exchange supplies key
        material. In a certificate-based TLS 1.3 handshake, the client
        separately checks the server’s identity, transcript signature, and
        Finished MAC.
      </p>
      <fieldset className="choice-group">
        <legend>Select a certificate-based handshake scenario</legend>
        {scenarios.map((item) => (
          <label key={item.id}>
            <input
              type="radio"
              name="hybrid-authentication-scenario"
              checked={item.id === scenario.id}
              onChange={() => {
                setScenario(item);
                setEvaluated(false);
              }}
            />{" "}
            {item.label}
          </label>
        ))}
      </fieldset>
      <div>
        <button className="primary" onClick={() => setEvaluated(true)}>
          Evaluate authentication checks
        </button>
      </div>
      {evaluated && (
        <>
          <dl>
            {checks.map(([key, title, explanation]) => (
              <div key={key}>
                <dt>
                  {title}: {scenario.evidence[key] ? "Passed" : "Failed"}
                </dt>
                <dd>{explanation}</dd>
              </div>
            ))}
          </dl>
          <p role="status">{assessHybridAuthentication(scenario.evidence)}.</p>
        </>
      )}
      <p>
        The scenarios use supplied check outcomes. This exercise performs no
        network handshake or certificate validation. A passing Finished MAC does
        not establish the expected service identity by itself.
      </p>
      <p>
        <a href="https://www.rfc-editor.org/rfc/rfc8446.html#section-4.4">
          RFC 8446 §4.4 (authentication messages)
        </a>
      </p>
    </section>
  );
}
