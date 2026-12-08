import { expect, test } from "@playwright/test";

test("checks repeated block evidence and evaluates a remediation plan", async ({
  page,
}) => {
  await page.goto("/labs/ai");
  const investigation = page.getByRole("region", {
    name: "Investigate a weakened cipher fixture",
  });
  const check = investigation.getByRole("button", {
    name: "Check for repeated output",
  });
  const result = investigation.getByRole("status", {
    name: "Block comparison result",
  });
  await expect(result).toBeEmpty();
  await check.press("Enter");
  await expect(result).toContainText("X7 repeats at positions 1, 3.");

  await investigation.getByRole("radio", { name: /Rotate the key/ }).check();
  await expect(
    investigation.getByText(/the toy mode still preserves equality/),
  ).toBeVisible();
  await investigation
    .getByRole("radio", {
      name: /Review an authenticated-encryption migration/,
    })
    .check();
  await expect(
    investigation.getByText(/test that modified records are rejected/),
  ).toBeVisible();

  await investigation
    .getByLabel("Toy capture")
    .selectOption({ label: "Distinct input blocks" });
  await expect(result).toBeEmpty();
  await expect(investigation.getByRole("radio")).toHaveCount(0);
  await check.click();
  await expect(result).toContainText(
    "No repeated output labels in this capture.",
  );
});
