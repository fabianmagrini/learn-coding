import { Check, Clock, Play, Server, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Pill } from "../../components/LabUi";
type Kind = "aead" | "signature" | "kem";
type Result = {
  id: string;
  algorithm: string;
  provider: string;
  status: "passed" | "failed";
  durationMs: number;
  artifacts: { label: string; value: string; byteLength?: number }[];
  assertions: { label: string; passed: boolean }[];
  createdAt: string;
};
const options: [Kind, string, string][] = [
  ["aead", "AES-256-GCM", "Authenticated encryption"],
  ["signature", "ECDSA P-256", "Digital signature"],
  ["kem", "ML-KEM-768", "Post-quantum KEM"],
];
export function ExperimentRuntime({ message }: { message: string }) {
  const [kind, setKind] = useState<Kind>("aead");
  const [result, setResult] = useState<Result>();
  const [status, setStatus] = useState<"idle" | "running" | "error">("idle");
  async function run() {
    setStatus("running");
    setResult(undefined);
    try {
      const response = await fetch(
        `/api/experiments/${kind}`,
        kind === "kem"
          ? { method: "POST" }
          : {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ message }),
            },
      );
      if (!response.ok) throw new Error("Experiment failed");
      setResult(await response.json());
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }
  return (
    <section className="runtime-section">
      <div className="section-title">
        <div>
          <span className="eyebrow">Provider runtime</span>
          <h2>Execute on the cryptographic service</h2>
          <p>
            Measured evidence is persisted to SQLite. Secret keys remain behind
            opaque handles.
          </p>
        </div>
        <Pill tone={status === "error" ? "red" : "green"}>
          {status === "error" ? "Provider unavailable" : "API-backed"}
        </Pill>
      </div>
      <div className="runtime-options">
        {options.map(([id, name, purpose]) => (
          <button
            key={id}
            className={kind === id ? "active" : ""}
            onClick={() => setKind(id)}
          >
            <Server size={16} />
            <span>
              <strong>{name}</strong>
              <small>{purpose}</small>
            </span>
          </button>
        ))}
      </div>
      <button className="primary" disabled={status === "running"} onClick={run}>
        <Play size={15} />
        {status === "running"
          ? "Executing…"
          : `Run ${options.find((x) => x[0] === kind)?.[1]}`}
      </button>
      {result && (
        <article className="panel runtime-result">
          <div className="panel-head">
            <div>
              <span className="eyebrow">
                EXPERIMENT {result.id.slice(0, 8)}
              </span>
              <h2>{result.algorithm}</h2>
            </div>
            <Pill tone={result.status === "passed" ? "green" : "red"}>
              {result.status}
            </Pill>
          </div>
          <div className="runtime-meta">
            <span>
              <Server /> {result.provider}
            </span>
            <span>
              <Clock /> {result.durationMs} ms
            </span>
          </div>
          <div className="runtime-assertions">
            {result.assertions.map((x) => (
              <div key={x.label} className={x.passed ? "pass" : "fail"}>
                {x.passed ? <Check /> : <ShieldCheck />}
                <span>{x.label}</span>
              </div>
            ))}
          </div>
          <div className="runtime-artifacts">
            {result.artifacts.map((x) => (
              <div key={x.label}>
                <span>
                  {x.label}
                  {x.byteLength !== undefined && (
                    <small>{x.byteLength.toLocaleString()} B</small>
                  )}
                </span>
                <code>{x.value}</code>
              </div>
            ))}
          </div>
        </article>
      )}
    </section>
  );
}
