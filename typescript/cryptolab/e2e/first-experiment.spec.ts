import { expect, test } from "@playwright/test";

test("starts the first guided experiment from Overview by keyboard", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Try your first experiment" })
    .press("Enter");
  await expect(page).toHaveURL(/\/labs\/classical#sha-256-lesson$/);
  await expect(
    page.getByText("Open guided SHA-256 lesson", { exact: true }),
  ).toBeFocused();
  const lesson = page.getByRole("region", { name: "SHA-256 foundations" });
  const sections = lesson.getByRole("navigation", { name: "Lesson sections" });
  await sections.getByRole("button", { name: /Predict/ }).click();
  await lesson.getByLabel("Many output bits change").check();
  await sections.getByRole("button", { name: /Run/ }).click();
  await lesson.getByRole("button", { name: "Run SHA-256 comparison" }).click();
  await expect(lesson.getByText("Three digests generated.")).toBeVisible();
  await sections.getByRole("button", { name: /Inspect/ }).click();
  await expect(lesson.getByText("122 of 256 bits changed.")).toBeVisible();
});
