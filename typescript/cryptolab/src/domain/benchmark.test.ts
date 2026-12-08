import { expect, it } from "vitest";
import { digestMethod, runDigestBenchmark } from "./benchmark";

it("excludes warm-up and times each sequential batch independently", async () => {
  let operations = 0;
  const clockReads: number[] = [];
  const samples = await runDigestBenchmark(
    async () => {
      operations++;
    },
    () => {
      clockReads.push(operations);
      return operations * 2;
    },
  );
  expect(clockReads[0]).toBe(digestMethod.warmupOperations);
  expect(clockReads).toHaveLength(16);
  expect(operations).toBe(67);
  expect(samples).toEqual(Array(8).fill(16));
});

it("propagates provider errors without reporting partial samples", async () => {
  await expect(
    runDigestBenchmark(
      async () => {
        throw new Error("digest failed");
      },
      () => 0,
    ),
  ).rejects.toThrow("digest failed");
});
