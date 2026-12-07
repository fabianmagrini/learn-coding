import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";

const stages = [
  {
    title: "ClientHello",
    direction: "Client to server",
    protection: "Before handshake encryption",
    explanation:
      "The client offers X25519MLKEM768 and sends its hybrid share: an ML-KEM-768 encapsulation key followed by its ephemeral X25519 public share.",
  },
  {
    title: "ServerHello",
    direction: "Server to client",
    protection: "Before handshake encryption",
    explanation:
      "The server selects X25519MLKEM768. Its share contains the ML-KEM-768 ciphertext followed by its ephemeral X25519 public share.",
  },
  {
    title: "Derive handshake keys",
    direction: "Local computation at both peers",
    protection: "Shared material stays local",
    explanation:
      "The client decapsulates the ciphertext and both peers compute the X25519 contribution. They join the ML-KEM shared secret before the X25519 shared secret and feed that input into the TLS key schedule, which binds handshake traffic secrets to the transcript.",
  },
  {
    title: "Server authentication",
    direction: "Server to client",
    protection: "Encrypted with server handshake keys",
    explanation:
      "Following EncryptedExtensions, the server sends Certificate and CertificateVerify. The client checks the certificate against the expected service and verifies the server’s signature over the handshake transcript up to this point.",
  },
  {
    title: "Server Finished",
    direction: "Server to client",
    protection: "Encrypted with server handshake keys",
    explanation:
      "The client verifies the Finished MAC. This confirms the handshake keys and integrity of the transcript through the preceding authentication messages.",
  },
  {
    title: "Client Finished",
    direction: "Client to server",
    protection: "Encrypted with client handshake keys",
    explanation:
      "The server verifies the client’s Finished MAC. In this walkthrough the client sends no certificate. Once the handshake completes, the peers protect application traffic using application traffic keys.",
  },
] as const;

export function HybridTlsWalkthrough() {
  const [index, setIndex] = useState(0);
  const stage = stages[index];
  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="hybrid-tls"
    >
      <h2 id="hybrid-tls">Trace a hybrid TLS handshake</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Follow a full, certificate-based
        TLS 1.3 handshake with server authentication and X25519MLKEM768. This
        walkthrough omits retries, resumption, and optional client
        authentication.
      </p>
      <nav aria-label="Hybrid TLS stages">
        <ol className="step-list">
          {stages.map((item, position) => (
            <li key={item.title}>
              <button
                type="button"
                className={index === position ? "done" : ""}
                aria-current={index === position ? "step" : undefined}
                onClick={() => setIndex(position)}
              >
                <span>{position + 1}</span>
                <strong>{item.title}</strong>
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <div aria-live="polite">
        <h3>{stage.title} details</h3>
        <p>
          {stage.direction} · {stage.protection}
        </p>
        <p>{stage.explanation}</p>
      </div>
      <div className="lesson-navigation">
        <button
          className="ghost"
          onClick={() => setIndex(index - 1)}
          disabled={index === 0}
        >
          Previous stage
        </button>
        <button
          className="primary"
          onClick={() => setIndex(index + 1)}
          disabled={index === stages.length - 1}
        >
          Next stage
        </button>
      </div>
      <p>
        <a href="https://www.rfc-editor.org/rfc/rfc8446.html#section-2">
          RFC 8446 §2 (handshake flow)
        </a>
        {" · "}
        <a href="https://datatracker.ietf.org/doc/html/draft-ietf-tls-ecdhe-mlkem-05#section-4">
          IETF hybrid TLS draft §4 (shares and secret ordering)
        </a>
      </p>
    </section>
  );
}
