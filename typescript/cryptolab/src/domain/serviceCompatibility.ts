import type { CryptoPolicy } from "./policies";

export type ServiceContract = Readonly<{
  name: string;
  agreements: readonly string[];
  signatures: readonly string[];
  canReadHistorical: boolean;
}>;

export function testServiceCompatibility(
  policy: Pick<CryptoPolicy, "keyEstablishment" | "signature">,
  services: readonly ServiceContract[],
) {
  const results = services.map((service) => ({
    service: service.name,
    checks: [
      {
        name: "Key establishment",
        passed: service.agreements.includes(policy.keyEstablishment),
      },
      {
        name: "Signature verification",
        passed: service.signatures.includes(policy.signature),
      },
      { name: "Historical record read", passed: service.canReadHistorical },
    ],
  }));
  return {
    results,
    ready:
      results.length > 0 &&
      results.every(({ checks }) => checks.every(({ passed }) => passed)),
  };
}
