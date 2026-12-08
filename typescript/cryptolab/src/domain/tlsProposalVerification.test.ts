import { expect, it } from "vitest";
import {
  generateTlsAcceptanceTests,
  verifyTlsProposal,
} from "./tlsProposalVerification";

it("keeps expectations independent of the allowed versions in the proposal", () => {
  const cases = generateTlsAcceptanceTests("TLS 1.3", "TLS 1.2");
  expect(cases.map(({ observed, expected }) => [observed, expected])).toEqual([
    ["TLS 1.3", "allowed"],
    ["TLS 1.2", "outside-policy"],
    [null, "unobserved"],
  ]);
  expect(
    verifyTlsProposal(cases, ["TLS 1.2", "TLS 1.3"]).map(
      ({ actual, passed }) => [actual, passed],
    ),
  ).toEqual([
    ["allowed", true],
    ["allowed", false],
    ["unobserved", true],
  ]);
  expect(
    verifyTlsProposal(cases, ["TLS 1.3"]).every(({ passed }) => passed),
  ).toBe(true);
});
