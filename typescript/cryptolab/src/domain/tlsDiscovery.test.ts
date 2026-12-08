import { expect, it } from "vitest";
import { compareObservedTlsVersion } from "./tlsDiscovery";

it.each([
  ["TLS 1.3", ["TLS 1.3"], "allowed"],
  ["TLS 1.2", ["TLS 1.3"], "outside-policy"],
  [null, ["TLS 1.3"], "unobserved"],
])(
  "evaluates observation %s against the listed versions",
  (observed, allowed, status) => {
    expect(compareObservedTlsVersion(observed, allowed)).toBe(status);
  },
);
