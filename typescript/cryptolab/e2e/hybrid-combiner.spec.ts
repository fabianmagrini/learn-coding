import { expect, test } from "@playwright/test";

test("predicts and compares fixed-length inputs to a hybrid combiner", async ({
  page,
}) => {
  await page.goto("/labs/hybrid");
  const exercise = page.getByRole("region", {
    name: "Combine shared material",
  });
  const run = exercise.getByRole("button", { name: "Compare hybrid inputs" });
  await expect(run).toBeDisabled();
  await exercise
    .getByLabel("Changing either component can change the output")
    .check();
  await run.click();
  await expect(exercise.getByRole("listitem")).toHaveText([
    "Same inputs: output matches.",
    "ML-KEM fixture changed: output differs.",
    "X25519 fixture changed: output differs.",
    "Input order reversed: output differs.",
  ]);
});
