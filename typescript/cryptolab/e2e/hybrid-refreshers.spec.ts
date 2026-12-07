import { expect, test } from "@playwright/test";

test("reviews public artifacts and opens both prerequisite lessons", async ({
  page,
}) => {
  await page.goto("/labs/hybrid");
  const refreshers = page.getByRole("region", {
    name: "Before combining algorithms",
  });
  await refreshers.getByLabel("Private keys and the shared material").check();
  await expect(refreshers.getByRole("status")).toContainText("Try again.");
  await refreshers.getByLabel("Public keys and the ML-KEM ciphertext").check();
  await expect(refreshers.getByRole("status")).toContainText("Correct.");
  await refreshers
    .getByRole("link", { name: "Open the X25519 lesson" })
    .click();
  await expect(page).toHaveURL(/\/labs\/classical#x25519$/);
  await expect(
    page.getByRole("region", { name: "X25519 key agreement" }),
  ).toBeVisible();
  await page.goBack();
  await refreshers
    .getByRole("link", { name: "Open the ML-KEM-768 lesson" })
    .click();
  await expect(page).toHaveURL(/\/labs\/pqc$/);
  await expect(
    page.getByRole("heading", { name: /ML-KEM-768: establish/ }),
  ).toBeVisible();
});
