import { describe, expect, it } from "vitest";
import {
  advanceKemStep,
  getKemStep,
  ML_KEM_768_STEP_COUNT,
  mlKem768Steps,
} from "./kem";

describe("ML-KEM learning sequence", () => {
  it("contains the documented number of steps", () => {
    expect(mlKem768Steps).toHaveLength(ML_KEM_768_STEP_COUNT);
  });

  it("advances without exceeding the final step", () => {
    expect(advanceKemStep(0)).toBe(1);
    expect(advanceKemStep(4)).toBe(4);
    expect(advanceKemStep(99)).toBe(4);
  });

  it("normalizes invalid negative state and rejects invalid lookups", () => {
    expect(advanceKemStep(-3)).toBe(0);
    expect(getKemStep(0)).toBeUndefined();
    expect(getKemStep(5)).toBeUndefined();
    expect(getKemStep(1)?.packetLabel).toBe("Public key");
  });
});
