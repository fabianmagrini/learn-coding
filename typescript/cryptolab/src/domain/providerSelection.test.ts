import { expect, it } from "vitest";
import { selectPolicyProvider } from "./providerSelection";

it("selects the first available provider that satisfies every requirement", () => {
  const policy = {
    keyEstablishment: "X25519 + ML-KEM-768",
    signature: "ECDSA",
  };
  const provider = {
    id: "preferred",
    name: "Preferred",
    keyEstablishment: [policy.keyEstablishment],
    signatures: [policy.signature],
    available: true,
  };
  const alternate = { ...provider, id: "alternate" };
  const offline = { ...provider, available: false };
  const partial = {
    ...provider,
    id: "partial",
    keyEstablishment: [],
    signatures: [],
  };
  expect(selectPolicyProvider(policy, [provider, alternate]).selected?.id).toBe(
    "preferred",
  );
  const result = selectPolicyProvider(policy, [offline, partial, alternate]);
  expect(result.selected?.id).toBe("alternate");
  expect(result.candidates.map(({ reasons }) => reasons)).toEqual([
    ["Provider unavailable"],
    [
      "Missing X25519 + ML-KEM-768 key establishment",
      "Missing ECDSA signatures",
    ],
    [],
  ]);
  expect(
    selectPolicyProvider(policy, [offline, partial]).selected,
  ).toBeUndefined();
});
