import { expect, test } from "@playwright/test";

test("signs with ML-DSA-44 and rejects a changed message", async ({ page }) => {
  await page.goto("/labs/pqc");
  await page.getByText("Open guided ML-DSA-44 lesson", { exact: true }).click();
  const lesson = page.getByRole("region", {
    name: "ML-DSA-44 digital signatures",
  });
  const steps = lesson.getByRole("navigation", { name: "Lesson sections" });
  await steps.getByRole("button", { name: /Predict/ }).click();
  await lesson.getByLabel("The edited message fails verification").check();
  await steps.getByRole("button", { name: /Run/ }).click();
  await lesson
    .getByRole("button", { name: "Sign and verify with ML-DSA-44" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Signature checks completed.",
  );
  await steps.getByRole("button", { name: /Inspect/ }).click();
  await expect(lesson.locator("code")).toHaveText(["1312 bytes", "2420 bytes"]);
  await expect(lesson.getByText("Original message: verified.")).toBeVisible();
  await steps.getByRole("button", { name: /Challenge/ }).click();
  await lesson
    .getByRole("button", { name: "Check the edited message" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Edited message: rejected.",
  );
  await steps.getByRole("button", { name: /Check/ }).click();
  await lesson.getByLabel("ML-KEM encapsulation").check();
  await page.reload();
  await page.getByText("Open guided ML-DSA-44 lesson", { exact: true }).click();
  await expect(lesson.getByLabel("ML-KEM encapsulation")).toBeChecked();
});
