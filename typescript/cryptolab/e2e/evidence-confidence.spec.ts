import { expect, test } from "@playwright/test";

test("reviews a false positive, an unresolved candidate, and a scoped observation", async ({
  page,
}) => {
  await page.goto("/labs/discovery");
  const exercise = page.getByRole("region", {
    name: "Assess evidence confidence",
  });
  const example = exercise.getByLabel("Discovery example");
  const feedback = exercise.getByRole("status");

  await exercise.getByRole("radio", { name: "Needs corroboration" }).check();
  await expect(feedback).toContainText("Recheck the scope.");
  await exercise
    .getByRole("radio", { name: "False positive for this claim" })
    .check();
  await expect(feedback).toContainText("Correct.");
  await expect(feedback).toContainText(
    "Dismiss the reported call at this location",
  );

  await example.selectOption({ label: "Provider in dependency snapshot" });
  await expect(feedback).toBeEmpty();
  await exercise.getByRole("radio", { name: "Needs corroboration" }).check();
  await expect(feedback).toContainText("Correct.");
  await expect(feedback).toContainText("Record the dependency path");

  await example.selectOption({ label: "Negotiated version in one capture" });
  await expect(feedback).toBeEmpty();
  const supported = exercise.getByRole("radio", {
    name: "Supported in the stated scope",
  });
  await supported.press("Space");
  await expect(feedback).toContainText("Correct.");
  await expect(feedback).toContainText(
    "Keep the claim scoped to this session.",
  );
});
