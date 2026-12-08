import { expect, test } from "@playwright/test";

test("opens enterprise migration planning exercises from the overview", async ({
  page,
}) => {
  await page.goto("/");
  const path = page.getByRole("region", {
    name: "Enterprise-architect learning path",
  });
  await expect(path.getByText(/About 35 minutes/)).toBeVisible();

  for (const [label, destination, heading] of [
    [
      "Turn discovery evidence into a migration backlog",
      "/labs/discovery#discovery-migration-backlog",
      "Prioritize a migration backlog",
    ],
    [
      "Review protocol byte budgets",
      "/labs/benchmark#protocol-budget",
      "Compare protocol byte budgets",
    ],
    [
      "Design a staged hybrid rollout",
      "/labs/hybrid#hybrid-migration",
      "Plan a staged hybrid rollout",
    ],
    [
      "Record an architecture decision after a migration incident",
      "/labs/agility#crypto-storm",
      "Second Crypto Storm",
    ],
  ]) {
    await path.getByRole("link", { name: label }).press("Enter");
    await expect(page).toHaveURL(new RegExp(`${destination}$`));
    await expect(
      page.getByRole("heading", { name: heading, exact: true }),
    ).toBeInViewport();
    await page.goBack();
  }
});
