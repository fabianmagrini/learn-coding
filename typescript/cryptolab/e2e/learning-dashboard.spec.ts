import { expect, test } from "@playwright/test";

test("remembers path bookmarks and resumes saved lesson progress", async ({
  page,
}) => {
  await page.goto("/");
  const dashboard = page.getByRole("region", { name: "Learning dashboard" });
  const bookmarks = dashboard.getByRole("region", { name: "Bookmarked paths" });
  const progress = dashboard.getByRole("region", {
    name: "Guided lesson progress",
  });
  const beginner = page.getByRole("region", { name: "Beginner learning path" });
  const engineer = page.getByRole("region", {
    name: "Software-engineer learning path",
  });
  const bookmark = beginner.getByRole("button", {
    name: "Bookmark path: Beginner learning path",
  });

  await expect(progress).toContainText("0 of 12 guided lessons complete.");
  await bookmark.press("Enter");
  await engineer
    .getByRole("button", {
      name: "Bookmark path: Software-engineer learning path",
    })
    .click();
  await expect(bookmarks).toContainText("about 100 minutes combined");
  await page.reload();
  await expect(bookmark).toHaveAttribute("aria-pressed", "true");
  await expect(bookmarks.getByRole("link")).toHaveCount(2);

  await beginner
    .getByRole("link", { name: "Hash a message with SHA-256" })
    .click();
  const lesson = page.getByRole("region", { name: "SHA-256 foundations" });
  await lesson
    .getByRole("button", { name: "Mark complete & continue" })
    .click();
  await expect(
    lesson.getByRole("heading", { name: "Predict", exact: true }),
  ).toBeVisible();
  await page.goBack();
  await expect(progress).toContainText("1 of 7 sections complete");

  await bookmarks.getByRole("button", { name: "Clear path bookmarks" }).click();
  await expect(bookmark).toHaveAttribute("aria-pressed", "false");
  await page.reload();
  await expect(bookmarks).toContainText("Bookmark a path");
  await progress
    .getByRole("link", { name: "Open SHA-256 foundations" })
    .click();
  await expect(
    lesson.getByRole("heading", { name: "Predict", exact: true }),
  ).toBeVisible();
});
