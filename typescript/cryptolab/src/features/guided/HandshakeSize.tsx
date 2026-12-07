import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import {
  compareHandshakePayloads,
  keySharePayloads,
} from "../../domain/handshakeSize";

const profiles = [
  { label: "Smaller example", chain: 1800, signature: 72 },
  { label: "Larger example", chain: 5200, signature: 2400 },
] as const;

export function HandshakeSize() {
  const [profile, setProfile] = useState<(typeof profiles)[number]>(
    profiles[0],
  );
  const total = compareHandshakePayloads(profile.chain, profile.signature);
  const rows = [
    [
      "Client key share",
      keySharePayloads.classical.client,
      keySharePayloads.hybrid.client,
    ],
    [
      "Server key share",
      keySharePayloads.classical.server,
      keySharePayloads.hybrid.server,
    ],
    ["Certificate chain fixture", profile.chain, profile.chain],
    [
      "CertificateVerify signature fixture",
      profile.signature,
      profile.signature,
    ],
    ["Selected payload subtotal", total.classical, total.hybrid],
  ] as const;
  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="handshake-size"
    >
      <h2 id="handshake-size">Compare handshake payload sizes</h2>
      <p>
        The X25519 share lengths come from RFC 8446. The hybrid share lengths
        come from the pinned IETF draft. <ProvenanceLabel kind="illustrative" />{" "}
        Certificate and signature sizes below are fixtures applied equally to
        both columns.
      </p>
      <fieldset className="choice-group">
        <legend>Authentication payload fixture</legend>
        {profiles.map((item) => (
          <label key={item.label}>
            <input
              type="radio"
              name="handshake-size-profile"
              checked={profile === item}
              onChange={() => setProfile(item)}
            />{" "}
            {item.label}
          </label>
        ))}
      </fieldset>
      <table className="hybrid-compatibility-table">
        <caption>Selected handshake payloads in bytes</caption>
        <thead>
          <tr>
            <th scope="col">Payload</th>
            <th scope="col">X25519</th>
            <th scope="col">X25519MLKEM768</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, classical, hybrid]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{classical}</td>
              <td>{hybrid}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p role="status">
        <ProvenanceLabel kind="derived" /> Hybrid key shares add {total.added}{" "}
        bytes at either authentication fixture.
      </p>
      <p>
        Changing the key establishment group and changing certificate or
        signature algorithms are separate decisions. These subtotals exclude TLS
        headers, length fields, other extensions, other messages, and transport
        overhead. Use a trace of the actual configuration to determine wire
        size.
      </p>
      <p>
        <a href="https://www.rfc-editor.org/rfc/rfc8446.html#section-4.2.8.2">
          RFC 8446 §4.2.8.2 (X25519)
        </a>
        {" · "}
        <a href="https://datatracker.ietf.org/doc/html/draft-ietf-tls-ecdhe-mlkem-05#section-4">
          IETF hybrid TLS draft §4 (hybrid shares)
        </a>
      </p>
    </section>
  );
}
