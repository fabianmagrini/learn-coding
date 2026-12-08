import { expect, test } from "@playwright/test";

test("explains direct connections and shared provider reachability", async ({
  page,
}) => {
  await page.goto("/labs/discovery");
  const graph = page.getByRole("region", {
    name: "Explore the dependency graph",
  });
  const summary = graph.getByRole("status");
  const provider = graph.getByRole("button", {
    name: "example-crypto-provider@2.4.0",
  });

  await expect(graph.getByRole("button")).toHaveCount(7);
  await expect(provider).toHaveAttribute("aria-pressed", "true");
  await expect(
    summary.getByText("casework.example.test, gateway.example.test", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    summary.getByText("example-envelope-sdk@1.8.0, gateway.example.test", {
      exact: true,
    }),
  ).toBeVisible();

  const recordClient = graph.getByRole("button", {
    name: "example-record-client@4.1.0",
  });
  await recordClient.press("Enter");
  await expect(recordClient).toHaveAttribute("aria-pressed", "true");
  await expect(provider).toHaveAttribute("aria-pressed", "false");
  await expect(
    summary.getByText("example-envelope-sdk@1.8.0", { exact: true }),
  ).toBeVisible();
  await expect(
    summary.getByText("casework.example.test", { exact: true }).first(),
  ).toBeVisible();

  await graph
    .getByRole("button", { name: "example-ticket-formatter@1.2.0" })
    .click();
  await expect(
    summary.getByText("support.example.test", { exact: true }).first(),
  ).toBeVisible();
  await expect(
    summary.getByText("None in this snapshot", { exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);
});
