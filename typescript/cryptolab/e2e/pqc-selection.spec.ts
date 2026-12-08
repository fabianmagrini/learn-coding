import { expect, test } from "@playwright/test";

test("shortlists parameters separately for agreement and signing", async ({
  page,
}) => {
  await page.goto("/labs/pqc");
  await page
    .getByRole("navigation", { name: "Lesson sections" })
    .getByRole("button", { name: /Continue/ })
    .click();
  const guide = page.getByRole("region", {
    name: "Shortlist post-quantum parameters",
  });
  await expect(
    guide.getByRole("listitem").filter({ hasText: "ML-KEM-768" }),
  ).toBeVisible();
  await guide.getByLabel("Required operation").selectOption("signatures");
  await expect(guide.getByRole("status")).toHaveText(
    "No parameter sets fit these constraints.",
  );
  await guide.getByLabel("Exchange byte limit").selectOption("6000");
  await expect(guide.getByRole("status")).toContainText(
    "ML-DSA-65 (5261 bytes)",
  );
});
