import { compareObservedTlsVersion } from "./tlsDiscovery";

export type TlsAcceptanceCase = {
  name: string;
  observed: string | null;
  expected: ReturnType<typeof compareObservedTlsVersion>;
};

export function generateTlsAcceptanceTests(
  required: string,
  retired: string,
): TlsAcceptanceCase[] {
  return [
    { name: "Required version", observed: required, expected: "allowed" },
    { name: "Retired version", observed: retired, expected: "outside-policy" },
    { name: "Missing observation", observed: null, expected: "unobserved" },
  ];
}

export function verifyTlsProposal(
  cases: readonly TlsAcceptanceCase[],
  allowed: readonly string[],
) {
  return cases.map((test) => {
    const actual = compareObservedTlsVersion(test.observed, allowed);
    return { ...test, actual, passed: actual === test.expected };
  });
}
