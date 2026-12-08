import { expect, test } from "@playwright/test";

test("runs requirements-derived tests, catches a failed draft, and verifies a revision", async ({
  page,
}) => {
  await page.goto("/labs/ai");
  const exercise = page.getByRole("region", {
    name: "Verify a proposed change",
  });
  const run = exercise.getByRole("button", { name: "Run generated tests" });
  const summary = exercise.getByRole("status");
  const retired = exercise.getByRole("row", { name: /Retired version/ });
  const missing = exercise.getByRole("row", { name: /Missing observation/ });

  await run.press("Enter");
  await expect(summary).toContainText("2 of 3 tests passed");
  await expect(retired).toContainText("allowed · Fail");
  await expect(missing).toContainText("unobserved · Pass");

  await exercise.getByLabel("Policy draft").selectOption("1");
  await expect(summary).toBeEmpty();
  await expect(
    exercise.getByRole("columnheader", { name: "Observed result" }),
  ).toHaveCount(0);
  await run.click();
  await expect(summary).toContainText(
    "3 of 3 tests passed. Ready for human review.",
  );
  await expect(retired).toContainText("outside-policy · Pass");
});
