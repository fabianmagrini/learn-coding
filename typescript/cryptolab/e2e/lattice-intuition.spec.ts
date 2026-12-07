import { expect, test } from "@playwright/test";

test("forms a lattice point and varies noise in modular equations", async ({
  page,
}) => {
  await page.goto("/labs/pqc");
  const lesson = page.getByRole("region", { name: /ML-KEM-768: establish/ });
  const model = lesson.getByRole("region", {
    name: "Lattice and noisy equation intuition",
  });
  await expect(model).toHaveCount(0);
  await lesson.getByRole("button", { name: "mathematical" }).click();
  await model.getByLabel("First basis weight").selectOption("-1");
  await expect(model.getByRole("status")).toContainText("(-1, 2)");
  const cells = model.getByRole("row", { name: /3 × 2/ }).getByRole("cell");
  await expect(cells).toHaveText(["18", "0", "1"]);
  await model.getByRole("slider", { name: "Illustrative noise" }).press("End");
  await expect(cells).toHaveText(["18", "3", "4"]);
});
