import { expect, test } from "@playwright/test";

test("prioritizes the smallest margin and revisits the choice after a migration change", async ({
  page,
}) => {
  await page.goto("/labs/threat");
  const exercise = page.getByRole("region", {
    name: "Prioritize by data lifetime",
  });
  const result = exercise.getByRole("status");
  const research = exercise.getByRole("radio", { name: "Research records" });
  const partners = exercise.getByRole("radio", { name: "Partner records" });
  const margin = exercise.getByRole("columnheader", { name: "Margin (years)" });

  await expect(margin).toHaveCount(0);
  await research.check();
  await expect(result).toContainText("Try again.");
  await expect(result).toContainText("Smallest margin: -2 years.");
  await partners.check();
  await expect(result).toContainText("Correct.");
  await expect(margin).toBeVisible();

  await exercise
    .getByRole("checkbox", { name: /Expedite partner-record migration/ })
    .check();
  await expect(margin).toHaveCount(0);
  await expect(partners).not.toBeChecked();
  await research.check();
  await expect(result).toContainText("Correct.");
  await expect(result).toContainText("Smallest margin: 0 years.");

  await exercise
    .getByLabel("Shared hypothetical threat horizon")
    .selectOption("16");
  await expect(research).not.toBeChecked();
  await research.check();
  await expect(result).toContainText("Smallest margin: 4 years.");
});
