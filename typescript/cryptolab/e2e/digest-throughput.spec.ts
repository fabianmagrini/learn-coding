import { expect, test } from "@playwright/test";

test("runs and repeats a local comparison of sequential and concurrent digest throughput", async ({
  page,
}) => {
  await page.goto("/labs/benchmark");
  const region = page.getByRole("region", {
    name: "Compare digest throughput",
  });
  const run = region.getByRole("button", { name: "Run throughput comparison" });
  for (let attempt = 0; attempt < 2; attempt++) {
    await run.focus();
    await run.press("Enter");
    await expect(region.getByRole("status")).toHaveText(
      "Both throughput runs completed.",
    );
    for (const mode of ["Sequential", "Concurrent"]) {
      const row = region.locator("dl > div").filter({ hasText: mode });
      await expect(row.locator("dd")).toHaveText(
        /\d+\.\d{2} ms · (\d+\.\d digests\/s|Rate unavailable at this timer resolution)/,
      );
    }
  }
});
