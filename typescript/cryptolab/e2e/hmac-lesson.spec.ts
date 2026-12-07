import { expect, test } from "@playwright/test";

test("verifies a real HMAC tag, explains failures, and resumes the quiz", async ({
  page,
}) => {
  await page.goto("/labs/classical");
  const open = page.getByText("Open guided HMAC lesson", { exact: true });
  await open.click();
  const lesson = page.getByRole("region", {
    name: "HMAC shared-key authentication",
  });
  const sections = lesson.getByRole("navigation", { name: "Lesson sections" });
  await sections.getByRole("button", { name: /Predict/ }).click();
  await lesson.getByLabel("Both changes should fail verification").check();
  await sections.getByRole("button", { name: /Run/ }).click();
  await lesson
    .getByRole("button", { name: "Generate and verify HMAC" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Tag generated and verification checks run.",
  );
  await sections.getByRole("button", { name: /Inspect/ }).click();
  await expect(lesson.getByText(/b0344c61/)).toBeVisible();
  await expect(
    lesson.getByText("Original message and key: verified."),
  ).toBeVisible();
  await sections.getByRole("button", { name: /Challenge/ }).click();
  await lesson
    .getByRole("button", { name: "Check message and key changes" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Edited message: rejected. Different key: rejected.",
  );
  await sections.getByRole("button", { name: /Check/ }).click();
  await lesson.getByLabel("HMAC with the shared key").check();
  await expect(lesson.getByRole("status")).toContainText(
    "can also create valid tags",
  );
  await lesson
    .getByLabel("A digital signature and a trusted public key")
    .check();
  await page.reload();
  await open.click();
  await expect(
    lesson.getByLabel("A digital signature and a trusted public key"),
  ).toBeChecked();
});
