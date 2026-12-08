import { expect, test } from "@playwright/test";

test("opens the security review journey from the overview", async ({
  page,
}) => {
  await page.goto("/");
  const path = page.getByRole("region", {
    name: "Security-engineer learning path",
  });
  await expect(path.getByText(/About 25 minutes/)).toBeVisible();

  for (const [label, target, heading] of [
    [
      "Compare a TLS observation with policy",
      "/labs/discovery#tls-discovery",
      "Inspect certificate and TLS evidence",
    ],
    [
      "Assess confidence in a discovery finding",
      "/labs/discovery#evidence-confidence",
      "Assess evidence confidence",
    ],
    [
      "Scope a fictional algorithm advisory",
      "/labs/threat#algorithm-advisory",
      "Unexpected algorithm advisory",
    ],
    [
      "Verify and approve a proposed policy change",
      "/labs/ai#verify-tls-proposal",
      "Verify a proposed change",
    ],
  ]) {
    await path.getByRole("link", { name: label }).press("Enter");
    await expect(page).toHaveURL(new RegExp(`${target}$`));
    await expect(
      page.getByRole("heading", { name: heading, exact: true }),
    ).toBeInViewport();
    await page.goBack();
  }
});
