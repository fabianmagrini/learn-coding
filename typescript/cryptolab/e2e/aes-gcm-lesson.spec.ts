import { expect, test } from "@playwright/test";

test("separates AES-GCM artifacts and rejects tampering", async ({ page }) => {
  await page.goto("/labs/classical");
  const open = page.getByText("Open guided AES-256-GCM lesson", {
    exact: true,
  });
  await open.click();
  const lesson = page.getByRole("region", {
    name: "AES-256-GCM authenticated encryption",
  });
  const sections = lesson.getByRole("navigation", { name: "Lesson sections" });
  await sections.getByRole("button", { name: /Predict/ }).click();
  await lesson.getByLabel("Authenticated decryption rejects it").check();
  await sections.getByRole("button", { name: /Run/ }).click();
  await lesson
    .getByRole("button", { name: "Run authenticated encryption" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Encryption and verification checks ran.",
  );
  await sections.getByRole("button", { name: /Inspect/ }).click();
  await expect(
    lesson.getByText("Authentication tag", { exact: true }),
  ).toBeVisible();
  await expect(lesson.getByText("demo/v1", { exact: true })).toBeVisible();
  await expect(
    lesson.getByText("Original message authenticated and recovered."),
  ).toBeVisible();
  await sections.getByRole("button", { name: /Challenge/ }).click();
  await lesson
    .getByRole("button", { name: "Compare tampering results" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Changed ciphertext: rejected. Changed tag: rejected. Changed associated data: rejected.",
  );
  await sections.getByRole("button", { name: /Check/ }).click();
  await lesson.getByLabel("Use a unique nonce for each encryption").check();
  await page.reload();
  await open.click();
  await expect(
    lesson.getByLabel("Use a unique nonce for each encryption"),
  ).toBeChecked();
});
