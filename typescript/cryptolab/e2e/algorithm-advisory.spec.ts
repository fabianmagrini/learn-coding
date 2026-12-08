import { expect, test } from "@playwright/test";

test("scopes a fictional advisory using evidence and revises only the affected plan", async ({
  page,
}) => {
  await page.goto("/labs/threat");
  const scenario = page.getByRole("region", {
    name: "Unexpected algorithm advisory",
  });
  const evidence = scenario.getByRole("status", {
    name: "Advisory evidence feedback",
  });
  const reassess = scenario.getByRole("heading", {
    name: "Reassess the gateway’s plan",
  });

  await scenario.getByRole("radio", { name: /confirmed breach/ }).check();
  await expect(evidence).toContainText("no breach evidence");
  await expect(reassess).toHaveCount(0);
  await scenario
    .getByRole("radio", { name: /change in resource estimates/ })
    .check();
  await expect(evidence).toContainText("The gateway matches");
  await expect(reassess).toBeVisible();
  await expect(scenario.getByText(/4 years of margin/)).toContainText(
    "3 years of shortfall",
  );

  const response = scenario.getByRole("status", {
    name: "Migration response feedback",
  });
  await scenario
    .getByRole("radio", { name: /Disable gateway encryption/ })
    .check();
  await expect(response).toContainText(
    "Keep confidentiality controls in place",
  );
  await scenario
    .getByRole("radio", { name: /Reassess the gateway’s schedule/ })
    .check();
  await expect(response).toContainText("Correct.");
  await scenario.getByRole("radio", { name: /confirmed breach/ }).check();
  await expect(reassess).toHaveCount(0);
  await scenario
    .getByRole("radio", { name: /change in resource estimates/ })
    .check();
  await expect(response).toBeEmpty();
});
