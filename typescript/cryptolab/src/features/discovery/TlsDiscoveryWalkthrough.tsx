import { useState } from "react";
import observations from "../../../fixtures/learning/tls-observations.json";
import { ProvenanceLabel } from "../../components/LearningUi";
import { compareObservedTlsVersion } from "../../domain/tlsDiscovery";

const findings = {
  allowed: "The negotiated version is allowed for this observation.",
  "outside-policy": "The negotiated version is outside the intended policy.",
  unobserved:
    "No negotiated version was observed. Version policy cannot be evaluated.",
} as const;

export function TlsDiscoveryWalkthrough() {
  const [index, setIndex] = useState(0);
  const capture = observations[index];
  const result = compareObservedTlsVersion(
    capture.tls?.version ?? null,
    capture.allowedVersions,
  );

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="tls-discovery"
    >
      <h2 id="tls-discovery">Inspect certificate and TLS evidence</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Compare an intended TLS version
        policy with an offline observation. The exercise reads three synthetic
        records and makes no network requests to the sample endpoints.
      </p>
      <label>
        Endpoint observation{" "}
        <select
          value={index}
          onChange={(event) => setIndex(Number(event.target.value))}
        >
          {observations.map(({ endpoint }, option) => (
            <option key={endpoint} value={option}>
              {endpoint}
            </option>
          ))}
        </select>
      </label>
      <dl>
        <dt>Recorded at (UTC)</dt>
        <dd>
          <time dateTime={capture.captureTime}>{capture.captureTime}</time>
        </dd>
        <dt>Versions in intended policy</dt>
        <dd>{capture.allowedVersions.join(", ")}</dd>
        <dt>Negotiated version</dt>
        <dd>{capture.tls?.version ?? "Unavailable"}</dd>
        <dt>Negotiated cipher suite</dt>
        <dd style={{ overflowWrap: "anywhere" }}>
          {capture.tls?.cipherSuite ?? "Unavailable"}
        </dd>
      </dl>
      <p role="status">
        <ProvenanceLabel kind="derived" /> {findings[result]}
      </p>
      <section aria-labelledby="tls-discovery-certificate">
        <h3 id="tls-discovery-certificate">Leaf certificate metadata</h3>
        {capture.certificate ? (
          <dl>
            <dt>Issuer</dt>
            <dd>{capture.certificate.issuer}</dd>
            <dt>Expires at (UTC)</dt>
            <dd>
              <time dateTime={capture.certificate.expiresAt}>
                {capture.certificate.expiresAt}
              </time>
            </dd>
            <dt>Subject public key</dt>
            <dd>{capture.certificate.subjectKey}</dd>
            <dt>Issuer signature algorithm</dt>
            <dd>{capture.certificate.issuerSignature}</dd>
          </dl>
        ) : (
          <p>Certificate metadata is unavailable for this observation.</p>
        )}
      </section>
      <p>
        The issuer signature describes how the issuer signed the certificate.
        The subject public key is the key certified for the endpoint. A
        completed handshake observation covers one client at one time. Assess
        other clients or configurations separately, and use a separate
        certificate validation check.
      </p>
      <p>
        <a href="https://www.rfc-editor.org/rfc/rfc8446.html#section-4.1.3">
          RFC 8446 · ServerHello
        </a>
        {" · "}
        <a href="https://www.rfc-editor.org/rfc/rfc5280.html#section-4.1">
          RFC 5280 · Certificate fields
        </a>
      </p>
    </section>
  );
}
