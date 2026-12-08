import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import { compareHandshakePayloads } from "../../domain/handshakeSize";
import { compactTokenBudget } from "../../domain/protocolBudget";

export function ProtocolBudget() {
  const [chain, setChain] = useState(1800);
  const [signature, setSignature] = useState(64);
  const [limit, setLimit] = useState(1024);
  const tls = compareHandshakePayloads(chain, 72);
  const jwt = compactTokenBudget(32, 256, signature, limit);
  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="protocol-budget"
    >
      <h2 id="protocol-budget">Compare protocol byte budgets</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Certificate-chain sizes, sample
        token dimensions, and HTTP field limits are teaching inputs.
      </p>
      <p>
        <ProvenanceLabel kind="derived" /> The byte totals use those inputs
        together with the linked share lengths and encoding rules.
      </p>
      <section aria-labelledby="tls-budget">
        <h3 id="tls-budget">TLS shares and certificate chain</h3>
        <label>
          Certificate chain fixture{" "}
          <select
            value={chain}
            onChange={(event) => setChain(Number(event.target.value))}
          >
            <option value={1800}>1800 bytes</option>
            <option value={5200}>5200 bytes</option>
          </select>
        </label>
        <p role="status">
          Selected TLS artifacts: {tls.classical} bytes with X25519 and{" "}
          {tls.hybrid} bytes with X25519MLKEM768.
        </p>
        <p>
          Each subtotal includes the two raw shares, the selected chain, and a
          fixed illustrative 72-byte CertificateVerify signature. TLS framing
          and other handshake messages are separate costs.
        </p>
      </section>
      <section aria-labelledby="jwt-budget">
        <h3 id="jwt-budget">Signed JWT and HTTP field value</h3>
        <label>
          Raw signature fixture{" "}
          <select
            value={signature}
            onChange={(event) => setSignature(Number(event.target.value))}
          >
            <option value={64}>64 bytes</option>
            <option value={2420}>2420 bytes</option>
          </select>
        </label>{" "}
        <label>
          Authorization value limit{" "}
          <select
            value={limit}
            onChange={(event) => setLimit(Number(event.target.value))}
          >
            <option value={1024}>1024 bytes</option>
            <option value={4096}>4096 bytes</option>
          </select>
        </label>
        <p role="status">
          Compact token: {jwt.token} bytes. Authorization value:{" "}
          {jwt.authorizationValue} bytes.{" "}
          {jwt.fits ? "Fits the modeled limit." : "Exceeds the modeled limit."}
        </p>
        <p>
          The model base64url-encodes the 32-byte protected header, 256-byte
          claims payload, and signature separately, then counts two periods and
          the Bearer prefix. Signature sizes and limits are illustrative inputs.
          Real deployments also need to check other headers and intermediary
          limits.
        </p>
      </section>
      <p>
        <a href="https://www.rfc-editor.org/rfc/rfc8446.html#section-4.4">
          TLS authentication
        </a>
        {" · "}
        <a href="https://datatracker.ietf.org/doc/html/draft-ietf-tls-ecdhe-mlkem-05#section-4">
          Hybrid shares
        </a>
        {" · "}
        <a href="https://www.rfc-editor.org/rfc/rfc7515.html#section-3.1">
          JWS Compact Serialization
        </a>
        {" · "}
        <a href="https://www.rfc-editor.org/rfc/rfc9110.html#section-5.4">
          HTTP field limits
        </a>
      </p>
    </section>
  );
}
