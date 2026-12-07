import { expect, it } from "vitest";
import { compareTranscriptKeys } from "./transcriptBinding";

it.each([
  ["identical", true],
  ["edited", false],
  ["reordered", false],
] as const)(
  "compares derived outputs for %s transcripts without returning key material",
  async (scenario, expected) => {
    expect(await compareTranscriptKeys(scenario)).toBe(expected);
  },
);
