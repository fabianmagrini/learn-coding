import { expect, test } from "@playwright/test";

test("verifies SLH-DSA and explains stateless signing", async ({ page }) => {
  await page.goto("/labs/pqc");
  await page.getByText("Open guided SLH-DSA lesson", { exact: true }).click();
  const lesson = page.getByRole("region", {
    name: "SLH-DSA hash-based signatures",
  });
  const steps = lesson.getByRole("navigation", { name: "Lesson sections" });
  await expect(
    lesson.getByText(/SLH-DSA-SHA2-128f targets category 1/),
  ).toBeVisible();
  await steps.getByRole("button", { name: /Run/ }).click();
  await lesson
    .getByRole("button", { name: "Sign and verify with SLH-DSA" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Signature checks completed.",
  );
  await steps.getByRole("button", { name: /Inspect/ }).click();
  await expect(lesson.locator("code")).toHaveText(["32 bytes", "17088 bytes"]);
  await expect(lesson.getByText("Original message: verified.")).toBeVisible();
  await steps.getByRole("button", { name: /Challenge/ }).click();
  await lesson
    .getByRole("button", { name: "Check the edited message" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Edited message: rejected.",
  );
  await steps.getByRole("button", { name: /Check/ }).click();
  await lesson
    .getByLabel("No persistent per-signature index", { exact: true })
    .check();
  await expect(lesson.getByRole("status")).toContainText("Correct.");
  await page.reload();
  await page.getByText("Open guided SLH-DSA lesson", { exact: true }).click();
  await expect(
    lesson.getByLabel("No persistent per-signature index", { exact: true }),
  ).toBeChecked();
});
