import { expect, test } from "@playwright/test";

test("scales artifact counts independently", async ({ page }) => {
  await page.goto("/labs/benchmark");
  const exercise = page.getByRole("region", {
    name: "Compare artifact bytes across a workload",
  });
  const cells = exercise
    .getByRole("row", { name: /ML-KEM-768 \+ ML-DSA-65/ })
    .getByRole("cell");
  await expect(cells).toHaveText(["3136", "1088", "3309", "7533"]);
  await exercise.getByLabel("Signatures per exchange").selectOption("2");
  await expect(cells).toHaveText(["3136", "1088", "6618", "10842"]);
  await exercise.getByLabel("Exchange count").selectOption("10");
  await expect(cells).toHaveText(["31360", "10880", "66180", "108420"]);
});
