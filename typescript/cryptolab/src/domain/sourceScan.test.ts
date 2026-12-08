import { expect, it } from "vitest";
import source from "../../fixtures/learning/source-scan.js.txt?raw";
import { scanToyCryptoSource } from "./sourceScan";

it("locates the literal and unresolved call sites in the walkthrough", () => {
  expect(scanToyCryptoSource(source)).toEqual([
    { line: 6, api: "createHash", argument: "sha256", kind: "literal" },
    {
      line: 7,
      api: "createCipheriv",
      argument: "aes-256-gcm",
      kind: "literal",
    },
    {
      line: 9,
      api: "createHash",
      argument: "selectedDigest",
      kind: "unresolved",
    },
  ]);
});

it("ignores whole-line comments, plain strings, and unsupported expressions", () => {
  const source = [
    '// const old = createHash("sha1");',
    'const label = "sha256";',
    'const computed = createHash("sha" + version);',
    "const indirect = createHash(config.digest);",
  ].join("\r\n");
  expect(scanToyCryptoSource(source)).toEqual([]);
});
