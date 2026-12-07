import { expect, test } from "@playwright/test";

test("binds derived outputs to message bytes and order", async ({ page }) => {
  await page.goto("/labs/hybrid");
  const exercise = page.getByRole("region", {
    name: "Bind keys to the transcript",
  });
  const compare = exercise.getByRole("button", {
    name: "Compare transcript-bound outputs",
  });
  await compare.click();
  await expect(exercise.getByRole("status")).toContainText(
    "derived outputs match.",
  );
  for (const label of ["One message differs", "Messages in reverse order"]) {
    await exercise.getByLabel(label).check();
    await expect(exercise.getByRole("status")).toBeEmpty();
    await compare.click();
    await expect(exercise.getByRole("status")).toContainText(
      "derived outputs differ.",
    );
  }
});
