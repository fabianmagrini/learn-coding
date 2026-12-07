import { expect, it } from "vitest";
import { compareHandshakePayloads, keySharePayloads } from "./handshakeSize";

it("accounts for both sides of the key exchange", () => {
  expect(keySharePayloads).toEqual({
    classical: { client: 32, server: 32 },
    hybrid: { client: 1216, server: 1120 },
  });
});

it.each([
  [0, 0, 64, 2336],
  [1800, 72, 1936, 4208],
  [5200, 2400, 7664, 9936],
])(
  "varies authentication payload while holding the hybrid share delta fixed",
  (chain, signature, classical, hybrid) => {
    expect(compareHandshakePayloads(chain, signature)).toEqual({
      classical,
      hybrid,
      added: 2272,
    });
  },
);
