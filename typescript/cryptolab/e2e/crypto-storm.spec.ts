import AxeBuilder from "@axe-core/playwright";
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
  const team = exercise.getByRole("region", {
    name: "Crypto Storm team challenge",
  });
  await expect(team).toHaveCount(0);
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
  await expect(team.getByText(/Two historical reads time out/)).toBeVisible();
  const accessibility = await new AxeBuilder({ page })
    .include('[aria-labelledby="storm-team-challenge"]')
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(accessibility.violations).toEqual([]);
  const download = team.getByRole("link", { name: "Download team decision" });
  await team
    .getByLabel("Proposed decision", { exact: true })
    .fill("Pause new pilot traffic");
  await team
    .getByLabel("Supporting evidence", { exact: true })
    .fill("The timeouts cleared on retry");
  const revisit = team.getByLabel("Revisit condition", { exact: true });
  await revisit.fill("   ");
  await expect(download).toHaveCount(0);
  await revisit.fill("Operations repeats the historical read checks");
  await expect(download).toHaveAttribute(
    "download",
    "crypto-storm-team-decision.txt",
  );
  expect(
    decodeURIComponent((await download.getAttribute("href"))!.split(",")[1]),
  ).toContain(
    "Proposed decision\nPause new pilot traffic\n\nSupporting evidence\nThe timeouts cleared on retry\n\nRevisit condition\nOperations repeats the historical read checks",
  );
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
  await expect(team).toHaveCount(0);
  for (const choice of [
    "Scope and contain the two affected services",
    "Choose the policy-compliant replacement",
    "Restore the dual reader and rerun both checks",
    "Pilot the replacement with the approved recovery option",
  ]) {
    await decision(choice);
    await next.click();
  }
  await expect(
    team.getByLabel("Proposed decision", { exact: true }),
  ).toBeEmpty();
  await expect(download).toHaveCount(0);
});
