import { expect, test } from "@playwright/test";

test("labels local measurements, fixed lengths, and modeled inputs and totals", async ({
  page,
}) => {
  await page.goto("/labs/benchmark");
  const timing = page.getByRole("region", {
    name: "Repeat a SHA-256 benchmark",
  });
  const throughput = page.getByRole("region", {
    name: "Compare digest throughput",
  });
  const chart = page.getByRole("region", { name: "Digital signature payload" });
  const workload = page.getByRole("region", {
    name: "Compare artifact bytes across a workload",
  });
  const protocol = page.getByRole("region", {
    name: "Compare protocol byte budgets",
  });

  for (const region of [timing, throughput]) {
    await expect(region.getByText("measured", { exact: true })).toBeVisible();
  }
  await expect(
    chart.getByText("standard-defined", { exact: true }),
  ).toBeVisible();
  await expect(chart.getByText("derived", { exact: true })).toBeVisible();
  await expect(chart.getByRole("link", { name: "RFC 8017" })).toBeVisible();

  for (const region of [workload, protocol]) {
    await expect(
      region.getByText("illustrative", { exact: true }),
    ).toBeVisible();
    await expect(region.getByText("derived", { exact: true })).toBeVisible();
  }

  await timing.getByRole("button", { name: "Run benchmark" }).click();
  const summary = timing.getByRole("region", { name: "Batch timing summary" });
  await expect(summary.getByText("derived", { exact: true })).toBeVisible();
  await expect(
    chart.getByText("standard-defined", { exact: true }),
  ).toBeVisible();
});
