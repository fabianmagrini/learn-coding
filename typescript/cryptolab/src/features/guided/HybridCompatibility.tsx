import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { planHybridConnection } from "../../domain/hybridCompatibility";

const peers = [
  {
    id: "dual",
    label: "Hybrid and classical",
    groups: ["hybrid", "classical"],
  },
  { id: "hybrid", label: "Hybrid only", groups: ["hybrid"] },
  { id: "classical", label: "Classical only", groups: ["classical"] },
] as const;

export function HybridCompatibility() {
  const [requiresHybrid, setRequiresHybrid] = useState(true);
  const policy = requiresHybrid ? "hybrid-required" : "classical-permitted";
  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="hybrid-compatibility"
    >
      <h2 id="hybrid-compatibility">Compare peer compatibility</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> Compare synthetic clients and
        servers that support different negotiation groups. This model prefers
        hybrid when both peers support it and assumes peer authentication and
        transcript verification have passed.
      </p>
      <label>
        <input
          type="checkbox"
          checked={requiresHybrid}
          onChange={(event) => setRequiresHybrid(event.target.checked)}
        />{" "}
        Require hybrid
      </label>
      <p role="status">
        {requiresHybrid
          ? "Client policy requires hybrid."
          : "Client policy permits authenticated classical fallback."}
      </p>
      <table className="hybrid-compatibility-table">
        <caption>Negotiation outcomes by client and server capability</caption>
        <thead>
          <tr>
            <th scope="col">Client capability</th>
            {peers.map((peer) => (
              <th scope="col" key={peer.id}>
                Server: {peer.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {peers.map((client) => (
            <tr key={client.id}>
              <th scope="row">{client.label}</th>
              {peers.map((server) => (
                <td key={server.id}>
                  {planHybridConnection(client.groups, server.groups, policy)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Compare a dual-capable client with a classical-only server under both
        policies. Then try a hybrid-only client with the same server. Permitting
        fallback cannot create a shared group. The matrix uses capability
        profiles, so it makes no claims about specific products or versions.{" "}
        <a href="https://www.rfc-editor.org/rfc/rfc8446.html#section-9.3">
          RFC 8446 §9.3
        </a>
      </p>
    </section>
  );
}
