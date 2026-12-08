import { expect, test } from "@playwright/test";

test("opens targeted software-engineering exercises from the overview", async ({
  page,
}) => {
  await page.goto("/");
  const path = page.getByRole("region", {
    name: "Software-engineer learning path",
  });
  await expect(path.getByText(/About 35 minutes/)).toBeVisible();

  for (const [link, route, fragment, target] of [
    [
      "Separate derived keys with HKDF context",
      "classical",
      "hkdf-lesson",
      "Open guided HKDF lesson",
    ],
    [
      "Bind derived keys to a handshake transcript",
      "hybrid",
      "transcript-binding",
      "Bind keys to the transcript",
    ],
    [
      "Plan a migration that preserves existing readers",
      "agility",
      "format-migration",
      "Migrate without breaking readers",
    ],
    [
      "Measure sequential and concurrent digest throughput",
      "benchmark",
      "digest-throughput",
      "Compare digest throughput",
    ],
  ]) {
    await path.getByRole("link", { name: link }).press("Enter");
    await expect(page).toHaveURL(new RegExp(`/labs/${route}#${fragment}$`));
    await expect(page.getByText(target, { exact: true })).toBeInViewport();
    if (route === "classical") {
      await expect(page.locator("details#hkdf-lesson")).toHaveJSProperty(
        "open",
        true,
      );
    }
    await page.goBack();
  }
});
