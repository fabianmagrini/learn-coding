import { expect, test } from "@playwright/test";

test("compares ML-KEM byte costs independently of category", async ({
  page,
}) => {
  await page.goto("/labs/pqc");
  await page
    .getByRole("navigation", { name: "Lesson sections" })
    .getByRole("button", { name: /Continue/ })
    .click();
  const comparison = page.getByRole("region", {
    name: "Compare ML-KEM parameter sets",
  });
  const status = comparison.getByRole("status");
  await expect(
    comparison
      .getByRole("row", { name: /Public artifact subtotal/ })
      .getByRole("cell"),
  ).toHaveText(["1568", "2272", "3136"]);
  await expect(status).toHaveText("No parameter set meets both constraints.");
  await comparison.getByLabel("Minimum security category").selectOption("1");
  await expect(status).toHaveText("Meets both constraints: ML-KEM-512.");
  await comparison.getByLabel("Public artifact budget").selectOption("2400");
  await comparison.getByLabel("Minimum security category").selectOption("3");
  await expect(status).toHaveText("Meets both constraints: ML-KEM-768.");
  await comparison.getByLabel("Minimum security category").selectOption("5");
  await expect(status).toHaveText("No parameter set meets both constraints.");
  await comparison.getByLabel("Public artifact budget").selectOption("3200");
  await expect(status).toHaveText("Meets both constraints: ML-KEM-1024.");
});
