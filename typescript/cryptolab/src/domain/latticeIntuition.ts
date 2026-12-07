export function latticePoint(a: number, b: number) {
  return [2 * a + b, 2 * b] as const;
}

/** Two public toy equations with a fixed illustrative secret (2, 3). */
export function noisyModularRows(noise: number) {
  return [
    { equation: "3 × 2 + 4 × 3", clean: 18, error: noise },
    { equation: "2 × 2 + 1 × 3", clean: 7, error: -noise },
  ].map((row) => ({
    ...row,
    observed: (((row.clean + row.error) % 17) + 17) % 17,
  }));
}
