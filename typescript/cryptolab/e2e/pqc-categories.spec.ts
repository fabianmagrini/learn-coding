import { expect, test } from "@playwright/test";

test("filters NIST category claims separately by purpose", async ({ page }) => {
  await page.goto("/labs/pqc");
  const lesson = page.getByRole("region", { name: /ML-KEM-768: establish/ });
  await lesson
    .getByRole("navigation", { name: "Lesson sections" })
    .getByRole("button", { name: /Continue/ })
    .click();
  const exercise = page.getByRole("region", {
    name: "Compare NIST security categories",
  });
  const options = exercise.getByRole("listitem");
  await expect(options).toHaveText([
    "ML-KEM-768 (category 3)",
    "ML-KEM-1024 (category 5)",
  ]);
  await exercise.getByLabel("Digital signatures").check();
  await exercise.getByLabel("Minimum claimed category").selectOption("5");
  await expect(options).toHaveText([
    "ML-DSA-87 (category 5)",
    "SLH-DSA 256 variants (category 5)",
  ]);
});
