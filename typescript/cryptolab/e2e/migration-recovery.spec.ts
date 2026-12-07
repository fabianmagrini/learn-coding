import { expect, test } from "@playwright/test";

test("contains a migration failure and verifies both formats before resuming", async ({
  page,
}) => {
  await page.goto("/labs/agility");
  const exercise = page.getByRole("region", {
    name: "Recover from a failed format migration",
  });
  const evaluate = exercise.getByRole("button", {
    name: "Evaluate recovery plan",
  });
  await evaluate.click();
  await expect(
    exercise.getByText("Hold: pause writes to limit the incident."),
  ).toBeVisible();
  await exercise.getByLabel("Pause new writes").check();
  await evaluate.click();
  await expect(
    exercise.getByText("Hold: v2-only records would be stranded."),
  ).toBeVisible();
  await exercise.getByLabel("Restore the last approved dual reader").check();
  await evaluate.click();
  const verify = exercise.getByRole("button", { name: "Run recovery checks" });
  await verify.click();
  await expect(
    exercise.getByText(/Keep writes paused: recent v2 reads failed/),
  ).toBeVisible();
  await exercise.getByLabel("Restore the approved v2 key mapping").check();
  await verify.click();
  await expect(
    exercise.getByText(/Resume writes in a limited cohort/),
  ).toBeVisible();
});
