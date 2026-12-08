import { expect, test } from "@playwright/test";

test("shows amplification and overshoot in a four-entry Grover search", async ({
  page,
}) => {
  await page.goto("/labs/threat");
  const demo = page.getByRole("region", { name: "Small Grover demonstration" });
  const iterations = demo.getByLabel("Grover iterations");
  const result = demo.getByRole("status");
  await expect(result).toContainText("after 0 iterations: 25%.");
  await iterations.selectOption("1");
  await expect(result).toContainText("after 1 iteration: 100%.");
  await iterations.selectOption("2");
  await expect(result).toContainText("after 2 iterations: 25%.");
  await expect(demo.getByRole("row", { name: /^00 / })).toContainText("-0.5");

  await demo
    .getByText("Why can a second iteration make the result worse?", {
      exact: true,
    })
    .press("Enter");
  await expect(demo.getByText(/moves it away from that peak/)).toBeVisible();
});
