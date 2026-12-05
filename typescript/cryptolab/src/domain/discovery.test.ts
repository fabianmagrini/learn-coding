import { describe, expect, it } from "vitest";
import { findings } from "../data";
import { filterFindings, summarizeFindings } from "./discovery";

describe("cryptographic discovery", () => {
  it("searches identifiers, algorithms, services, and migration targets case-insensitively", () => {
    expect(filterFindings(findings, "cry-014").map(({ id }) => id)).toEqual([
      "CRY-014",
    ]);
    expect(filterFindings(findings, "payment").map(({ id }) => id)).toEqual([
      "CRY-014",
    ]);
    expect(filterFindings(findings, "ml-dsa-65").map(({ id }) => id)).toEqual([
      "CRY-014",
      "CRY-045",
    ]);
  });

  it("returns a copy of all findings for a blank query", () => {
    const result = filterFindings(findings, "   ");
    expect(result).toEqual(findings);
    expect(result).not.toBe(findings);
  });

  it("summarizes severity and migration completeness", () => {
    expect(summarizeFindings(findings)).toEqual({
      total: 4,
      critical: 1,
      incomplete: 4,
    });
  });
});
