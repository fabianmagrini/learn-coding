import { expect, test } from "@playwright/test";

test("allows only policy-approved fallback when v2 is absent", async ({
  page,
}) => {
  await page.goto("/labs/agility");
  const exercise = page.getByRole("region", {
    name: "Prevent unsafe record fallback",
  });
  const evaluate = exercise.getByRole("button", {
    name: "Evaluate read policy",
  });
  const verdict = exercise.getByRole("status");
  await evaluate.click();
  await expect(verdict).toHaveText("Read authenticated v2.");
  await exercise.getByLabel("v2 fails authentication").check();
  await expect(verdict).toHaveCount(0);
  await evaluate.click();
  await expect(verdict).toHaveText("Reject: v2 authentication failed.");
  await exercise.getByLabel("v2 is absent").check();
  await evaluate.click();
  await expect(verdict).toHaveText("Read permitted authenticated v1.");
  await exercise.getByLabel("Require v2 for this record").check();
  await evaluate.click();
  await expect(verdict).toHaveText("Reject: record requires v2.");
});
