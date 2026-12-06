import { Play } from "lucide-react";
import { useState } from "react";
import {
  AlgorithmStrip,
  ConceptCard,
  LabShell,
  Pill,
} from "../../components/LabUi";
import {
  aesGcmRoundTrip,
  ecdsaSignAndVerify,
} from "../../domain/classicalCrypto";
import { sha256Text } from "../../domain/hash";
import { ExperimentRuntime } from "../experiments";
import { Sha256Lesson } from "./Sha256Lesson";

type SupportedExperiment = "SHA-256" | "AES-256-GCM" | "ECDSA";
const algorithms = [
  "AES-256-GCM",
  "RSA",
  "ECDSA",
  "X25519",
  "SHA-256",
  "HMAC",
  "HKDF",
];

export function ClassicalLab() {
  const [message, setMessage] = useState("Transfer $250.00 to account ••8842");
  const [active, setActive] = useState<SupportedExperiment>("SHA-256");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("Ready");

  function select(item: string) {
    if (item === "SHA-256" || item === "AES-256-GCM" || item === "ECDSA") {
      setActive(item);
      setOutput("");
      setStatus("Ready");
    }
  }

  async function run() {
    setStatus("Running");
    try {
      if (active === "SHA-256") setOutput(await sha256Text(message));
      if (active === "AES-256-GCM") {
        const result = await aesGcmRoundTrip(message);
        setOutput(
          `IV ${result.ivHex}\nCiphertext ${result.ciphertextHex}\nDecrypted ${result.decryptedText}`,
        );
      }
      if (active === "ECDSA") {
        const result = await ecdsaSignAndVerify(message);
        setOutput(
          `Signature ${result.signatureHex}\nOriginal verified ${result.verified}\nTampered rejected ${result.tamperedMessageRejected}`,
        );
      }
      setStatus("Verified");
    } catch {
      setStatus("Failed");
    }
  }

  const copy =
    active === "SHA-256"
      ? [
          "SHA-256 message fingerprint",
          "Generate digest",
          "A hash maps arbitrary data to a fixed-size fingerprint.",
        ]
      : active === "AES-256-GCM"
        ? [
            "AES-256-GCM authenticated encryption",
            "Encrypt & decrypt",
            "Authenticated encryption protects confidentiality and detects modification.",
          ]
        : [
            "ECDSA P-256 digital signature",
            "Sign & verify",
            "A signature authenticates a message and fails when that message is modified.",
          ];

  return (
    <LabShell
      no="01"
      title="Classical cryptography"
      sub="Build intuition for the primitives that secure today’s systems."
      tag="LIVE WEB CRYPTO"
    >
      <details className="panel">
        <summary>Open guided SHA-256 lesson</summary>
        <Sha256Lesson />
      </details>
      <div className="experiment-layout">
        <section className="panel experiment">
          <div className="panel-head">
            <div>
              <span className="eyebrow">{active}</span>
              <h2>{copy[0]}</h2>
            </div>
            <Pill
              tone={
                status === "Verified"
                  ? "green"
                  : status === "Failed"
                    ? "red"
                    : "blue"
              }
            >
              {status}
            </Pill>
          </div>
          <label htmlFor="classical-message">MESSAGE</label>
          <textarea
            id="classical-message"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              setStatus("Modified");
            }}
          />
          <button className="primary" onClick={run}>
            <Play size={15} /> {copy[1]}
          </button>
          {output && (
            <div className="output">
              <span>EXPERIMENT EVIDENCE</span>
              <code>{output}</code>
              <small>
                Private keys are non-extractable and exist only for this browser
                experiment.
              </small>
            </div>
          )}
        </section>
        <ConceptCard
          title={`Why ${active} matters`}
          text={copy[2]}
          items={
            active === "AES-256-GCM"
              ? ["Confidentiality", "Integrity", "Fresh 96-bit IV"]
              : active === "ECDSA"
                ? ["Authenticity", "Integrity", "Tamper rejection"]
                : [
                    "Integrity checks",
                    "Digital signature input",
                    "Content addressing",
                  ]
          }
        />
      </div>
      <AlgorithmStrip active={active} items={algorithms} onSelect={select} />
      <ExperimentRuntime message={message} />
    </LabShell>
  );
}
