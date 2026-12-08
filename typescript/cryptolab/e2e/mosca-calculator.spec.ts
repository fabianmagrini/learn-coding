import { expect, test } from "@playwright/test";

test("distinguishes a shortfall, zero margin, and remaining time", async ({
  page,
}) => {
  await page.goto("/labs/threat");
  const calculator = page.getByRole("region", {
    name: "Mosca inequality calculator",
  });
  const result = calculator.getByRole("status");
  const horizon = calculator.getByRole("spinbutton", {
    name: "Hypothetical threat horizon (z)",
  });

  await expect(result).toContainText("x + y = 13 years");
  await expect(result).toContainText("= -5 years");
  await expect(result).toContainText("Shortfall.");
  await horizon.fill("13");
  await expect(result).toContainText("No margin.");
  await horizon.fill("16");
  await expect(result).toContainText("= 3 years");
  await expect(result).toContainText("Time remaining under these assumptions.");
  await horizon.clear();
  await expect(result).toContainText("Enter non-negative whole numbers");
  await expect(result).not.toContainText("x + y =");
  await horizon.fill("8");
  await expect(result).toContainText("Shortfall.");
});
