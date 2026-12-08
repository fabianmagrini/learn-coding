import { expect, test } from "@playwright/test";

test("opens the lessons in the beginner path from the overview", async ({
  page,
}) => {
  await page.goto("/");
  const path = page.getByRole("region", { name: "Beginner learning path" });
  await expect(path.getByRole("listitem")).toHaveCount(4);
  await expect(path.getByText(/About 65 minutes/)).toBeVisible();

  for (const [link, fragment, summary] of [
    [
      "Hash a message with SHA-256",
      "sha-256-lesson",
      "Open guided SHA-256 lesson",
    ],
    [
      "Try authenticated encryption",
      "aes-gcm-lesson",
      "Open guided AES-256-GCM lesson",
    ],
    [
      "Verify a digital signature",
      "ecdsa-lesson",
      "Open guided ECDSA P-256 lesson",
    ],
  ]) {
    await path.getByRole("link", { name: link }).click();
    await expect(page).toHaveURL(new RegExp(`/labs/classical#${fragment}$`));
    await expect(page.locator(`details#${fragment}`)).toHaveJSProperty(
      "open",
      true,
    );
    await expect(page.getByText(summary, { exact: true })).toBeInViewport();
    await page.goBack();
  }

  await path
    .getByRole("link", { name: "Establish a shared secret with ML-KEM" })
    .press("Enter");
  await expect(page).toHaveURL(/\/labs\/pqc$/);
  await expect(
    page.getByRole("heading", {
      name: "ML-KEM-768: establish a shared secret",
    }),
  ).toBeVisible();
});
