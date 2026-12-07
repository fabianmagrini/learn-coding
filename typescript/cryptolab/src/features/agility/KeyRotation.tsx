import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  initialWriter,
  inspectRead,
  rotateWriter,
  writeHeader,
  type RecordHeader,
} from "../../domain/rotationModel";

export function KeyRotation() {
  const [writer, setWriter] = useState(initialWriter);
  const [records, setRecords] = useState<readonly RecordHeader[]>([]);
  const [activeOnly, setActiveOnly] = useState(false);
  const retainedKeys = activeOnly ? [writer.keyId] : writer.retainedKeys;

  return (
    <section className="panel lesson-stack" aria-labelledby="key-rotation">
      <h2 id="key-rotation">Rotate keys and read versioned records</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> The format version tells the
        reader how to interpret the record. The key ID identifies the exact key
        used for the write. Rotating the writer changes new records while
        existing records retain their original metadata.
      </p>
      <p role="status">
        Writer uses format v{writer.version} and key K{writer.keyId}. Records
        written: {records.length}.
      </p>
      <div className="lesson-navigation">
        <button
          className="primary"
          onClick={() =>
            setRecords((current) => [...current, writeHeader(writer)])
          }
        >
          Write sample record
        </button>
        <button className="ghost" onClick={() => setWriter(rotateWriter)}>
          Rotate writer key
        </button>
      </div>
      <label>
        <input
          type="checkbox"
          checked={writer.version === 2}
          onChange={(event) =>
            setWriter({ ...writer, version: event.target.checked ? 2 : 1 })
          }
        />{" "}
        Write format v2
      </label>
      <label>
        <input
          type="checkbox"
          checked={activeOnly}
          onChange={(event) => setActiveOnly(event.target.checked)}
        />{" "}
        Simulate a reader retaining only the active key
      </label>
      <table className="hybrid-compatibility-table">
        <caption>Synthetic record headers and read outcomes</caption>
        <thead>
          <tr>
            <th scope="col">Record</th>
            <th scope="col">Format</th>
            <th scope="col">Key</th>
            <th scope="col">Read outcome</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => (
            <tr key={index}>
              <th scope="row">Record {index + 1}</th>
              <td>v{record.version}</td>
              <td>K{record.keyId}</td>
              <td>{inspectRead(record, retainedKeys)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Write a record, rotate, then write again. Change the format without
        rotating to see that the two fields are independent. Restrict the
        simulated reader to the active key to see which old records lose access.
        The exercise uses metadata fixtures and performs no encryption or key
        deletion.
      </p>
      <div>
        <button
          className="ghost"
          onClick={() => {
            setWriter(initialWriter);
            setRecords([]);
            setActiveOnly(false);
          }}
        >
          Reset rotation exercise
        </button>
      </div>
    </section>
  );
}
