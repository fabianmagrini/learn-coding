import { useState } from "react";
import { ProvenanceLabel } from "../../components/LearningUi";
import type { CryptoPolicy } from "../../domain/policies";
import {
  selectPolicyProvider,
  type ProviderCapabilities,
} from "../../domain/providerSelection";

const providers: readonly ProviderCapabilities[] = [
  {
    id: "classical",
    name: "Classical adapter",
    keyEstablishment: ["X25519"],
    signatures: ["ECDSA"],
    available: true,
  },
  {
    id: "transition",
    name: "Transition adapter",
    keyEstablishment: ["X25519", "X25519 + ML-KEM-768"],
    signatures: ["ECDSA"],
    available: true,
  },
  {
    id: "pqc",
    name: "PQC lab adapter",
    keyEstablishment: ["ML-KEM-768"],
    signatures: ["ML-DSA-65"],
    available: true,
  },
];

export function ProviderTutorial({ policy }: { policy: CryptoPolicy }) {
  const [offline, setOffline] = useState(false);
  const { candidates, selected } = selectPolicyProvider(
    policy,
    providers.map((provider) =>
      provider.id === "transition"
        ? { ...provider, available: !offline }
        : provider,
    ),
  );
  return (
    <section className="panel lesson-stack" aria-labelledby="provider-tutorial">
      <h2 id="provider-tutorial">Select a provider by policy</h2>
      <p>
        <ProvenanceLabel kind="hypothetical" /> A policy specifies the required
        operations. The selector checks each synthetic adapter in preference
        order and chooses the first available adapter that supports both
        operations.
      </p>
      <p>
        <strong>{policy.name}</strong> requires {policy.keyEstablishment} for
        key establishment and {policy.signature} for signatures. Switch profiles
        above to compare the results.
      </p>
      <label>
        <input
          type="checkbox"
          checked={offline}
          onChange={(event) => setOffline(event.target.checked)}
        />{" "}
        Take the transition adapter offline
      </label>
      <p role="status">
        {selected
          ? `Selected: ${selected.name}.`
          : "No eligible provider. Stop and restore a policy-compliant provider."}
      </p>
      <dl>
        {candidates.map(({ provider, reasons }) => (
          <div key={provider.id}>
            <dt>{provider.name}</dt>
            <dd>
              {reasons.length
                ? reasons.join(". ")
                : "Available and meets both requirements"}
              .
            </dd>
          </div>
        ))}
      </dl>
      <p>
        Try taking the transition adapter offline with the hybrid profile
        active. The classical adapter still supports signatures, but it cannot
        satisfy the required hybrid key establishment. These fixtures describe
        no live providers and make no changes to runtime configuration.
      </p>
    </section>
  );
}
