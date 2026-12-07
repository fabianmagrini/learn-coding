import { expect, test } from "@playwright/test";

test("holds expansion after a failed pilot until rollback and retest", async ({
  page,
}) => {
  await page.goto("/labs/hybrid");
  const exercise = page.getByRole("region", {
    name: "Plan a staged hybrid rollout",
  });
  const click = (name: string) =>
    exercise.getByRole("button", { name, exact: true }).click();
  const status = exercise.getByRole("status");
  await click("Inventory and test peer compatibility");
  await click("Run a limited pilot");
  await expect(status).toContainText(
    "exceeded its pre-agreed handshake failure limit",
  );
  await click("Expand enrollment in stages");
  await expect(status).toContainText(
    "Next required action: Roll back the pilot.",
  );
  await click("Roll back the pilot");
  await click("Fix the issue and rerun the pilot");
  await click("Expand enrollment in stages");
  await expect(status).toContainText("Migration plan complete.");
  await expect(exercise.getByRole("listitem")).toHaveCount(5);
  await click("Reset rollout");
  await expect(exercise.getByRole("listitem")).toHaveCount(0);
});
