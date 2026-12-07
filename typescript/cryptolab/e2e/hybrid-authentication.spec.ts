import { expect, test } from "@playwright/test";

test("distinguishes identity from transcript proof and key confirmation", async ({
  page,
}) => {
  await page.goto("/labs/hybrid");
  const exercise = page.getByRole("region", { name: "Authenticate the peer" });
  const evaluate = exercise.getByRole("button", {
    name: "Evaluate authentication checks",
  });
  for (const [scenario, verdict] of [
    ["All checks pass", "Accept in this model."],
    ["Certificate identifies a different service", "Identity check failed."],
    ["Transcript signature fails", "Transcript signature check failed."],
    ["Finished MAC fails", "Key confirmation failed."],
  ]) {
    await exercise.getByLabel(scenario).check();
    await evaluate.click();
    await expect(exercise.getByRole("status")).toHaveText(verdict);
    if (scenario === "Certificate identifies a different service") {
      await expect(
        exercise.getByText("Finished MAC: Passed", { exact: true }),
      ).toBeVisible();
    }
  }
});
