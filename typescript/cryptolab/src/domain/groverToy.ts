const labels = ["00", "01", "10", "11"] as const;
const markedIndex = 3;

/** Two ideal Grover iterations over four entries, with 11 as the sole match. */
export function groverToyTrace() {
  let amplitudes = labels.map(() => 0.5);
  const steps = [amplitudes];
  for (let iteration = 0; iteration < 2; iteration++) {
    const afterOracle = amplitudes.map((value, index) =>
      index === markedIndex ? -value : value,
    );
    const mean =
      afterOracle.reduce((sum, value) => sum + value, 0) / labels.length;
    amplitudes = afterOracle.map((value) => 2 * mean - value);
    steps.push(amplitudes);
  }

  return steps.map((step) =>
    step.map((amplitude, index) => ({
      label: labels[index],
      marked: index === markedIndex,
      amplitude,
      probability: amplitude ** 2,
    })),
  );
}
