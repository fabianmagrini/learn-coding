import { CircleDot, RefreshCw } from "lucide-react";
import { useState } from "react";
import { LabShell, Pill } from "../../components/LabUi";
import { signatureData } from "../../data";

export function BenchmarkLab() {
  const [running, setRunning] = useState(false);
  const [factor, setFactor] = useState(1);

  function run() {
    setRunning(true);
    setTimeout(() => {
      setFactor(0.92 + Math.random() * 0.16);
      setRunning(false);
    }, 700);
  }

  return (
    <LabShell
      no="05"
      title="Cryptographic benchmarking"
      sub="Measure the resource costs hidden behind an algorithm choice."
      tag="SYNTHETIC RUNTIME"
    >
      <div className="benchmark-head">
        <div>
          <Pill tone="amber">Size comparison</Pill>
          <h2>Digital signature payload</h2>
          <p>Raw signature bytes, excluding protocol and encoding overhead.</p>
        </div>
        <button className="primary" onClick={run}>
          <RefreshCw size={15} className={running ? "spin" : ""} />
          {running ? "Running…" : "Run benchmark"}
        </button>
      </div>
      <section className="panel chart">
        {signatureData.map((item) => (
          <div className="bar-row" key={item.name}>
            <span>{item.name}</span>
            <div>
              <i
                style={{
                  width: `${Math.max(2, (item.bytes / 7856) * 100 * factor)}%`,
                }}
                className={item.family === "PQC" ? "pqc-bar" : ""}
              />
            </div>
            <strong>
              {Math.round(item.bytes * factor).toLocaleString()} B
            </strong>
          </div>
        ))}
      </section>
      <div className="callout">
        <CircleDot />
        <div>
          <strong>Compare properties, not just bytes.</strong>
          <p>
            These schemes do not provide identical security levels, assumptions,
            or operational characteristics.
          </p>
        </div>
      </div>
    </LabShell>
  );
}
