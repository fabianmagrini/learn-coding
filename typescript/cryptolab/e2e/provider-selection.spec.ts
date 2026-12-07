import { expect, test } from "@playwright/test";

test("filters providers by the selected profile and stops when none meet it", async ({
  page,
}) => {
  await page.goto("/labs/agility");
  const tutorial = page.getByRole("region", {
    name: "Select a provider by policy",
  });
  const decision = tutorial.getByRole("status");
  await expect(decision).toHaveText("Selected: Transition adapter.");
  await tutorial.getByLabel("Take the transition adapter offline").check();
  await expect(decision).toContainText("No eligible provider.");
  await expect(
    tutorial.getByText("Provider unavailable.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Classical X25519/ }).click();
  await expect(decision).toHaveText("Selected: Classical adapter.");
  await page.getByRole("button", { name: /PQC experiment/ }).click();
  await expect(decision).toHaveText("Selected: PQC lab adapter.");
});
