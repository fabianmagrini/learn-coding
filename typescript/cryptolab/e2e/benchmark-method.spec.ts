import { expect, test } from "@playwright/test";

test("repeats the fixed workload without changing signature lengths", async ({
  page,
}) => {
  await page.goto("/labs/benchmark");
  const benchmark = page.getByRole("region", {
    name: "Repeat a SHA-256 benchmark",
  });
  const samples = benchmark
    .getByRole("list", { name: "Measured batch durations" })
    .getByRole("listitem");
  for (let run = 0; run < 2; run++) {
    await benchmark.getByRole("button", { name: "Run benchmark" }).click();
    await expect(benchmark.getByRole("status")).toHaveText(
      "8 measured batches complete.",
    );
    await expect(samples).toHaveCount(8);
    const environment = benchmark.getByRole("region", {
      name: "Provider and run environment",
    });
    await expect(environment).toContainText(
      "Browser Web Crypto (SubtleCrypto)",
    );
    await expect(environment).toContainText(
      await page.evaluate(() => navigator.userAgent),
    );
    await expect(environment.locator("time")).toHaveAttribute(
      "datetime",
      /^\d{4}-\d{2}-\d{2}T.+Z$/,
    );
    const summary = benchmark.getByRole("region", {
      name: "Batch timing summary",
    });
    await expect(summary.getByText("Median", { exact: true })).toBeVisible();
    await expect(summary.getByText("P75", { exact: true })).toBeVisible();
    await expect(summary.getByText("P95", { exact: true })).toBeVisible();
    await expect(samples.last()).toHaveText(/Batch 8 · \d+\.\d{2} ms/);
    await expect(page.getByText("7,856 B", { exact: true })).toBeVisible();
  }
});
