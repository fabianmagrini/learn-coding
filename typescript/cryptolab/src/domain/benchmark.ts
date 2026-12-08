export const digestMethod = {
  bytes: 256 * 1024,
  warmupOperations: 3,
  samples: 8,
  operationsPerSample: 8,
} as const;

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
