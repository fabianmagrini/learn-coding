export const digestMethod = {
  bytes: 256 * 1024,
  warmupOperations: 3,
  samples: 8,
  operationsPerSample: 8,
} as const;

export function summarizeBatchDurations(samples: readonly number[]) {
  if (samples.length === 0) return undefined;
  const ordered = [...samples].sort((left, right) => left - right);
  const middle = Math.floor(ordered.length / 2);
  const median =
    ordered.length % 2 === 0
      ? (ordered[middle - 1] + ordered[middle]) / 2
      : ordered[middle];
  const nearestRank = (percentile: number) =>
    ordered[Math.ceil(percentile * ordered.length) - 1];
  return { median, p75: nearestRank(0.75), p95: nearestRank(0.95) };
}

export async function runDigestBenchmark(
  digest: () => Promise<unknown>,
  now: () => number,
) {
  for (let i = 0; i < digestMethod.warmupOperations; i++) await digest();

  const samples: number[] = [];
  for (let sample = 0; sample < digestMethod.samples; sample++) {
    const start = now();
    for (let i = 0; i < digestMethod.operationsPerSample; i++) await digest();
    samples.push(now() - start);
  }
  return samples;
}

export const throughputMethod = {
  operations: digestMethod.samples * digestMethod.operationsPerSample,
  concurrentLimit: 4,
} as const;

export async function runDigestThroughput(
  digest: () => Promise<unknown>,
  now: () => number,
) {
  async function measure(workload: () => Promise<void>) {
    for (let i = 0; i < digestMethod.warmupOperations; i++) await digest();

    const start = now();
    await workload();
    const elapsedMs = now() - start;
    return {
      elapsedMs,
      operationsPerSecond:
        elapsedMs > 0
          ? (throughputMethod.operations * 1000) / elapsedMs
          : undefined,
    };
  }

  const sequential = await measure(async () => {
    for (let i = 0; i < throughputMethod.operations; i++) await digest();
  });
  const concurrent = await measure(async () => {
    const limit = throughputMethod.concurrentLimit;
    for (
      let submitted = 0;
      submitted < throughputMethod.operations;
      submitted += limit
    ) {
      const batch = await Promise.allSettled(
        Array.from(
          { length: Math.min(limit, throughputMethod.operations - submitted) },
          async () => digest(),
        ),
      );
      for (const result of batch) {
        if (result.status === "rejected") throw result.reason;
      }
    }
  });
  return { sequential, concurrent };
}
