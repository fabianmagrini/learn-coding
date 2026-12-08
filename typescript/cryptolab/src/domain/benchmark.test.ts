import { expect, it } from "vitest";
import {
  digestMethod,
  runDigestBenchmark,
  summarizeBatchDurations,
} from "./benchmark";

it("summarizes sorted batch timings without changing their original order", () => {
  const samples = [80, 10, 40, 20, 30, 70, 50, 60];
  expect(summarizeBatchDurations(samples)).toEqual({
    median: 45,
    p75: 60,
    p95: 80,
  });
  expect(samples).toEqual([80, 10, 40, 20, 30, 70, 50, 60]);
});

it("handles empty, odd-sized, and tied sample sets", () => {
  expect(summarizeBatchDurations([])).toBeUndefined();
  expect(summarizeBatchDurations([4, 2, 2])).toEqual({
    median: 2,
    p75: 4,
    p95: 4,
  });
});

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
