import type { CryptoPolicy } from "./policies";

export type ProviderCapabilities = Readonly<{
  id: string;
  name: string;
  keyEstablishment: readonly string[];
  signatures: readonly string[];
  available: boolean;
}>;

/** Registry order is preference order. A provider must satisfy the entire profile. */
export function selectPolicyProvider(
  policy: Pick<CryptoPolicy, "keyEstablishment" | "signature">,
  providers: readonly ProviderCapabilities[],
) {
  const candidates = providers.map((provider) => {
    const reasons: string[] = [];
    if (!provider.available) reasons.push("Provider unavailable");
    if (!provider.keyEstablishment.includes(policy.keyEstablishment))
      reasons.push(`Missing ${policy.keyEstablishment} key establishment`);
    if (!provider.signatures.includes(policy.signature))
      reasons.push(`Missing ${policy.signature} signatures`);
    return { provider, reasons };
  });
  return {
    candidates,
    selected: candidates.find(({ reasons }) => reasons.length === 0)?.provider,
  };
}
