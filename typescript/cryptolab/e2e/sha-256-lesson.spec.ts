import { expect, test } from "@playwright/test";

test("compares real SHA-256 digests and resumes independently of ML-KEM", async ({
  page,
}) => {
  await page.goto("/labs/pqc");
  await page.getByRole("button", { name: "Mark complete & continue" }).click();
  await page.goto("/labs/classical");
  const open = page.getByText("Open guided SHA-256 lesson", { exact: true });
  await open.click();
  const lesson = page.getByRole("region", { name: "SHA-256 foundations" });
  const sections = lesson.getByRole("navigation", { name: "Lesson sections" });
  await lesson
    .getByRole("button", { name: "Mark complete & continue" })
    .click();
  await lesson.getByLabel("Many output bits change").check();
  await sections.getByRole("button", { name: /Run/ }).click();
  await lesson.getByRole("button", { name: "Run SHA-256 comparison" }).click();
  await expect(lesson.getByText("Three digests generated.")).toBeVisible();
  await sections.getByRole("button", { name: /Inspect/ }).click();
  await expect(lesson.getByText(/ba7816bf8f01cfea/)).toBeVisible();
  await expect(
    lesson.getByText("Repeated input produced the same digest."),
  ).toBeVisible();
  await expect(lesson.getByText("122 of 256 bits changed.")).toBeVisible();
  await sections.getByRole("button", { name: /Challenge/ }).click();
  await lesson
    .getByRole("button", { name: "Check the changed-bit count" })
    .click();
  await expect(lesson.getByRole("status")).toContainText("122 bits");
  await sections.getByRole("button", { name: /Check/ }).click();
  await lesson.getByLabel("Yes, with the correct key").check();
  await expect(lesson.getByRole("status")).toContainText("Try again");
  await lesson.getByLabel("No, SHA-256 has no decryption operation").check();
  await page.reload();
  await open.click();
  await expect(
    lesson.getByRole("heading", { name: "Check", exact: true }),
  ).toBeVisible();
  await expect(
    lesson.getByLabel("No, SHA-256 has no decryption operation"),
  ).toBeChecked();
  await lesson.getByRole("button", { name: "Reset progress" }).click();
  await page.goto("/labs/pqc");
  await expect(
    page.getByRole("heading", { name: "Predict", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("14% complete")).toBeVisible();
});
