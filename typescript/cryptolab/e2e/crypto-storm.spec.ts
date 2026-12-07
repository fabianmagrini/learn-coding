import { expect, test } from "@playwright/test";

test("scopes the advisory, rejects policy exceptions, and records a safe pilot decision", async ({
  page,
}) => {
  await page.goto("/labs/agility");
  const exercise = page.getByRole("region", { name: "Second Crypto Storm" });
  const next = exercise.getByRole("button", {
    name: "Record decision and continue",
  });
  const decision = (choice: string) =>
    exercise.getByLabel(choice, { exact: true }).check();
  await expect(next).toBeDisabled();
  await decision("Scope and contain the two affected services");
  await next.click();
  await decision("Fall back to the prohibited adapter");
  await expect(next).toBeDisabled();
  await expect(exercise.getByRole("status")).toContainText("does not override");
  await decision("Choose the policy-compliant replacement");
  await next.click();
  await decision("Proceed because new connection tests pass");
  await expect(next).toBeDisabled();
  await decision("Restore the dual reader and rerun both checks");
  await next.click();
  await decision("Pilot the replacement with the approved recovery option");
  await next.click();
  await expect(exercise.getByRole("status")).toContainText(
    "Exercise complete.",
  );
  await expect(exercise.getByRole("listitem")).toHaveCount(4);
  await exercise.getByRole("button", { name: "Reset Crypto Storm" }).click();
  await expect(
    exercise.getByRole("heading", { name: "Confirm exposure" }),
  ).toBeVisible();
  await expect(exercise.getByRole("listitem")).toHaveCount(0);
});
