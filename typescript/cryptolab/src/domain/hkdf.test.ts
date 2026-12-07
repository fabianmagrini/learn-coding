import { expect, it } from "vitest";
import { toHex } from "./encoding";
import { compareHkdfContexts, deriveHkdf } from "./hkdf";

it("matches the RFC 5869 Appendix A.1 known answer", async () => {
  const input = new Uint8Array(22).fill(0x0b);
  const salt = Uint8Array.from({ length: 13 }, (_, i) => i);
  const info = Uint8Array.from({ length: 10 }, (_, i) => 0xf0 + i);
  const output = await deriveHkdf(input, salt, info, 42 * 8);
  expect(toHex(new Uint8Array(output))).toBe(
    "3cb25f25faacd57a90434f64d0362f2a2d2d0a90cf1a5a4c5db02d56ecc4c5bf34007208d5b887185865",
  );
});

it("compares repeat, salt, and context without returning derived material", async () => {
  expect(await compareHkdfContexts()).toEqual({
    repeatMatches: true,
    saltChangesOutput: true,
    infoChangesOutput: true,
  });
});
