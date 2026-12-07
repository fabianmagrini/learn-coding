import { expect, test } from "@playwright/test";

test("blocks unverified fallback and respects the client’s hybrid requirement", async ({
  page,
}) => {
  await page.goto("/labs/hybrid");
  const exercise = page.getByRole("region", {
    name: "Decide whether to allow fallback",
  });
  const evaluate = exercise.getByRole("button", {
    name: "Evaluate negotiation",
  });
  await evaluate.click();
  await expect(exercise.getByRole("status")).toHaveText(
    "Accept: authenticated hybrid selection.",
  );
  await exercise
    .getByLabel("Verified classical selection", { exact: true })
    .check();
  await expect(exercise.getByRole("status")).toHaveCount(0);
  await evaluate.click();
  await expect(exercise.getByRole("status")).toHaveText(
    "Reject: policy requires hybrid.",
  );
  await exercise.getByLabel("Permit authenticated classical fallback").check();
  await evaluate.click();
  await expect(exercise.getByRole("status")).toHaveText(
    "Accept: policy permits authenticated classical selection.",
  );
  await exercise
    .getByLabel("Classical selection with transcript mismatch")
    .check();
  await evaluate.click();
  await expect(exercise.getByRole("status")).toHaveText(
    "Reject: transcript verification failed.",
  );
});
