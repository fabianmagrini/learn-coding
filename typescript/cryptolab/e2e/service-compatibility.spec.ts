import { expect, test } from "@playwright/test";

test("blocks a policy rollout until the failing service is upgraded and retested", async ({
  page,
}) => {
  await page.goto("/labs/agility");
  const exercise = page.getByRole("region", {
    name: "Test service compatibility before rollout",
  });
  const run = exercise.getByRole("button", {
    name: "Run service compatibility tests",
  });
  const status = exercise.getByRole("status");
  await run.click();
  await expect(status).toContainText("Compatibility gate passed");
  await page.getByRole("button", { name: /PQC experiment/ }).click();
  await expect(status).toHaveCount(0);
  await run.click();
  await expect(status).toContainText("Rollout blocked");
  await expect(
    exercise.getByRole("row", { name: /Payment Gateway/ }).getByRole("cell"),
  ).toHaveText(["Pass", "Fail", "Pass"]);
  await exercise
    .getByLabel("Include the Payment Gateway verification update")
    .check();
  await expect(status).toHaveCount(0);
  await run.click();
  await expect(status).toContainText("Compatibility gate passed");
});
