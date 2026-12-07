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
  await expect(exercise.getByText(/Exercise complete/)).toBeVisible();
  const decisions = exercise.getByRole("list", { name: "Recorded decisions" });
  await expect(decisions.getByRole("listitem")).toHaveCount(4);
  const retrospective = exercise.getByRole("region", {
    name: "Architecture decision and migration retrospective",
  });
  await retrospective
    .getByLabel("Retrospective follow-up")
    .selectOption("recovery");
  await expect(retrospective.getByRole("status")).toContainText(
    "Owner: Operations",
  );
  const link = retrospective.getByRole("link", {
    name: "Download decision record",
  });
  await expect(link).toHaveAttribute(
    "download",
    "crypto-storm-migration-decision.md",
  );
  const href = await link.getAttribute("href");
  const markdown = decodeURIComponent(href!.split(",")[1]);
  expect(markdown).toContain("## Evidence");
  expect(markdown).toContain("historical reads after retesting");
  expect(markdown).toContain("Owner: Operations");
  await exercise.getByRole("button", { name: "Reset Crypto Storm" }).click();
  await expect(
    exercise.getByRole("heading", { name: "Confirm exposure" }),
  ).toBeVisible();
  await expect(exercise.getByRole("listitem")).toHaveCount(0);
  await expect(retrospective).toHaveCount(0);
});
