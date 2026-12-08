import { expect, it } from "vitest";
import { groverToyTrace } from "./groverToy";

it("traces the exact signed amplitudes and normalized probabilities", () => {
  const steps = groverToyTrace();
  expect(
    steps.map((entries) => entries.map((entry) => entry.amplitude)),
  ).toEqual([
    [0.5, 0.5, 0.5, 0.5],
    [0, 0, 0, 1],
    [-0.5, -0.5, -0.5, 0.5],
  ]);
  expect(
    steps.map((entries) =>
      entries.reduce((sum, entry) => sum + entry.probability, 0),
    ),
  ).toEqual([1, 1, 1]);
  expect(steps.map((entries) => entries.find((entry) => entry.marked))).toEqual(
    [
      { label: "11", marked: true, amplitude: 0.5, probability: 0.25 },
      { label: "11", marked: true, amplitude: 1, probability: 1 },
      { label: "11", marked: true, amplitude: 0.5, probability: 0.25 },
    ],
  );
});
