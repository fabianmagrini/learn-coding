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
