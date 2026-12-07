import { expect, test } from "@playwright/test";

test("verifies an ECDSA signature and rejects an edited message", async ({
  page,
}) => {
  await page.goto("/labs/classical");
  const open = page.getByText("Open guided ECDSA P-256 lesson", {
    exact: true,
  });
  await open.click();
  const lesson = page.getByRole("region", {
    name: "ECDSA P-256 digital signatures",
  });
  const sections = lesson.getByRole("navigation", { name: "Lesson sections" });
  await sections.getByRole("button", { name: /Predict/ }).click();
  await lesson.getByLabel("Verification fails").check();
  await sections.getByRole("button", { name: /Run/ }).click();
  await lesson.getByRole("button", { name: "Sign and verify sample" }).click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Signature and verification checks ran.",
  );
  await sections.getByRole("button", { name: /Inspect/ }).click();
  await expect(lesson.locator("code")).toHaveText(/^[a-f0-9]{128}$/);
  await expect(lesson.getByText("Original message: verified.")).toBeVisible();
  await sections.getByRole("button", { name: /Challenge/ }).click();
  await lesson
    .getByRole("button", { name: "Check the edited message" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Edited message: rejected.",
  );
  await sections.getByRole("button", { name: /Check/ }).click();
  await lesson.getByLabel("The trusted public key").check();
  await lesson
    .getByLabel("Let the signing provider manage it internally")
    .check();
  await page.reload();
  await open.click();
  await expect(lesson.getByLabel("The trusted public key")).toBeChecked();
  await expect(
    lesson.getByLabel("Let the signing provider manage it internally"),
  ).toBeChecked();
});
