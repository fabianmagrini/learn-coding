import { Play } from "lucide-react";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  AlgorithmStrip,
  ConceptCard,
  LabShell,
  Pill,
} from "../../components/LabUi";
import {
  aesGcmRoundTrip,
  ecdsaSignAndVerify,
  runAesGcmExample,
} from "../../domain/classicalCrypto";
import { sha256Text } from "../../domain/hash";
import { ExperimentRuntime } from "../experiments";
import { ExperimentLesson } from "../../components/ExperimentLesson";
import { sha256Lesson } from "../../learning/sha256Lesson";
import { hmacLesson } from "../../learning/hmacLesson";
import { runHmacExample } from "../../domain/hmac";
import { compareHkdfContexts } from "../../domain/hkdf";
import { hkdfLesson } from "../../learning/hkdfLesson";
import { aesGcmLesson } from "../../learning/aesGcmLesson";
import { ecdsaLesson } from "../../learning/ecdsaLesson";
import { x25519Lesson } from "../../learning/x25519Lesson";
import { runX25519Example } from "../../domain/x25519";
import { runRsaExample } from "../../domain/rsa";
import { rsaLesson } from "../../learning/rsaLesson";

async function inspectRsa() {
  const run = await runRsaExample();
  return {
    artifacts: [
      `${run.modulusLength} bits`,
      `${run.ciphertextBytes} bytes`,
      `${run.signatureBytes} bytes`,
    ],
    observations: [
      run.recovered
        ? "OAEP: original message recovered."
        : "OAEP: recovered message differs.",
      run.verified
        ? "PSS: original signature verified."
        : "PSS: original signature rejected.",
    ],
    challenge: run.editedRejected
      ? "PSS: edited message rejected."
      : "PSS: edited message unexpectedly verified.",
  };
}

async function inspectX25519() {
  const result = await runX25519Example();
  return {
    artifacts: [
      result.alicePublicHex,
      result.bobPublicHex,
      `${result.sharedBytes} bytes`,
    ],
    observations: [
      `Shared material: ${result.sharedMatches ? "matches" : "differs"}.`,
      `HKDF outputs: ${result.derivedMatches ? "match" : "differ"}.`,
    ],
    challenge: `Fresh Alice key: shared material ${result.freshMaterialDiffers ? "differs" : "matches"}.`,
  };
}

async function inspectEcdsa() {
  const { signatureHex, verified, tamperedMessageRejected } =
    await ecdsaSignAndVerify("Approve sample request");
  return {
    artifacts: [signatureHex],
    observations: [
      verified ? "Original message: verified." : "Original message: rejected.",
    ],
    challenge: tamperedMessageRejected
      ? "Edited message: rejected."
      : "Edited message: unexpectedly verified.",
  };
}

async function inspectAesGcm() {
  const {
    nonce,
    ciphertext,
    tag,
    aad,
    restored,
    ciphertextRejected,
    tagRejected,
    aadRejected,
  } = await runAesGcmExample();
  const outcome = (rejected: boolean) =>
    rejected ? "rejected" : "unexpectedly accepted";
  return {
    artifacts: [nonce, ciphertext, tag, aad],
    observations: [
      restored
        ? "Original message authenticated and recovered."
        : "Original message did not match.",
    ],
    challenge: `Changed ciphertext: ${outcome(ciphertextRejected)}. Changed tag: ${outcome(tagRejected)}. Changed associated data: ${outcome(aadRejected)}.`,
  };
}

async function inspectHkdf() {
  const { repeatMatches, saltChangesOutput, infoChangesOutput } =
    await compareHkdfContexts();
  return {
    artifacts: ["256 bits"],
    observations: [
      `Identical inputs: outputs ${repeatMatches ? "match" : "differ"}.`,
    ],
    challenge: `Salt changed: outputs ${saltChangesOutput ? "differ" : "match"}. Info changed: outputs ${infoChangesOutput ? "differ" : "match"}.`,
  };
}

async function compareDigests() {
  const [original, repeated, edited] = await Promise.all(
    ["abc", "abc", "abd"].map((message) => sha256Text(message)),
  );
  const changedBits = Array.from(original).reduce((count, digit, index) => {
    const xor = parseInt(digit, 16) ^ parseInt(edited[index], 16);
    return count + xor.toString(2).replaceAll("0", "").length;
  }, 0);
  return {
    artifacts: [original, edited],
    observations: [
      original === repeated
        ? "Repeated input produced the same digest."
        : "Repeated input produced a different digest.",
      `${changedBits} of 256 bits changed.`,
    ],
    challenge: `This edit changed ${changedBits} bits. An edit can change more or fewer than half the bits.`,
  };
}

async function inspectHmac() {
  const { tag, original, edited, wrongKey } = await runHmacExample();
  return {
    artifacts: [tag],
    observations: [
      `Original message and key: ${original ? "verified" : "rejected"}.`,
    ],
    challenge: `Edited message: ${edited ? "verified" : "rejected"}. Different key: ${wrongKey ? "verified" : "rejected"}.`,
  };
}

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
  const { hash } = useLocation();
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
      <details
        className="panel"
        id="sha-256-lesson"
        open={hash === "#sha-256-lesson" || undefined}
      >
        <summary>Open guided SHA-256 lesson</summary>
        <ExperimentLesson
          lesson={sha256Lesson}
          experiment={compareDigests}
          runLabel="Run SHA-256 comparison"
          success="Three digests generated."
          challengeLabel="Check the changed-bit count"
          exportLabel="Export SHA-256 progress"
          glossaryTerm="Digest"
          nextRoute="/labs/pqc"
          depthNotes={{
            engineering:
              "Matching digests require matching input bytes. These samples are encoded as UTF-8.",
            mathematical:
              "A 256-bit output has 2 to the power of 256 possible values. Multiple inputs can map to the same digest.",
            enterprise:
              "When verifying a download, obtain the expected digest through a trusted channel.",
          }}
        />
      </details>
      <details
        className="panel"
        id="hmac-lesson"
        open={hash === "#hmac-lesson" || undefined}
      >
        <summary>Open guided HMAC lesson</summary>
        <ExperimentLesson
          lesson={hmacLesson}
          experiment={inspectHmac}
          runLabel="Generate and verify HMAC"
          success="Tag generated and verification checks run."
          challengeLabel="Check message and key changes"
          exportLabel="Export HMAC progress"
          depthNotes={{
            engineering:
              "Verify the exact bytes sent by the producer, including any encoding and line endings.",
            mathematical:
              "HMAC applies the hash in two stages using different key-derived pads.",
            enterprise:
              "Use digital signatures when verifiers must be independent of the signer’s private key.",
          }}
        />
      </details>
      <details
        className="panel"
        id="hkdf-lesson"
        open={hash === "#hkdf-lesson" || undefined}
      >
        <summary>Open guided HKDF lesson</summary>
        <ExperimentLesson
          lesson={hkdfLesson}
          experiment={inspectHkdf}
          runLabel="Run HKDF comparison"
          success="Four derivations compared."
          challengeLabel="Compare salt and info changes"
          exportLabel="Export HKDF progress"
          glossaryTerm="HKDF"
          depthNotes={{
            engineering:
              "Encode context labels consistently on every peer that needs to derive the same key.",
            mathematical:
              "Expand generates successive output blocks using HMAC, a block counter, and the prior block.",
            enterprise:
              "Document and version purpose labels so protocols agree on the meaning of each derived key.",
          }}
        />
      </details>
      <details
        className="panel"
        id="aes-gcm-lesson"
        open={hash === "#aes-gcm-lesson" || undefined}
      >
        <summary>Open guided AES-256-GCM lesson</summary>
        <ExperimentLesson
          lesson={aesGcmLesson}
          experiment={inspectAesGcm}
          runLabel="Run authenticated encryption"
          success="Encryption and verification checks ran."
          challengeLabel="Compare tampering results"
          exportLabel="Export AES-256-GCM progress"
          glossaryTerm="AEAD"
          depthNotes={{
            engineering:
              "The receiver must supply the original nonce and exact associated data bytes to decrypt.",
            mathematical:
              "GCM combines counter-mode encryption with a polynomial hash over ciphertext and associated data.",
            enterprise:
              "Plan nonce allocation across writers, restarts, and key rotations.",
          }}
        />
      </details>
      <details
        className="panel"
        id="ecdsa-lesson"
        open={hash === "#ecdsa-lesson" || undefined}
      >
        <summary>Open guided ECDSA P-256 lesson</summary>
        <ExperimentLesson
          lesson={ecdsaLesson}
          experiment={inspectEcdsa}
          runLabel="Sign and verify sample"
          success="Signature and verification checks ran."
          challengeLabel="Check the edited message"
          exportLabel="Export ECDSA progress"
          depthNotes={{
            engineering:
              "Sign and verify the same serialized bytes. Even a trailing newline can change verification.",
            mathematical:
              "An ECDSA signature consists of two integers, r and s. Keep the per-message secret used in their computation private.",
            enterprise:
              "Use certificates or another trusted distribution process to bind a verification key to a signer.",
          }}
        />
      </details>
      <details
        className="panel"
        id="x25519"
        open={hash === "#x25519" || undefined}
      >
        <summary>Open guided X25519 lesson</summary>
        <ExperimentLesson
          lesson={x25519Lesson}
          experiment={inspectX25519}
          runLabel="Run X25519 agreement"
          success="Agreement and derivation checks ran."
          challengeLabel="Compare a fresh key"
          exportLabel="Export X25519 progress"
          nextRoute="/labs/pqc"
          depthNotes={{
            engineering:
              "Use the authenticated protocol’s transcript and KDF rules; the browser run only illustrates local agreement.",
            enterprise:
              "Verify how the protocol authenticates peers and manages ephemeral keys before making forward secrecy claims.",
          }}
        />
      </details>
      <details
        className="panel"
        id="rsa-lesson"
        open={hash === "#rsa-lesson" || undefined}
      >
        <summary>Open guided RSA lesson</summary>
        <ExperimentLesson
          lesson={rsaLesson}
          experiment={inspectRsa}
          runLabel="Run OAEP and PSS"
          success="Encryption and signature checks ran."
          challengeLabel="Verify the edited message"
          exportLabel="Export RSA progress"
          nextRoute="/labs/pqc"
          depthNotes={{
            engineering:
              "OAEP limits input length. With RSA-2048 and SHA-256 the limit is 256 − 2 × 32 − 2 = 190 bytes.",
            mathematical:
              "Illustrative arithmetic: 3 cubed modulo 10 is 7. Real RSA uses a large modulus and encoded inputs.",
            enterprise:
              "Inventory RSA encryption and signing separately. They serve different purposes and can require different migration paths.",
          }}
        />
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
