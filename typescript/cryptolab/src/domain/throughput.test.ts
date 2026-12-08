import { expect, it, vi } from "vitest";
import {
  digestMethod,
  runDigestThroughput,
  throughputMethod,
} from "./benchmark";

it("times equal workloads, with separate warm-ups and bounded overlap", async () => {
  let calls = 0;
  let active = 0;
  const overlap: number[] = [];
  const callCountsAtClockReads: number[] = [];
  const timestamps = [100, 132, 200, 216];
  const { operations } = throughputMethod;
  const { warmupOperations: warmup } = digestMethod;

  const result = await runDigestThroughput(
    async () => {
      calls++;
      overlap.push(++active);
      await Promise.resolve();
      active--;
    },
    () => {
      callCountsAtClockReads.push(calls);
      return timestamps[callCountsAtClockReads.length - 1];
    },
  );

  expect(callCountsAtClockReads).toEqual([
    warmup,
    warmup + operations,
    2 * warmup + operations,
    2 * (warmup + operations),
  ]);
  const concurrentStart = 2 * warmup + operations;
  expect(overlap.slice(0, concurrentStart)).toEqual(
    Array(concurrentStart).fill(1),
  );
  expect(Math.max(...overlap.slice(concurrentStart))).toBe(
    throughputMethod.concurrentLimit,
  );
  expect(result).toEqual({
    sequential: {
      elapsedMs: 32,
      operationsPerSecond: (operations * 1000) / 32,
    },
    concurrent: {
      elapsedMs: 16,
      operationsPerSecond: (operations * 1000) / 16,
    },
  });
});

it("leaves rates unavailable when the timer has not advanced", async () => {
  const result = await runDigestThroughput(
    async () => {},
    () => 5,
  );
  expect(result.sequential).toEqual({
    elapsedMs: 0,
    operationsPerSecond: undefined,
  });
  expect(result.concurrent).toEqual(result.sequential);
});

it("waits for the failed group to drain before rejecting", async () => {
  const error = new Error("Digest failed");
  const beforeGroup =
    2 * digestMethod.warmupOperations + throughputMethod.operations;
  let announceStart!: () => void;
  const started = new Promise<void>((resolve) => {
    announceStart = resolve;
  });
  let finishSibling!: () => void;
  const sibling = new Promise<void>((resolve) => {
    finishSibling = resolve;
  });
  const digest = vi.fn(async () => {
    const call = digest.mock.calls.length;
    if (call === beforeGroup + 1) throw error;
    if (call === beforeGroup + 2) {
      announceStart();
      await sibling;
    }
  });
  const failed = vi.fn();
  const run = runDigestThroughput(digest, () => 0).catch(failed);
  await started;
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(failed).not.toHaveBeenCalled();
  finishSibling();
  await run;
  expect(failed).toHaveBeenCalledWith(error);
  expect(digest).toHaveBeenCalledTimes(
    beforeGroup + throughputMethod.concurrentLimit,
  );
});
