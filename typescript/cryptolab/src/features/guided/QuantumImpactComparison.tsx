import { useState } from "react";
import { ChoiceActivity, ProvenanceLabel } from "../../components/LearningUi";

const choices = [
  ["cipher", "Change only the AES key size."],
  ["agreement", "Migrate ECDH and keep the RSA signature path out of scope."],
  ["both", "Plan migrations for ECDH and RSA, and review AES separately."],
] as const;

const explanations = new Map([
  [
    "cipher",
    "A larger AES key does not repair the public-key assumptions used for agreement or authentication.",
  ],
  [
    "agreement",
    "Key establishment and authentication are separate. The RSA signature path still depends on a quantum-vulnerable public-key assumption.",
  ],
  [
    "both",
    "This covers both quantum-vulnerable public-key paths and evaluates the symmetric cipher under its own requirements.",
  ],
]);

export function QuantumImpactComparison() {
  const [choice, setChoice] = useState<string>();

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="quantum-impact"
    >
      <h2 id="quantum-impact">Compare symmetric and asymmetric impact</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> Assume access to a sufficiently
        capable fault-tolerant quantum computer. Compare the kind of work it
        would change for each primitive.
      </p>
      <dl>
        <dt>Symmetric encryption · AES</dt>
        <dd>
          Grover speeds up generic key search in an ideal query model. The model
          counts calls to a key-checking procedure. Real attack cost also
          depends on implementing those checks and running the circuit.
        </dd>
        <dt>Public-key cryptography · RSA and ECDH</dt>
        <dd>
          Shor targets the mathematical problems these systems rely on.
          Factoring undermines RSA, and solving elliptic-curve discrete
          logarithms undermines ECDH.
        </dd>
      </dl>
      <p>
        <ProvenanceLabel kind="illustrative" /> A service uses AES for bulk
        encryption, ECDH to establish keys, and RSA signatures to authenticate
        the exchange.
      </p>
      <ChoiceActivity
        name="quantum-impact-plan"
        prompt="Which migration plan addresses the public-key exposure?"
        choices={choices}
        selected={choice}
        onSelect={setChoice}
      />
      <div role="status">
        {choice && (
          <p>
            <strong>{choice === "both" ? "Correct." : "Try again."}</strong>{" "}
            {explanations.get(choice)}
          </p>
        )}
      </div>
      <p>
        <a href="https://arxiv.org/abs/quant-ph/9508027">
          Shor’s original paper
        </a>
        {" · "}
        <a href="https://arxiv.org/abs/quant-ph/9605043">
          Grover’s original paper
        </a>
        {" · "}
        <a href="https://csrc.nist.gov/projects/post-quantum-cryptography/faqs">
          NIST PQC FAQ
        </a>
      </p>
    </section>
  );
}
