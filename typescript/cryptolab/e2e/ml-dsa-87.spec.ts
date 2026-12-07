import { expect, test } from "@playwright/test";

test("compares ML-DSA categories and verifies an ML-DSA-87 signature", async ({
  page,
}) => {
  await page.goto("/labs/pqc");
  await page.getByText("Open guided ML-DSA-87 lesson", { exact: true }).click();
  const lesson = page.getByRole("region", {
    name: "ML-DSA-87 digital signatures",
  });
  const steps = lesson.getByRole("navigation", { name: "Lesson sections" });
  await expect(lesson.getByText(/ML-DSA-44 targets category 2/)).toBeVisible();
  await steps.getByRole("button", { name: /Run/ }).click();
  await lesson
    .getByRole("button", { name: "Sign and verify with ML-DSA-87" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Signature checks completed.",
  );
  await steps.getByRole("button", { name: /Inspect/ }).click();
  await expect(lesson.locator("code")).toHaveText(["2592 bytes", "4627 bytes"]);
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
    .getByLabel("None of the three parameter sets", { exact: true })
    .check();
  await expect(lesson.getByRole("status")).toContainText("Correct.");
  await page.reload();
  await page.getByText("Open guided ML-DSA-87 lesson", { exact: true }).click();
  await expect(
    lesson.getByLabel("None of the three parameter sets", { exact: true }),
  ).toBeChecked();
});
