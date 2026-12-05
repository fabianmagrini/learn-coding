import { describe, expect, it } from "vitest";
import { compatibilityFor, cryptoPolicies } from "./policies";

describe("crypto policies", () => {
  it("has stable unique identifiers", () => {
    expect(new Set(cryptoPolicies.map(({ id }) => id)).size).toBe(
      cryptoPolicies.length,
    );
  });

  it("flags the payment gateway only for the experimental PQC profile", () => {
    expect(compatibilityFor("pqc", 1)).toBe("Update required");
    expect(compatibilityFor("pqc", 0)).toBe("Compatible");
    expect(compatibilityFor("hybrid", 1)).toBe("Compatible");
    expect(compatibilityFor("classical", 1)).toBe("Compatible");
  });
});
