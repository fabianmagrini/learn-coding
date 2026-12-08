import { expect, test } from "@playwright/test";

test("compares a successful order-based split with a trivial result", async ({
  page,
}) => {
  await page.goto("/labs/threat");
  const demo = page.getByRole("region", { name: "Small Shor demonstration" });
  const reveal = demo.getByRole("button", { name: "Reveal order and factors" });
  const result = demo.getByRole("status");
  await expect(result).toBeEmpty();
  await reveal.press("Enter");
  await expect(result).toContainText("Order: 4.");
  await expect(result).toContainText("Nontrivial factors: 3 and 5.");

  await demo.getByLabel("Toy base").selectOption("14");
  await expect(result).toBeEmpty();
  await reveal.click();
  await expect(result).toContainText("Order: 2.");
  await expect(result).toContainText("Trivial divisors only.");

  await demo
    .getByText("Why can an even order fail to give factors?", { exact: true })
    .press("Enter");
  await expect(demo.getByText(/so they give no proper factor/)).toBeVisible();
});
