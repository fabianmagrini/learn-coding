import { useState } from "react";
import { Link } from "react-router-dom";
import { ChoiceActivity } from "../../components/LearningUi";

export function HybridRefreshers() {
  const [answer, setAnswer] = useState<string>();
  return (
    <section className="panel lesson-stack" aria-labelledby="hybrid-refreshers">
      <h2 id="hybrid-refreshers">Before combining algorithms</h2>
      <div className="lesson-grid hybrid-refresher-links">
        <section>
          <h3>X25519 key agreement</h3>
          <p>
            Both peers send a public key. Each uses its own private key and the
            other peer’s public key to compute matching shared material locally.
          </p>
          <p>
            <Link to="/labs/classical#x25519">Open the X25519 lesson</Link>
          </p>
          <a href="https://www.rfc-editor.org/rfc/rfc7748.html#section-6.1">
            RFC 7748 §6.1
          </a>
        </section>
        <section>
          <h3>ML-KEM-768 encapsulation</h3>
          <p>
            The recipient shares an encapsulation key. The sender uses it to
            produce shared material and a ciphertext, then sends the ciphertext.
            The recipient uses its private decapsulation key to recover the
            matching material.
          </p>
          <p>
            <Link to="/labs/pqc">Open the ML-KEM-768 lesson</Link>
          </p>
          <a href="https://csrc.nist.gov/pubs/fips/203/final">NIST FIPS 203</a>
        </section>
      </div>
      <ChoiceActivity
        name="hybrid-public-values"
        prompt="Which values can travel on the public channel?"
        choices={[
          ["public", "Public keys and the ML-KEM ciphertext"],
          ["secret", "Private keys and the shared material"],
        ]}
        selected={answer}
        onSelect={setAnswer}
        feedback={
          <p role="status">
            {answer === "public"
              ? "Correct. The peers compute shared material locally."
              : "Try again. Keep private keys and shared material protected."}
          </p>
        }
      />
      <p>
        Both components establish shared material. The surrounding protocol
        authenticates peers and specifies how to combine the outputs and derive
        session keys.
      </p>
    </section>
  );
}
