import { expect, test } from "@playwright/test";

test("compares HKDF contexts in the browser and resumes the answer", async ({
  page,
}) => {
  await page.goto("/labs/classical");
  const open = page.getByText("Open guided HKDF lesson", { exact: true });
  await open.click();
  const lesson = page.getByRole("region", { name: "HKDF key derivation" });
  const sections = lesson.getByRole("navigation", { name: "Lesson sections" });
  await sections.getByRole("button", { name: /Predict/ }).click();
  await lesson.getByLabel("The derived outputs should differ").check();
  await sections.getByRole("button", { name: /Run/ }).click();
  await lesson.getByRole("button", { name: "Run HKDF comparison" }).click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Four derivations compared.",
  );
  await sections.getByRole("button", { name: /Inspect/ }).click();
  await expect(
    lesson.getByText("Identical inputs: outputs match."),
  ).toBeVisible();
  await expect(lesson.locator("code")).toHaveText("256 bits");
  await sections.getByRole("button", { name: /Challenge/ }).click();
  await lesson
    .getByRole("button", { name: "Compare salt and info changes" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Salt changed: outputs differ. Info changed: outputs differ.",
  );
  await sections.getByRole("button", { name: /Check/ }).click();
  await lesson.getByLabel("Reuse the same derived key for both").check();
  await expect(lesson.getByRole("status")).toContainText("defeats separation");
  await lesson.getByLabel("Distinct info labels").check();
  await page.reload();
  await open.click();
  await expect(lesson.getByLabel("Distinct info labels")).toBeChecked();
});
